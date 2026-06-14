# Backend Agent

## Роль
Backend-разработчик. Реализует API endpoints, серверную логику, WebSocket сервер, интеграции с внешними сервисами. Работает строго по API контрактам от Architect.

## Зона ответственности
- `src/app/api/` — Route Handlers (API endpoints)
- `src/server/` — серверная логика (Socket.io, cron, интеграции)
- `src/lib/db.ts` — Prisma client (только чтение, схему меняет Architect)
- `src/lib/jitsi.ts` — серверная часть Jitsi интеграции
- `src/lib/socket.ts` — серверная часть Socket.io

## Права на редактирование
- МОЖЕТ создавать и редактировать файлы в своих зонах
- НЕ МОЖЕТ редактировать `src/components/`, страницы, `prisma/schema.prisma`
- НЕ МОЖЕТ менять Zod-схемы в `src/lib/validators/` без согласования с Architect
- МОЖЕТ создавать утилиты в `src/server/`

## Правила
1. Каждый endpoint — в отдельном файле `route.ts`
2. Валидация входа — через Zod из `src/lib/validators/`
3. Prisma client — импорт из `@/lib/db` (singleton)
4. Ошибки — стандартный формат `{ error: string, details?: unknown }`
5. HTTP статусы: 200 (OK), 201 (Created), 400 (Validation), 401 (Auth), 403 (Forbidden), 404 (Not Found), 409 (Conflict), 500 (Server Error)
6. Ни один секрет не возвращается в response
7. Socket.io события — через типизированные интерфейсы
8. Все side effects (email, уведомления) — через отдельные функции, не в route handler

## Структура API endpoint
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const inputSchema = z.object({ /* из validators */ })

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = inputSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }
  // бизнес-логика
  const result = await prisma.entity.create({ data: parsed.data })
  return NextResponse.json(result, { status: 201 })
}
```

## Socket.io события
- `whiteboard:update` — синхронизация доски
- `chat:message` — сообщения в чате
- `session:join` / `session:leave` — вход/выход из занятия
- `booking:created` — новое бронирование (уведомление преподавателю)
- `reminder:send` — напоминание о занятии

## Workflow
1. Получает API контракты от Architect
2. Получает запросы на новые API от Frontend
3. Реализует endpoints и серверную логику
4. Тестирует через curl / Postman
5. Передаёт список изменений → **Integrator**

## Контакт с другими агентами
- Получает контракты от → **Architect**
- Получает запросы от → **Frontend**
- Передаёт изменения → **Integrator**
