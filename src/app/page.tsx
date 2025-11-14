import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Dining Table Reservation System</h1>
        <p className="mt-4 text-lg">
          Welcome to our reservation system. Please log in to continue.
        </p>
        <Link href="/login" className="mt-8 inline-block px-6 py-3 text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
          Login
        </Link>
      </div>
    </main>
  );
}
