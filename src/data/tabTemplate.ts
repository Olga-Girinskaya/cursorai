import type { TabDefinition } from '../types';

// Шаблон вкладок для каждого проекта.
export const TAB_CATALOG: Omit<TabDefinition, 'tasks'>[] = [
  { id: 'testing', label: 'Тестирование', enabled: true },
  { id: 'kibana', label: 'Логи / Kibana', enabled: true },
  { id: 'allure', label: 'Allure', enabled: false },
  { id: 'entities', label: 'Сущности', enabled: false },
  { id: 'settings', label: 'Настройки', enabled: false },
];

// Задачи и сценарии задаются вручную в шаблоне; автозапуска нет.
const TASK_TEMPLATES: Record<
  string,
  { id: string; title: string; description: string; scenarios: { id: string; title: string; description: string }[] }[]
> = {
  testing: [
    {
      id: 'data-prep',
      title: 'Подготовка данных',
      description: 'Сценарии создания и настройки тестовых сущностей перед проверками.',
      scenarios: [
        {
          id: 'subscriber-create',
          title: 'Создание абонента',
          description: 'Шаги и параметры сценария подготовки абонента (задаётся вручную).',
        },
        {
          id: 'product-bind',
          title: 'Привязка продукта',
          description: 'Сценарий подключения тарифа или услуги к тестовому абоненту.',
        },
      ],
    },
    {
      id: 'api-checks',
      title: 'API-проверки',
      description: 'Набор сценариев вызовов API и ожидаемых результатов.',
      scenarios: [
        {
          id: 'smoke-endpoints',
          title: 'Smoke по ключевым эндпоинтам',
          description: 'Последовательность запросов и ассертов из сценария.',
        },
        {
          id: 'negative-cases',
          title: 'Негативные кейсы',
          description: 'Сценарии с невалидными данными и ожидаемыми кодами ответа.',
        },
      ],
    },
    {
      id: 'regression-pack',
      title: 'Регрессионный пакет',
      description: 'Задача объединяет сценарии регресса для релиза.',
      scenarios: [
        {
          id: 'critical-path',
          title: 'Критичный путь',
          description: 'Пошаговый сценарий основного пользовательского потока.',
        },
      ],
    },
  ],
  kibana: [
    {
      id: 'incident-logs',
      title: 'Разбор логов по инциденту',
      description: 'Задачи и сценарии поиска и интерпретации логов (без авто-запросов в MVP).',
      scenarios: [
        {
          id: 'template-kql',
          title: 'Поиск по шаблону KQL',
          description: 'Текст запроса и поля фиксируются в описании сценария.',
        },
        {
          id: 'error-spike',
          title: 'Всплеск ошибок',
          description: 'Сценарий: временной диапазон, фильтр по уровню ERROR, сервис.',
        },
      ],
    },
    {
      id: 'rca-task',
      title: 'RCA',
      description: 'Сценарии первичного анализа первопричины.',
      scenarios: [
        {
          id: 'timeline-correlation',
          title: 'Timeline и корреляции',
          description: 'Порядок шагов: какие индексы и поля смотреть, что сравнить.',
        },
      ],
    },
  ],
};

export const SEED_PROJECTS = [
  { id: 'ucp', name: 'UCP' },
  { id: 'pns', name: 'PNS' },
  { id: 'informer', name: 'INFORMER' },
  { id: 'sms-gate', name: 'SMS GATE' },
  { id: 'email-gate', name: 'EMAIL GATE' },
] as const;

export function createProjectTabs(): TabDefinition[] {
  return TAB_CATALOG.map((tab) => ({
    ...tab,
    tasks: (TASK_TEMPLATES[tab.id] ?? []).map((task) => ({
      ...task,
      scenarios: task.scenarios.map((s) => ({ ...s })),
    })),
  }));
}

export const DEFAULT_TAB_ID = 'testing';

export function getTabMeta(tabId: string) {
  return TAB_CATALOG.find((t) => t.id === tabId);
}