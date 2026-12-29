import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './admin/context/AuthContext.jsx';
import { StudentAuthProvider } from './context/StudentAuthContext.jsx';
import { SiteConfigProvider } from './context/SiteConfigContext.jsx';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* AuthProvider guards the Admin Panel; StudentAuthProvider guards the site */}
      <AuthProvider>
        <StudentAuthProvider>
          <SiteConfigProvider>
            <App />
          </SiteConfigProvider>
        </StudentAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);