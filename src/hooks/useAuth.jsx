import React, { use } from 'react'
import { AuthContext } from '../contexts/AuthContexts/AuthContext'

function useAuth() {
 const authinfo = use(AuthContext)
 return authinfo;
}

export default useAuth