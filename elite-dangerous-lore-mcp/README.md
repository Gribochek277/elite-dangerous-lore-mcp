# Elite Dangerous Lore MCP Server

MCP сервер для поиска информации по вселенной Elite Dangerous из локальной документации и Elite Dangerous Wiki.

## Установка

```bash
cd elite-dangerous-lore-mcp
npm install
npm run build
```

## Доступные инструменты

| Инструмент | Описание | Параметры |
|------------|----------|-----------|
| `search_events` | Поиск событий по названию, ключевому слову, фракции или системе | `query`, `limit` |
| `search_characters` | Поиск персонажей | `query`, `limit` |
| `search_factions` | Поиск фракций (Federation, Empire и т.д.) | `query`, `limit` |
| `search_by_date` | Поиск событий по году или диапазону лет | `year`, `endYear` |
| `get_timeline` | Получить timeline событий за век или весь | `century` |
| `wiki_search` | Поиск на Elite Dangerous Wiki | `query`, `createIfNotFound` |
| `create_lore_entry` | Создать новую запись .md | `title`, `content` |

## Использование

### Примеры запросов

```json
{
  "name": "search_by_date",
  "arguments": { "year": 3300, "endYear": 3310 }
}
```

```json
{
  "name": "search_events",
  "arguments": { "query": "Federation colony LTT" }
}
```

```json
{
  "name": "search_factions",
  "arguments": { "query": "Empire" }
}
```

```json
{
  "name": "get_timeline",
  "arguments": { "century": "34" }
}
```

### Подключение в Claude Desktop

Добавьте в `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "elite-dangerous-lore": {
      "command": "node",
      "args": ["/path/to/elite-dangerous-lore-mcp/dist/index.js"]
    }
  }
}
```

## Структура проекта

```
elite-dangerous-lore-mcp/
├── src/
│   ├── index.ts          # Точка входа MCP сервера
│   ├── tools/search.ts   # Функции поиска
│   ├── data/loader.ts    # Загрузка и парсинг документации
│   └── web/wikiSearch.ts # Поиск на вики
├── dist/                 # Скомпилированный JavaScript
└── package.json
```
