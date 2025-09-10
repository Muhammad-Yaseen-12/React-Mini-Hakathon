import { initializeApp, } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged ,signOut} from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyD4pQsmzfg9ChNp47_WTJHYZ7L2rBh9EaU",
    authDomain: "react-firebase-7e0ab.firebaseapp.com",
    projectId: "react-firebase-7e0ab",
    storageBucket: "react-firebase-7e0ab.firebasestorage.app",
    messagingSenderId: "175717838183",
    appId: "1:175717838183:web:7250373bb001d026b413c2",
    measurementId: "G-5JB8TSSM0H"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
}