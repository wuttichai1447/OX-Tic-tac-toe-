import { NextResponse } from 'next/server';
import { auth0 } from '@/lib/auth0';
import prisma from '../../../lib/prisma';

export async function GET() {
  const session = await auth0.getSession();
  if (!session || !session.user || !session.user.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const userEmail = session.user.email;
  let userScore = await prisma.userScore.findUnique({
    where: { email: userEmail },
  });

  // ถ้าเพิ่งเล่นครั้งแรก ให้สร้างโปรไฟล์คะแนนให้
  if (!userScore) {
    userScore = await prisma.userScore.create({
      data: { email: userEmail, name: session.user.name || 'Anonymous', score: 0 },
    });
  }
  return NextResponse.json(userScore);
}

export async function POST(request: Request) {
  const session = await auth0.getSession();
  if (!session || !session.user || !session.user.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { scoreChange } = await request.json();
  const userEmail = session.user.email;

  const updatedScore = await prisma.userScore.upsert({
    where: { email: userEmail },
    update: { score: { increment: scoreChange }, name: session.user.name || 'Anonymous' },
    create: { email: userEmail, name: session.user.name || 'Anonymous', score: scoreChange > 0 ? scoreChange : 0 },
  });

  return NextResponse.json(updatedScore);
}