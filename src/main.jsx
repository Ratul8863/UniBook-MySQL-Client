import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './Router/Router'
import AuthProvider from './contexts/AuthContexts/AuthProvider'
import DeptProvider from './Context/DeptProvider'
import { DbUserProvider } from './Context/DbUserProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <DbUserProvider>
        <DeptProvider>
        <RouterProvider router={router} />
      </DeptProvider>
      </DbUserProvider>
 
    {/* <ToastContainer /> */}
    </AuthProvider>
   
    
  </StrictMode>,
)
