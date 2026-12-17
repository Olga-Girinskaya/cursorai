import type { TabDefinition } from '../types';

// Шаблон вкладок и секций для нового проекта.
export const TAB_CATALOG: Omit<TabDefinition, 'sections'>[] = [
  { id: 'testing', label: 'Тестирование', enabled: true },
  { id: 'kibana', label: 'Логи / Kibana', enabled: true },
  { id: 'allure', label: 'Allure', enabled: false },
  { id: 'entities', label: 'Сущности', enabled: false },
  { id: 'settings', label: 'Настройки', enabled: false },
];

const SECTION_TEMPLATES: Record<string, { id: string; title: string; description: string }[]> = {
  testing: [
    {
      id: 'checklists',
      title: 'Чеклисты',
      description:
        'Прогон чеклистов по фиче или релизу: покрытие, статус пунктов, блокеры.',
    },
    {
      id: 'api-scenarios',
      title: 'API-сценарии',
      description:
        'Запуск и анализ API-сценариев (Postman-коллекции, цепочки запросов, ассерты).',
    },
    {
      id: 'regression',
      title: 'Регресс',
      description: 'Регрессионный набор: smoke, критичные пути, отчёт о прогоне.',
    },
  ],
  kibana: [
    {
      id: 'template-parse',
      title: 'Разбор по шаблону',
      description:
        'Структурированный разбор логов по заданному шаблону (поля, фильтры, сводка).',
    },
    {
      id: 'error-search',
      title: 'Поиск ошибок',
      description: 'Быстрый поиск паттернов ошибок и аномалий в логах сервиса.',
    },
    {
      id: 'rca',
      title: 'RCA',
      description:
        'Первичный root cause analysis: timeline, корреляции, гипотезы причины инцидента.',
    },
  ],
};

export function createProjectTabs(): TabDefinition[] {
  return TAB_CATALOG.map((tab) => ({
    ...tab,
    sections: (SECTION_TEMPLATES[tab.id] ?? []).map((s) => ({
      ...s,
      lastRun: { status: 'idle' as const },
    })),
  }));
}

export const DEFAULT_TAB_ID = 'testing';

export function getTabMeta(tabId: string) {
  return TAB_CATALOG.find((t) => t.id === tabId);
}