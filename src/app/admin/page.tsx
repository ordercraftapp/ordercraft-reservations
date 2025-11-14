"use client";

import { useAuth } from "@/context/AuthContext";

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Admin Portal</h1>
      <p className="mt-4">Welcome, {user?.email}!</p>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Manage Reservations</h2>
        <div className="mt-4">
          <p>Here you can manage reservations.</p>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Manage Availability</h2>
        <div className="mt-4">
          <p>Here you can manage availability.</p>
        </div>
      </div>
    </div>
  );
}
