import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { loadLoreData, type LoreData } from './data/loader.js';
import { createEventSearch, createCharacterSearch, createFactionSearch, searchByYear, searchByCentury } from './tools/search.js';
import { searchWiki, fetchWikiPage, createLoreEntry } from './web/wikiSearch.js';

let loreData: LoreData;
let initialized = false;

async function initialize() {
  if (initialized) return;
  loreData = await loadLoreData();
  initialized = true;
}

const server = new Server(
  {
    name: 'elite-dangerous-lore',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  await initialize();
  return {
    tools: [
      {
        name: 'search_events',
        description: 'Search for events by name, keyword, faction or system',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search query (event name, keyword, faction, system)' },
            limit: { type: 'number', description: 'Maximum results to return', default: 10 }
          },
          required: ['query']
        }
      },
      {
        name: 'search_characters',
        description: 'Search for characters in Elite Dangerous lore',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Character name or keyword' },
            limit: { type: 'number', description: 'Maximum results to return', default: 10 }
          },
          required: ['query']
        }
      },
      {
        name: 'search_factions',
        description: 'Search for factions (Federation, Empire, etc.)',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Faction name or keyword' },
            limit: { type: 'number', description: 'Maximum results to return', default: 10 }
          },
          required: ['query']
        }
      },
      {
        name: 'search_by_date',
        description: 'Search events by year or date range',
        inputSchema: {
          type: 'object',
          properties: {
            year: { type: 'number', description: 'Start year (e.g., 3300)' },
            endYear: { type: 'number', description: 'End year (optional, for range search)' }
          },
          required: ['year']
        }
      },
      {
        name: 'get_timeline',
        description: 'Get timeline events for a specific century or all centuries',
        inputSchema: {
          type: 'object',
          properties: {
            century: { 
              type: 'string', 
              description: 'Century number (e.g., "34") or "all" for entire timeline',
              default: 'all'
            }
          }
        }
      },
      {
        name: 'wiki_search',
        description: 'Search Elite Dangerous Wiki and create entry if not found locally',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search query' },
            createIfNotFound: { type: 'boolean', description: 'Create .md entry if not found locally', default: false }
          },
          required: ['query']
        }
      },
      {
        name: 'create_lore_entry',
        description: 'Create a new lore entry markdown file',
        inputSchema: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Entry title' },
            content: { type: 'string', description: 'Entry content in markdown' }
          },
          required: ['title', 'content']
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  await initialize();
  
  const { name, arguments: args } = request.params;
  const toolArgs = args ?? {};

  try {
    switch (name) {
      case 'search_events': {
        const searchEvents = createEventSearch(loreData.events);
        const results = searchEvents(toolArgs.query as string, (toolArgs.limit ?? 10) as number);
        return {
          content: [{
            type: 'text',
            text: JSON.stringify(results, null, 2)
          }]
        };
      }

      case 'search_characters': {
        const searchCharacters = createCharacterSearch(loreData.characters);
        const results = searchCharacters(toolArgs.query as string, (toolArgs.limit ?? 10) as number);
        return {
          content: [{
            type: 'text',
            text: results.length > 0 
              ? JSON.stringify(results, null, 2)
              : JSON.stringify({ message: 'No characters found locally. Try wiki_search to search online.' })
          }]
        };
      }

      case 'search_factions': {
        const searchFactions = createFactionSearch(loreData.factions);
        const results = searchFactions(toolArgs.query as string, (toolArgs.limit ?? 10) as number);
        return {
          content: [{
            type: 'text',
            text: JSON.stringify(results, null, 2)
          }]
        };
      }

      case 'search_by_date': {
        const year = toolArgs.year as number;
        const endYear = toolArgs.endYear as number | undefined;
        const results = searchByYear(loreData.events, year, endYear);
        return {
          content: [{
            type: 'text',
            text: JSON.stringify(results, null, 2)
          }]
        };
      }

      case 'get_timeline': {
        const century = (toolArgs.century ?? 'all') as string;
        let events = loreData.events;
        if (century && century !== 'all') {
          events = searchByCentury(events, century);
        }
        return {
          content: [{
            type: 'text',
            text: JSON.stringify(events.sort((a, b) => a.year - b.year), null, 2)
          }]
        };
      }

      case 'wiki_search': {
        const query = toolArgs.query as string;
        const createIfNotFound = (toolArgs.createIfNotFound ?? false) as boolean;
        
        const searchEvents = createEventSearch(loreData.events);
        const localResults = searchEvents(query, 5);
        
        if (localResults.length > 0) {
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({ source: 'local', results: localResults }, null, 2)
            }]
          };
        }
        
        const wikiResults = await searchWiki(query);
        
        if (wikiResults.length === 0 && createIfNotFound) {
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({ 
                message: `No local results found for "${query}". Wiki search returned no results either.`,
                action: 'create_entry'
              })
            }]
          };
        }
        
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({ source: 'wiki', results: wikiResults }, null, 2)
          }]
        };
      }

      case 'create_lore_entry': {
        const result = createLoreEntry(toolArgs.title as string, toolArgs.content as string);
        return {
          content: [{
            type: 'text',
            text: JSON.stringify(result)
          }]
        };
      }

      default:
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({ error: `Unknown tool: ${name}` })
          }],
          isError: true
        };
    }
  } catch (error) {
    return {
      content: [{
        type: 'text',
        text: JSON.stringify({ error: String(error) })
      }],
      isError: true
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Elite Dangerous Lore MCP Server running on stdio');
}

main().catch(console.error);
