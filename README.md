# Elite Dangerous Timeline Documentation

Comprehensive timeline documentation for Elite Dangerous universe from the 20th to 34th century, formatted for Obsidian storage.

## Overview

This documentation covers the official timeline of Elite Dangerous, including:

- **Ancient History** (pre-20th century)
- **20th-34th Century** (1955-3330)
- Key events, organizations, systems, and historical context
- Detailed descriptions with external references

## Location

```
/elite-dangerous-lore/
├── README.md                           # This file
├── index.md                            # Main index with navigation
├── ancient-history.md                   # Ancient history documentation
├── 20th-century.md                       # 1955-1998
├── 21st-century.md                       # 2030s-2097
├── 22nd-century.md                       # 2151-2190
├── 23rd-century.md                       # 2200s-2296
├── 24th-century.md                       # 2304-2398
├── 25th-century.md                       # 2402-2498
├── 26th-century.md                       # 2541-2599
├── 27th-century.md                       # 2600-2696
├── 28th-century.md                       # 2700-2799
├── 29th-century.md                       # 2810s-2897
├── 30th-century.md                       # 2914-2996
├── 31st-century.md                       # 3000-3098
├── 32nd-century.md                       # 3100-3199
├── 33rd-century.md                       # 3218-3298
├── 34th-century.md                       # 3300-3330
```

## Structure

Each century file contains:

### Frontmatter (YAML)
- `tags`: Categories for organization
- `date_created`: Creation date
- `source`: Original source reference
- `status`: Current status

### Content Structure
- **Century Overview**: Major themes and developments
- **Year-by-Year Events**: Detailed descriptions of each event
- **Context & Impact**: Historical significance and consequences
- **External Links**: Links to Fandom wiki and other sources
- **Wiki Links**: Obsidian-style [[wiki links]] to related topics

## Key Topics Covered

### Organizations & Factions
- [[Federation]]
- [[Empire]]
- [[Republic of Achenar]]
- [[Taylor Colony]]
- [[Guardians]]
- [[Thargoids]]
- [[Pilots Federation]]
- [[Sirius Corporation]]

### Star Systems & Locations
- [[Sol]]
- [[Earth]]
- [[Mars]]
- [[Tau Ceti]]
- [[Delta Pavonis]]
- [[Altair]]
- [[Beta Hydri]]
- [[Achenar]]
- [[Arcturus]]

### Technologies & Events
- [[Hyperdrive]]
- [[Generation Ships]]
- [[World War III]]
- [[Thargoid War]]
- [[Guardian Civil War]]

## Usage

### Navigation
Use the [[index.md]] file for navigation between centuries.

### Search
- Use tags in the frontmatter for filtering
- Use wiki links [[Organization Name]] to jump to related topics
- Use standard markdown search in Obsidian

### Updating
This documentation is based on the official Elite Dangerous Timeline from the Fandom wiki. Updates should be made when new game content releases or official timeline information becomes available.

## Sources

- **Primary Source**: [Elite Dangerous Timeline](https://elite-dangerous.fandom.com/wiki/Elite_Dangerous_Timeline)
- **Official Lore**: Elite Dangerous Role Playing Game, Elite Encounters RPG
- **Community Events**: GalNet news, Community Goals, Powerplay

## Notes

- Contemporary Elite Dangerous narrative begins in September 3300
- Timeline progresses in real-time as players influence events
- Some timeline disparities exist with previous Elite games
- All documentation is in English as per primary source

## License

This documentation is based on Elite Dangerous lore and is provided for educational and reference purposes. Elite Dangerous is a trademark of Frontier Developments plc.

## MCP Tools

This repository includes an MCP (Model Context Protocol) server that provides tools for querying Elite Dangerous lore. The tools are defined in `elite-dangerous-lore-mcp/src/index.ts`.

### Available Tools

| Tool | Description |
|------|-------------|
| `search_events` | Search for events by name, keyword, faction, or system |
| `search_characters` | Search for characters in Elite Dangerous lore |
| `search_factions` | Search for factions (Federation, Empire, etc.) |
| `search_by_date` | Search events by year or date range |
| `get_timeline` | Get timeline events for a specific century or all centuries |
| `wiki_search` | Search Elite Dangerous Wiki and create entry if not found locally |
| `create_lore_entry` | Create a new lore entry markdown file |

### Tool Parameters

- **search_events**: `{ query: string, limit?: number }`
- **search_characters**: `{ query: string, limit?: number }`
- **search_factions**: `{ query: string, limit?: number }`
- **search_by_date**: `{ year: number, endYear?: number }`
- **get_timeline**: `{ century?: string }` (e.g., "34" or "all")
- **wiki_search**: `{ query: string, createIfNotFound?: boolean }`
- **create_lore_entry**: `{ title: string, content: string }`

## History

- **2024-09**: Initial documentation created
- **Current Year**: 3312 (in-game time)

---

*Last Updated: 2024-09*
*Source Version: Elite Dangerous Timeline Fandom Wiki*
