// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKRKg6uftctLlDFwG69wGngX61MRe_Poc",
  authDomain: "fiap-844e3.firebaseapp.com",
  projectId: "fiap-844e3",
  storageBucket: "fiap-844e3.firebasestorage.app",
  messagingSenderId: "869376981704",
  appId: "1:869376981704:web:38a5c9ddf3baeadc1343fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);