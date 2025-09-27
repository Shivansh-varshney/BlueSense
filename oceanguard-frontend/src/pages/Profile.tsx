import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null; // Protected route should prevent this

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      <div className="mt-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div className="mt-6 space-x-2">
        <button onClick={() => navigate("/my-reports")} className="px-4 py-2 bg-blue-600 text-white rounded">My Reports</button>
        <button onClick={() => navigate("/dashboard")} className="px-4 py-2 border rounded">Dashboard</button>
      </div>
    </div>
  );
}
