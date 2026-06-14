# TutorSpace — AGENTS.md

## Описание проекта
TutorSpace — платформа для индивидуальных занятий (репетиторы, коучи, преподаватели программирования).
Пользователи: преподаватели и ученики. MVP — веб-приложение.

## Стек
- **Framework:** Next.js 14 (App Router) + TypeScript
- **Стили:** Tailwind CSS
- **БД:** PostgreSQL + Prisma ORM
- **Real-time:** Socket.io (whiteboard синхронизация + чат)
- **Видео:** Jitsi Meet (iframe embedding)
- **Whiteboard:** tldraw
- **Валидация:** Zod
- **Пакетный менеджер:** pnpm

## Структура проекта
```
src/
  app/           — Next.js App Router pages & layouts
  components/    — React компоненты
    ui/          — Переиспользуемые UI примитивы
    session/     — Компоненты занятия (видео, доска, чат)
    calendar/    — Компоненты расписания
    dashboard/   — Дашборды преподавателя/ученика
  lib/           — Утилиты, хуки, константы
    db.ts        — Prisma client singleton
    socket.ts    — Socket.io client
    jitsi.ts    — Jitsi Meet helpers
  server/        — Серверный код
    socket.ts    — Socket.io server
    reminders.ts — Напоминания (cron)
```

## Ключевые сущности (Prisma)
- **User** — преподаватель или ученик (role: TEACHER | STUDENT)
- **TeacherSlot** — слоты доступности преподавателя
- **Booking** — бронирование занятия
- **Session** — проведённое занятие (jitsiRoom, messages)
- **Whiteboard** — состояние доски (JSON)
- **ProgressNote** — заметки о прогрессе ученика
- **Reminder** — напоминания о занятиях

## Правила кода
1. TypeScript strict mode — никаких `any` без крайней необходимости
2. Серверный код — только в `src/server/` или Server Components / Route Handlers
3. Клиентский код — только `'use client'` компоненты с префиксом
4. Prisma client — импорт из `@/lib/db` (singleton)
5. Zod-схемы для всех API endpoints
6. Tailwind для стилей — никаких CSS-модулей или styled-components
7. Компоненты — функциональные, с named export
8. env переменные — через `NEXT_PUBLIC_` для клиента, остальные только сервер

## Переменные окружения (.env)
```
DATABASE_URL=postgresql://user:pass@localhost:5432/tutorspace
NEXT_PUBLIC_JITSI_DOMAIN=meet.jit.si
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000
GEMINI_API_KEY=your_key
```

## Команды
- `pnpm dev` — запуск dev-сервера
- `pnpm build` — сборка
- `pnpm lint` — линтинг
- `pnpm db:push` — применить схему к БД
- `pnpm db:generate` — сгенерировать Prisma клиент
- `pnpm db:studio` — Prisma Studio

## Этапы MVP
1. Авторизация + профили (teacher/student)
2. Расписание (слоты, бронирование, напоминания)
3. Занятие (Jitsi видео + tldraw whiteboard + чат)
4. Прогресс (заметки, история)
5. Оплата/документооборот (позже)
