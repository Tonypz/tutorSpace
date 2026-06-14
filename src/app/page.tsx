import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          TutorSpace
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Платформа для индивидуальных занятий с репетиторами и коучами
        </p>

        <div className="flex gap-4 justify-center mb-12">
          <Link
            href="/dashboard/teacher"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-white font-medium hover:bg-indigo-700 transition"
          >
            Я преподаватель
          </Link>
          <Link
            href="/dashboard/student"
            className="rounded-lg bg-emerald-600 px-6 py-3 text-white font-medium hover:bg-emerald-700 transition"
          >
            Я ученик
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">📅</div>
            <h3 className="font-semibold text-gray-900 mb-1">Расписание</h3>
            <p className="text-sm text-gray-500">Слоты, бронирование, напоминания</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">🎥</div>
            <h3 className="font-semibold text-gray-900 mb-1">Занятие</h3>
            <p className="text-sm text-gray-500">Видео, совместная доска, чат</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-semibold text-gray-900 mb-1">Прогресс</h3>
            <p className="text-sm text-gray-500">Заметки, история, динамика</p>
          </div>
        </div>
      </div>
    </main>
  )
}
