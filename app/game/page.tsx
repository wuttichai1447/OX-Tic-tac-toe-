'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Player = 'X' | 'O' | null;

export default function Game() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true);
  const [winner, setWinner] = useState<string | null>(null);
  
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  // ดึงคะแนนจาก Database เมื่อโหลดหน้าเกม
  useEffect(() => {
    const fetchScore = async () => {
      if (user) {
        const res = await fetch('/api/score');
        if (res.ok) {
          const data = await res.json();
          setScore(data.score || 0);
        }
      }
    };
    fetchScore();
  }, [user]);

  // ตรวจสอบว่า Login หรือยัง
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/');
    }
  }, [user, isLoading, router]);

  const checkWinner = (squares: Player[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (!squares.includes(null)) return 'Draw';
    return null;
  };

  // บอทสุ่มเดิน
  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        const emptyIndices = board
          .map((val, idx) => (val === null ? idx : null))
          .filter((val) => val !== null) as number[];
          
        if (emptyIndices.length > 0) {
          const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          const newBoard = [...board];
          newBoard[randomIndex] = 'O';
          setBoard(newBoard);
          setIsPlayerTurn(true);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isPlayerTurn, board, winner]);

  useEffect(() => {
    const currentWinner = checkWinner(board);
    if (currentWinner) {
      setWinner(currentWinner);
      handleScore(currentWinner);
    }
  }, [board]);

  const handleScore = async (result: string) => {
    let scoreChange = 0;

    if (result === 'X') {
      const newStreak = streak + 1;
      if (newStreak === 3) {
        scoreChange = 2; // ชนะติดกัน 3 ครั้งได้ โบนัส +1 รวมเป็น +2
        setStreak(0);
      } else {
        scoreChange = 1;
        setStreak(newStreak);
      }
    } else if (result === 'O') {
      scoreChange = -1;
      setStreak(0);
    } else if (result === 'Draw') {
      setStreak(0);
    }

    if (scoreChange !== 0) {
      setScore(prev => prev + scoreChange); // อัปเดต UI ทันที
      // บันทึกลง Database
      await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scoreChange }),
      });
    }
  };

  const handleClick = (index: number) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  };

  if (isLoading || !user) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-black">Game vs Bot</h1>
      
      <div className="flex space-x-8 mb-6 text-xl bg-white p-4 rounded shadow text-black">
        <div>Score: <span className="font-bold text-blue-600">{score}</span></div>
        <div>Win Streak: <span className="font-bold text-green-600">{streak}</span></div>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-white p-4 rounded shadow-lg">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="w-24 h-24 text-5xl font-bold flex items-center justify-center border-2 border-gray-200 bg-gray-50 hover:bg-gray-100 disabled:opacity-80 disabled:cursor-not-allowed cursor-pointer"
            disabled={!!cell || !!winner || !isPlayerTurn}
          >
            <span className={cell === 'X' ? 'text-blue-500' : 'text-red-500'}>{cell}</span>
          </button>
        ))}
      </div>

      {winner && (
        <div className="mt-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {winner === 'Draw' ? 'It\'s a Draw!' : `${winner === 'X' ? '🎉 You' : '🤖 Bot'} win!`}
          </h2>
          <button onClick={resetGame} className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">
            Play Next Round
          </button>
        </div>
      )}

      <Link href="/" className="mt-8 text-gray-500 underline hover:text-gray-700">Back to Home</Link>
    </div>
  );
}