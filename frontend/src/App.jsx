import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import './index.css';

const LandingPage = lazy(() => import('./pages/LandingPage').then(m => ({ default: m.LandingPage })));
const DemoGather = lazy(() => import('./pages/DemoGather').then(m => ({ default: m.DemoGather })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const SignUp = lazy(() => import('./pages/SignUp').then(m => ({ default: m.SignUp })));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword').then(m => ({ default: m.ForgotPassword })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const GatherEditor = lazy(() => import('./pages/GatherEditor').then(m => ({ default: m.GatherEditor })));
const PaymentPage = lazy(() => import('./pages/PaymentPage').then(m => ({ default: m.PaymentPage })));
const SharePage = lazy(() => import('./pages/SharePage').then(m => ({ default: m.SharePage })));
const RsvpManagement = lazy(() => import('./pages/RsvpManagement').then(m => ({ default: m.RsvpManagement })));
const PublicGatherPage = lazy(() => import('./pages/PublicGatherPage').then(m => ({ default: m.PublicGatherPage })));

const PageLoader = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    color: 'var(--text-muted)',
    fontSize: '0.92rem'
  }}>
    Loading...
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Marketing & Demo Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/demo" element={<DemoGather />} />
                <Route path="/g/:slug" element={<PublicGatherPage />} />

                {/* Authentication Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected Organiser Dashboard & Editor Routes */}
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/gather/:id/edit" element={<ProtectedRoute><GatherEditor /></ProtectedRoute>} />
                <Route path="/gather/:id/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
                <Route path="/gather/:id/share" element={<ProtectedRoute><SharePage /></ProtectedRoute>} />
                <Route path="/gather/:id/manage/rsvps" element={<ProtectedRoute><RsvpManagement /></ProtectedRoute>} />
                <Route path="/gather/:id/preview" element={<PublicGatherPage />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
