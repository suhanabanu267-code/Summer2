import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbQV7LF9FGQ2O54adE8qWspJzN8Tdcrhk",
  authDomain: "movie-review-app-a3829.firebaseapp.com",
  projectId: "movie-review-app-a3829",
  storageBucket: "movie-review-app-a3829.firebasestorage.app",
  messagingSenderId: "700264886339",
  appId: "1:700264886339:web:567b91fe2566fe774624f6",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;