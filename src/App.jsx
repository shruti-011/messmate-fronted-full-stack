import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import MessList from "./pages/MessList";
import ManageUsers from "./pages/ManageUsers";
import TodayMenu from "./pages/TodayMenu";
import WeeklyMenu from "./pages/WeeklyMenu";

import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/UserProfile";
import MessDetails from "./pages/MessDetails";
import AddMenu from "./pages/AddMenu";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/today-menu" element={<TodayMenu />} />
        <Route path="/admin/add-menu" element={<AddMenu />} />
        <Route path="/weekly-menu" element={<WeeklyMenu />} />

        <Route
          path="/manage-users"
          element={
            <ProtectedRoute role="admin">
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/userprofile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        {/* User Routes */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Common Route */}
        <Route
          path="/messes"
          element={
            <ProtectedRoute>
              <MessList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/messes/:id"
          element={
            <ProtectedRoute>
              <MessDetails />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="flex justify-center items-center h-screen text-3xl font-bold">
              404 | Page Not Found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
