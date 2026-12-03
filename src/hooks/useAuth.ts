/**
 * Custom hook to manage user authentication state using Firebase.
 * It listens for authentication state changes and provides sanitized user details.
 * It also updates the Redux store with the current user details.
 */

import { useEffect, useState } from "react";
import { auth } from "../config/Firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { setUserDetails, type UserDetails } from "../redux/userSlice";

const useAuth = () => {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        setUser(null);
        dispatch(setUserDetails([]));
        setLoading(false);
        return;
      }
      const sanitizedUser = {
        uid: currentUser.uid,
        name: currentUser.displayName,
        email: currentUser.email,
        displayName: currentUser.displayName,
        photoURL: currentUser.photoURL,
        emailVerified: currentUser.emailVerified,
      }
      setUser(sanitizedUser);
      dispatch(setUserDetails([sanitizedUser]));
      setLoading(false);
    });

    return () => unsubscribe(); // Cleanup
  }, [dispatch]);

  // Return user details and user auth loading state
  return { user, loading };
};

export default useAuth;
