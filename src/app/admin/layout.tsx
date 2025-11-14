"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else if (role !== "admin") {
        router.push("/client");
      }
    }
  }, [user, role, loading, router]);

  if (loading || !user || role !== "admin") {
    return <div>Loading...</div>;
  }

  return <div>{children}</div>;
}
