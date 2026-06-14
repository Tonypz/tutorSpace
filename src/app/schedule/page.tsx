import { prisma } from '@/lib/db'
import Link from 'next/link'

export default async function SchedulePage() {
  const slots = await prisma.teacherSlot.findMany({
    where: { isBooked: false },
    include: { teacher: true },
    orderBy: { startTime: 'asc' },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="text-xl font-bold text-indigo-600">TutorSpace</Link>
          <Link href="/schedule/manage" className="text-gray-600 hover:text-gray-900">
            Управление слотами
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Расписание</h1>

        {slots.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm border border-gray-100">
            <p className="text-gray-500 mb-4">Нет доступных слотов</p>
            <Link
              href="/schedule/manage"
              className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white text-sm font-medium hover:bg-indigo-700 transition"
            >
              Создать слоты
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map((slot) => (
              <div key={slot.id} className="rounded-xl bg-white p-4 shadow-sm border border-gray-100">
                <p className="font-medium text-gray-900">{slot.teacher.name}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(slot.startTime).toLocaleString('ru-RU')}
                </p>
                <p className="text-sm text-gray-400">
                  до {new Date(slot.endTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <button className="mt-3 w-full rounded-lg bg-emerald-600 px-3 py-2 text-white text-sm font-medium hover:bg-emerald-700 transition">
                  Забронировать
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
