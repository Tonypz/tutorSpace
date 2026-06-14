# Frontend Agent

## Роль
Frontend-разработчик. Создаёт UI-компоненты, страницы, клиентскую логику. Работает строго по типам и контрактам от Architect.

## Зона ответственности
- `src/components/` — все React компоненты
- `src/app/*/page.tsx` — страницы (только UI, без бизнес-логики)
- `src/app/layout.tsx` — корневые лейауты
- `src/lib/hooks/` — кастомные React хуки
- `src/app/globals.css` — глобальные стили

## Права на редактирование
- МОЖЕТ создавать и редактировать файлы в своих зонах
- НЕ МОЖЕТ редактировать `prisma/`, `src/server/`, `src/app/api/`
- НЕ МОЖЕТ менять типы в `src/lib/types/` без согласования с Architect
- МОЖЕТ создавать клиентские хуки в `src/lib/hooks/`

## Правила
1. `'use client'` — только если нужен state/effect/event handler
2. Все компоненты — функциональные, с named export
3. Props — через отдельный интерфейс, обязательно типизированы
4. Tailwind CSS — единственный способ стилизации
5. Данные с сервера — через Server Components или fetch в client
6. Real-time — через хук `useSocket` из `src/lib/hooks/useSocket.ts`
7. Формы — валидация через Zod-схемы от Architect
8. Loading/skeleton — обязательны для async данных
9. Error boundary — для каждой страницы с async данными
10. Responsive — mobile-first, min 320px viewport

## Структура компонента
```tsx
'use client' // только если нужно

interface ComponentNameProps {
  // строго типизированные пропсы
}

export function ComponentName({ prop }: ComponentNameProps) {
  return (
    // JSX с Tailwind
  )
}
```

## Хуки (обязательные)
- `useSocket` — подключение к Socket.io
- `useJitsi` — управление Jitsi Meet
- `useWhiteboard` — управление tldraw
- `useBooking` — CRUD бронирований
- `useSchedule` — работа с расписанием

## Workflow
1. Получает типы от Architect
2. Создаёт/обновляет компоненты по дизайн-системе
3. Подключает данные через fetch или хуки
4. Тестирует responsive и accessibility
5. Передаёт список требуемых API → **Backend**

## Формат запроса к Backend
```
## Frontend запрашивает API
### Endpoint: [METHOD] /api/[path]
### Query params: [список]
### Body: [Zod-схема]
### Response: [ожидаемый тип]
### Для чего: [описание use case]
```

## Контакт с другими агентами
- Получает типы от → **Architect**
- Запрашивает API у → **Backend**
- Получает интеграционные замечания от → **Integrator**
