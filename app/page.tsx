'use client';

import { useUser } from '@auth0/nextjs-auth0/client';
import Link from 'next/link';

export default function Home() {
  const { user, isLoading } = useUser();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-black">OX Tic-Tac-Toe</h1>
      {user ? (
        <div className="space-y-4">
          <p>Welcome, {user.name}!</p>
          <Link href="/game" className="block bg-blue-500 text-white px-4 py-2 rounded">Play Game</Link>
          <Link href="/leaderboard" className="block bg-green-500 text-white px-4 py-2 rounded">Leaderboard</Link>
          <button onClick={() => window.location.assign('/auth/logout')} className="block w-full bg-red-500 text-white px-4 py-2 rounded">
            Logout
          </button>
        </div>
      ) : (
        <button onClick={() => window.location.assign('/auth/login')} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
          Login
        </button>
      )}
    </div>
  );
}
