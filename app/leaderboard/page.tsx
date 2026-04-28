import prisma from '@/lib/prisma';
import Link from 'next/link';

// บังคับให้ Next.js ดึงข้อมูลใหม่เสมอ ไม่จำของเก่า (Cache)
export const dynamic = 'force-dynamic';

export default async function Leaderboard() {
  // ดึงข้อมูลทุกคนและเรียงตามคะแนนจากมากไปน้อย
  const scores = await prisma.userScore.findMany({
    orderBy: { score: 'desc' },
  });

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Leaderboard</h1>
      <p className="mb-6 text-gray-600">เครื่องมือสำหรับตรวจสอบคะแนนของผู้เล่นทั้งหมดในระบบ</p>
      <div className="bg-white rounded shadow-md w-full max-w-2xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="py-3 px-6 border-b text-center">Rank</th>
              <th className="py-3 px-6 border-b">Player Name</th>
              <th className="py-3 px-6 border-b">Email</th>
              <th className="py-3 px-6 border-b text-center">Score</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((userScore, index) => (
              <tr key={userScore.id} className="hover:bg-gray-50 border-b last:border-0 text-gray-700">
                <td className="py-3 px-6 text-center font-semibold">{index + 1}</td>
                <td className="py-3 px-6">{userScore.name || userScore.email}</td>
                <td className="py-3 px-6 text-sm text-gray-500">{userScore.email}</td>
                <td className="py-3 px-6 text-center font-bold text-blue-600">{userScore.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {scores.length === 0 && (
          <div className="p-6 text-center text-gray-500">No scores recorded yet.</div>
        )}
      </div>
      <Link href="/" className="mt-8 text-blue-500 underline hover:text-blue-700">Back to Home</Link>
    </div>
  );
}
