import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const bookSchema = z.object({
  slotId: z.string(),
  studentId: z.string(),
  topic: z.string().optional(),
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = bookSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const slot = await prisma.teacherSlot.findUnique({ where: { id: parsed.data.slotId } })
  if (!slot || slot.isBooked) {
    return NextResponse.json({ error: 'Slot not available' }, { status: 409 })
  }

  const booking = await prisma.booking.create({
    data: {
      slotId: parsed.data.slotId,
      studentId: parsed.data.studentId,
      teacherId: slot.teacherId,
      topic: parsed.data.topic,
    },
  })

  await prisma.teacherSlot.update({
    where: { id: parsed.data.slotId },
    data: { isBooked: true },
  })

  return NextResponse.json(booking, { status: 201 })
}
