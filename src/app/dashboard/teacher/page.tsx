import Link from 'next/link'

export default function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="text-xl font-bold text-indigo-600">TutorSpace</Link>
          <div className="flex gap-4">
            <Link href="/schedule" className="text-gray-600 hover:text-gray-900">Расписание</Link>
            <Link href="/sessions" className="text-gray-600 hover:text-gray-900">Занятия</Link>
            <Link href="/progress" className="text-gray-600 hover:text-gray-900">Прогресс</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Дашборд преподавателя</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Сегодня занятий</h3>
            <p className="text-3xl font-bold text-gray-900">3</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Учеников</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500 mb-1">На этой неделе</h3>
            <p className="text-3xl font-bold text-gray-900">8</p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Ближайшие занятия</h2>
          <p className="text-gray-500">Нет предстоящих занятий. Настройте слоты в расписании.</p>
          <Link
            href="/schedule"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white text-sm font-medium hover:bg-indigo-700 transition"
          >
            Настроить расписание
          </Link>
        </div>
      </main>
    </div>
  )
}
