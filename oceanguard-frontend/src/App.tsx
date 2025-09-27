import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import ReportHazard from "./pages/ReportHazard";
import MapDashboard from "./pages/MapDashboard";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import React, { useState } from "react";
import Profile from "./pages/Profile";
import MyReports from "./pages/MyReports";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRoute from "./components/ProtectedRoute";

interface NavbarProps {
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

interface LoginProps {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

interface SignupProps {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

const queryClient = new QueryClient();

const UserLogin = ({ setIsAuthenticated }) => {
  // Login logic here
  return (
    <div>
      <Login setIsAuthenticated={setIsAuthenticated} />
    </div>
  );
};

const UserSignup = ({ setIsAuthenticated }) => {
  // Signup logic here
  return (
    <div>
      <Signup setIsAuthenticated={setIsAuthenticated} />
    </div>
  );
};

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, setIsAuthenticated }) => {
  return (
    <nav>
      {/* Navbar content */}
    </nav>
  );
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} /> */}
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/report" element={<PrivateRoute><ReportHazard /></PrivateRoute>} />
            <Route path="/map" element={<PrivateRoute><MapDashboard /></PrivateRoute>} />
            <Route path="/dashboard" element={isAuthenticated ? <Dashboard setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/login" />} />
            <Route path="/login" element={<UserLogin setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/signup" element={<UserSignup setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
            <Route path="/myreports" element={isAuthenticated ? <MyReports /> : <Navigate to="/login" />} />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;