import Header from './components/Header';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {!user ? (
          <>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </>
        ) : (
          <>
            <Route
              path="login"
              element={<Navigate to="/dashboard" replace />}
            />
            <Route
              path="register"
              element={<Navigate to="/dashboard" replace />}
            />
            <Route path="dashboard" element={<Dashboard />} />
          </>
        )}
      </Routes>

      <Footer />
    </>
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
