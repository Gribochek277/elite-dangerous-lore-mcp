import Fuse from 'fuse.js';
import type { LoreEvent, Character, Faction } from '../data/loader.js';

export interface SearchOptions {
  threshold?: number;
  limit?: number;
}

export function createEventSearch(events: LoreEvent[], options: SearchOptions = {}) {
  const fuse = new Fuse(events, {
    keys: ['title', 'description', 'faction', 'system'],
    threshold: options.threshold ?? 0.3,
    includeScore: true
  });

  return (query: string, limit = 10) => {
    const results = fuse.search(query, { limit: options.limit ?? limit });
    return results.map(r => r.item);
  };
}

export function createCharacterSearch(characters: Character[], options: SearchOptions = {}) {
  const fuse = new Fuse(characters, {
    keys: ['name', 'title', 'description', 'faction'],
    threshold: options.threshold ?? 0.3,
    includeScore: true
  });

  return (query: string, limit = 10) => {
    const results = fuse.search(query, { limit: options.limit ?? limit });
    return results.map(r => r.item);
  };
}

export function createFactionSearch(factions: Faction[], options: SearchOptions = {}) {
  const fuse = new Fuse(factions, {
    keys: ['name', 'description', 'type'],
    threshold: options.threshold ?? 0.3,
    includeScore: true
  });

  return (query: string, limit = 10) => {
    const results = fuse.search(query, { limit: options.limit ?? limit });
    return results.map(r => r.item);
  };
}

export function searchByYear(events: LoreEvent[], year: number, endYear?: number) {
  const end = endYear ?? year;
  return events
    .filter(e => e.year >= year && e.year <= end)
    .sort((a, b) => a.year - b.year);
}

export function searchByCentury(events: LoreEvent[], century: string) {
  return events.filter(e => e.century === century);
}
