import {
    collection,
    doc,
    getDocs,
    setDoc,
  } from "firebase/firestore";
  
  import { db } from "../firebase/firebase";
  
  const movieCollection = (uid) =>
    collection(db, "users", uid, "movies");
  
  export const getUserMovies = async (uid) => {
    if (!uid) return [];
  
    const snapshot = await getDocs(movieCollection(uid));
  
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };
  
  export const saveMoviePreference = async (uid, movie) => {
    if (!uid) return;
  
    const movieRef = doc(db, "users", uid, "movies", String(movie.tmdbId));
  
    await setDoc(
      movieRef,
      {
        tmdbId: movie.tmdbId,
        favorite: movie.favorite,
        status: movie.status,
        updatedAt: new Date(),
      },
      {
        merge: true,
      }
    );
  };
  
  export const toggleFavoriteFirestore = async (
    uid,
    movie
  ) => {
    await saveMoviePreference(uid, {
      ...movie,
      favorite: !movie.favorite,
    });
  };
  
  export const updateMovieStatusFirestore = async (
    uid,
    movie,
    status
  ) => {
    await saveMoviePreference(uid, {
      ...movie,
      status,
    });
  };