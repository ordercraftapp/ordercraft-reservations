"use client";

import { useAuth } from "@/context/AuthContext";

export default function ClientPage() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Client Portal</h1>
      <p className="mt-4">Welcome, {user?.email}!</p>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Your Details</h2>
        <div className="mt-4">
          <p>Email: {user?.email}</p>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold">Your Reservations</h2>
        <div className="mt-4">
          <p>You have no reservations.</p>
        </div>
      </div>
    </div>
  );
}
