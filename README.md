# CursorAI

Хаб оркестрации QA-процессов: несколько проектов с единым набором вкладок и секций (чеклисты, логи/Kibana и др.). MVP — оболочка UI с localStorage, без реальных интеграций.

Спецификация: см. Project store `docs/qa-hub-spec.md` (`/cursor/stores/self/docs/qa-hub-spec.md` в среде Cursor Cloud).

> **Расположение:** приложение создано в `/agent/repos/qa-hub`, т.к. корень `/agent` в этой среде доступен только для чтения (кроме `repos/`).

## Запуск

```bash
cd /agent/repos/qa-hub
npm install
npm run dev
```

Откройте URL из вывода Vite (обычно `http://localhost:5173`).

## Сборка

```bash
npm run build
npm run preview
```

## Маршруты

| Путь | Описание |
|------|----------|
| `/` | Список проектов, создание |
| `/project/:projectId` | Редирект на вкладку «Тестирование» |
| `/project/:projectId/:tabId` | Вкладка с секциями |

## Git

Локальный репозиторий инициализирован в этой папке; удалённый remote не настроен (push опционален).

## Стек

- Vite + React + TypeScript
- react-router-dom
- CSS Modules