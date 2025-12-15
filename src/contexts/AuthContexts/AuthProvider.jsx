import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.config';

export default function AuthProvider({children}) {

  const [user,setuser] = useState(null);
  const [loading,setloading] = useState(true);
    const [userdb,setuserdb] = useState(null);

  const createuser = (email,password) => {
    setloading(true);
   return  createUserWithEmailAndPassword(auth ,email,password)

  }

   const signin = (email,password) => {
    setloading(true);
    return signInWithEmailAndPassword(auth,email,password);
   }

   const userupdate = (profile) => {
    return updateProfile(auth.currentUser,profile);
   }

   const logout = () => {
    setloading(true);
    return signOut(auth);
   }

   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth,currentuser => {
      console.log('auth state changed', currentuser);
      setuser(currentuser);
      setloading(false);
    })

    return () => {
      unsubscribe();
    }
  }, [])



  



    const authinfo = {
      user,
      loading,
createuser,
signin,
logout,
userupdate
    }

  return (
    <div>
<AuthContext.Provider value={authinfo}>
    {children}
</AuthContext.Provider>

    </div>
  )
}
