import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Otp from "./pages/Otp.jsx";
import RestaurantList from "./pages/RestaurantList.jsx";
import RestaurantDetail from "./pages/RestaurantDetail.jsx";

const isAuthed = () => localStorage.getItem("isAuthenticated") === "true";

const ProtectedRoute = ({ children }) => {
  if (!isAuthed()) return <Navigate to="/login" replace />;
  return children;
};

const RedirectIfAuthed = ({ children }) => {
  if (isAuthed()) return <Navigate to="/list" replace />;
  return children;
};

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <RedirectIfAuthed>
            <Login />
          </RedirectIfAuthed>
        }
      />
      <Route
        path="/otp"
        element={
          <RedirectIfAuthed>
            <Otp />
          </RedirectIfAuthed>
        }
      />
      <Route
        path="/list"
        element={
          <ProtectedRoute>
            <RestaurantList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/detail/:id"
        element={
          <ProtectedRoute>
            <RestaurantDetail />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={isAuthed() ? "/list" : "/login"} replace />} />
    </Routes>
  );
}
