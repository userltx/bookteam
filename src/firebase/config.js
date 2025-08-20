import { initializeApp } from "firebase/app";
import {getFirestore, serverTimestamp} from 'firebase/firestore';
import {getAuth} from 'firebase/auth'
import {getStorage} from 'firebase/storage'

const firebaseConfig = {
  apiKey: "UNKNOWN",
  authDomain: "bookteam-e2716.firebaseapp.com",
  projectId: "bookteam-e2716",
  storageBucket: "bookteam-e2716.appspot.com",
  messagingSenderId: "707722080613",
  appId: "1:707722080613:web:90d392b100dba0b808b18c"
};

const app = initializeApp(firebaseConfig);
const projectAuth = getAuth();
const projectFirestore = getFirestore(app);
const projectStorage = getStorage()
const timestamp = serverTimestamp();

export {
    projectFirestore, projectAuth, projectStorage, timestamp
}