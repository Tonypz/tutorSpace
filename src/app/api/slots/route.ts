import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const createSlotSchema = z.object({
  teacherId: z.string(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = createSlotSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const slot = await prisma.teacherSlot.create({ data: parsed.data })
  return NextResponse.json(slot, { status: 201 })
}

export async function GET() {
  const slots = await prisma.teacherSlot.findMany({
    include: { teacher: true },
    orderBy: { startTime: 'asc' },
  })
  return NextResponse.json(slots)
}
