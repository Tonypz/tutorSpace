import { prisma } from '@/lib/db'
import Link from 'next/link'

export default async function ProgressPage() {
  const notes = await prisma.progressNote.findMany({
    include: { teacher: true, student: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="text-xl font-bold text-indigo-600">TutorSpace</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Прогресс</h1>

        {notes.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm border border-gray-100">
            <p className="text-gray-500">Пока нет заметок о прогрессе</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="rounded-xl bg-white p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{note.student.name}</span>
                  <span className="text-sm text-gray-400">
                    {new Date(note.createdAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                {note.subject && (
                  <span className="inline-block rounded-full bg-indigo-100 text-indigo-700 text-xs px-2 py-1 mb-2">
                    {note.subject}
                  </span>
                )}
                <p className="text-gray-700 text-sm">{note.text}</p>
                {note.rating && (
                  <div className="mt-2 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < note.rating! ? 'text-yellow-400' : 'text-gray-200'}>★</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
