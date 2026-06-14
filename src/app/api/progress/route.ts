import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const noteSchema = z.object({
  teacherId: z.string(),
  studentId: z.string(),
  subject: z.string().optional(),
  text: z.string().min(1),
  rating: z.number().min(1).max(5).optional(),
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = noteSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const note = await prisma.progressNote.create({ data: parsed.data })
  return NextResponse.json(note, { status: 201 })
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const studentId = searchParams.get('studentId')

  const notes = await prisma.progressNote.findMany({
    where: studentId ? { studentId } : undefined,
    include: { teacher: true, student: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(notes)
}
