import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA4W9BmwdsZzYcvn6GKzc67FAkE8mbZBwA",
  authDomain: "beyondsphere-web.firebaseapp.com",
  projectId: "beyondsphere-web",
  storageBucket: "beyondsphere-web.firebasestorage.app",
  messagingSenderId: "802097962985",
  appId: "1:802097962985:web:34db9541e999171cd23578",
  measurementId: "G-XB4BKGHE41"
};
const app = initializeApp(firebaseConfig);

// මෙන්න මේ පේළි දෙක තමයි වැදගත්ම!
export const db = getFirestore(app); // මෙතන 'db' කියන එක export කරන්න ඕනේ
export const auth = getAuth(app);
export default app;