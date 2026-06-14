import Link from 'next/link'

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="text-xl font-bold text-emerald-600">TutorSpace</Link>
          <div className="flex gap-4">
            <Link href="/schedule" className="text-gray-600 hover:text-gray-900">Мои занятия</Link>
            <Link href="/progress" className="text-gray-600 hover:text-gray-900">Мой прогресс</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Дашборд ученика</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Следующее занятие</h3>
            <p className="text-lg font-semibold text-gray-900">Сегодня, 15:00</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Занятий пройдено</h3>
            <p className="text-3xl font-bold text-gray-900">5</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Преподавателей</h3>
            <p className="text-3xl font-bold text-gray-900">2</p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Найти преподавателя</h2>
          <p className="text-gray-500">Найдите преподавателя и забронируйте занятие.</p>
          <Link
            href="/schedule"
            className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-white text-sm font-medium hover:bg-emerald-700 transition"
          >
            Записаться на занятие
          </Link>
        </div>
      </main>
    </div>
  )
}
