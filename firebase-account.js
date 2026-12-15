import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {getFirestore, doc, getDoc, runTransaction, serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js';
import {progressStore} from './progress-store.js';

// Public web app identifiers. Access to the private document is enforced by firestore.rules.
const app=initializeApp({
  apiKey:'AIzaSyDVvkXupHhd_YNYJFHWLxXALwuHHxjG5K4',
  authDomain:'exam-desk-sync.firebaseapp.com',
  projectId:'exam-desk-sync',
  appId:'1:828801612450:web:08a6890b682f14ded975fb'
},'exam-desk');
const auth=getAuth(app);
const provider=new GoogleAuthProvider();
provider.setCustomParameters({prompt:'select_account'});
export const ready=()=>auth.authStateReady();
export const user=()=>auth.currentUser;
export const watch=fn=>onAuthStateChanged(auth,fn);
export const login=()=>signInWithPopup(auth,provider);
export const logout=()=>signOut(auth);
export function store(uid,keys,prefix) {
  const db=getFirestore(app);
  const ref=doc(db,'progress',uid);
  return progressStore(keys,prefix,
    async()=> (await getDoc(ref)).data()?.payload,
    update=>runTransaction(db,async tx=>{
      const previous=(await tx.get(ref)).data()?.payload;
      const payload=update(previous);
      if (payload!==previous) tx.set(ref,{payload,updatedAt:serverTimestamp()});
      return payload;
    }));
}
