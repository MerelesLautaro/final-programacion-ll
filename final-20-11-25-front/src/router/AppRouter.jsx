import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import NotesPage from "../pages/NotesPage";
import NoteDetailPage from "../pages/NoteDetailPage";

export const AppRouter = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <p className="p-4">Cargando...</p>; // o un Loader
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route
          path="/login"
          element={!isAuthenticated ? <LoginPage /> : <Navigate to="/notes" />}
        />
        <Route
          path="/register"
          element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/notes" />}
        />

        {/* Rutas privadas */}
        <Route
          path="/notes"
          element={isAuthenticated ? <NotesPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/notes/:id"
          element={isAuthenticated ? <NoteDetailPage /> : <Navigate to="/login" />}
        />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/notes" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
};
