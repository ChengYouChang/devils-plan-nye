// Firebase adapter: exposes window.FB with an API shaped like the old Claude db
import {initializeApp} from 'firebase/app';
import {getAuth, onAuthStateChanged, signInAnonymously, signInWithPopup, GoogleAuthProvider, signOut,
  browserLocalPersistence, indexedDBLocalPersistence, initializeAuth, browserPopupRedirectResolver, connectAuthEmulator} from 'firebase/auth';
import {initializeFirestore, connectFirestoreEmulator, doc, collection, getDoc, getDocs, setDoc, updateDoc,
  deleteDoc, addDoc, onSnapshot, runTransaction, writeBatch} from 'firebase/firestore';

function wrapDoc(s) {
  return {id: s.id, exists: s.exists(), data: () => s.data(), metadata: s.metadata};
}
function wrapCol(s) {
  return {docs: s.docs.map(d => ({id: d.id, exists: true, data: () => d.data()})), metadata: s.metadata};
}

function makeDb(fs) {
  return {
    raw: fs,
    doc(p) {
      const ref = doc(fs, p);
      return {
        get: async () => wrapDoc(await getDoc(ref)),
        set: v => setDoc(ref, v),
        update: v => updateDoc(ref, v),
        delete: () => deleteDoc(ref),
        onSnapshot: (cb, err) => onSnapshot(ref, {includeMetadataChanges: true}, s => cb(wrapDoc(s)), err),
        // simple expiring lock via transaction
        acquire: async ({holder, ttlMs}) => {
          try {
            return await runTransaction(fs, async tx => {
              const s = await tx.get(ref);
              const now = Date.now();
              if (s.exists() && s.data().until > now && s.data().holder !== holder) return {acquired: false};
              tx.set(ref, {holder, until: now + (ttlMs || 15000)});
              return {acquired: true};
            });
          } catch (e) { console.warn(e); return {acquired: false}; }
        },
      };
    },
    collection(p) {
      const ref = collection(fs, p);
      return {
        get: async () => wrapCol(await getDocs(ref)),
        add: v => addDoc(ref, v),
        onSnapshot: (cb, err) => onSnapshot(ref, {includeMetadataChanges: true}, s => cb(wrapCol(s)), err),
      };
    },
    batch: () => writeBatch(fs),
    docRef: p => doc(fs, p),
  };
}

window.FB = {
  start(config, emu) {
    const app = initializeApp(config);
    const auth = initializeAuth(app, {persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver});
    const fs = initializeFirestore(app, {ignoreUndefinedProperties: true});
    if (emu) { connectAuthEmulator(auth, 'http://' + emu + ':9099', {disableWarnings: true}); connectFirestoreEmulator(fs, emu, 8080); }
    const db = makeDb(fs);
    const ready = new Promise((res, rej) => {
      let first = true;
      onAuthStateChanged(auth, async u => {
        if (u) { if (first) { first = false; res(u); } return; }
        try { await signInAnonymously(auth); } catch (e) { rej(e); }
      });
    });
    return {
      db, auth, ready,
      user: () => auth.currentUser,
      google: () => signInWithPopup(auth, new GoogleAuthProvider()),
      logout: () => signOut(auth),
    };
  },
};
window.dispatchEvent(new Event('fb-loaded'));
