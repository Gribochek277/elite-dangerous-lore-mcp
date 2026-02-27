# Elite Dangerous Lore MCP Server

MCP server for searching information about the Elite Dangerous universe from local documentation and Elite Dangerous Wiki.

## Installation

```bash
cd elite-dangerous-lore-mcp
npm install
npm run build
```

## Available Tools

| Tool | Description | Parameters |
|------|-------------|------------|
| `search_events` | Search events by name, keyword, faction or system | `query`, `limit` |
| `search_characters` | Search characters | `query`, `limit` |
| `search_factions` | Search factions (Federation, Empire, etc.) | `query`, `limit` |
| `search_by_date` | Search events by year or year range | `year`, `endYear` |
| `get_timeline` | Get timeline of events for a century or all | `century` |
| `wiki_search` | Search on Elite Dangerous Wiki | `query`, `createIfNotFound` |
| `create_lore_entry` | Create new .md entry | `title`, `content` |

## Usage

### Query Examples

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

### Connecting in Claude Desktop

Add to `claude_desktop_config.json`:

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

## Project Structure

```
elite-dangerous-lore-mcp/
├── src/
│   ├── index.ts          # MCP server entry point
│   ├── tools/search.ts   # Search functions
│   ├── data/loader.ts    # Documentation loading and parsing
│   └── web/wikiSearch.ts # Wiki search
├── dist/                 # Compiled JavaScript
└── package.json
```
