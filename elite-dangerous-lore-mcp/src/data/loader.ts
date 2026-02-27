import fs from 'fs';
import path from 'path';
import { marked } from 'marked';

export interface LoreEvent {
  id: string;
  title: string;
  year: number;
  century: string;
  description: string;
  faction?: string;
  system?: string;
  significance?: string;
  raw: string;
}

export interface Character {
  id: string;
  name: string;
  title?: string;
  faction?: string;
  description: string;
  firstMentioned?: number;
}

export interface Faction {
  id: string;
  name: string;
  type: 'federation' | 'empire' | 'other';
  description: string;
  homeSystem?: string;
  founded?: number;
}

export interface LoreData {
  events: LoreEvent[];
  characters: Character[];
  factions: Faction[];
}

const DOCS_PATH = path.join(process.cwd(), '..');

function extractYear(text: string): number | null {
  const yearMatch = text.match(/(?:^|\s)(\d{4})\s*-/);
  return yearMatch ? parseInt(yearMatch[1]) : null;
}

function extractCentury(filename: string): string {
  const match = filename.match(/(\d+)(?:st|nd|rd|th)-century/);
  if (match) return match[1];
  if (filename.includes('ancient')) return 'ancient';
  return 'unknown';
}

function parseEventLine(line: string, century: string): LoreEvent | null {
  const eventMatch = line.match(/### (\d{4})\s*-\s*(.+)/);
  if (!eventMatch) return null;

  const [, yearStr, eventText] = eventMatch;
  const year = parseInt(yearStr);

  const factionMatch = eventText.match(/\[\[([^\]]+)\]\]/g);
  const faction = factionMatch?.[0]?.replace(/\[\[|\]\]/g, '');
  
  const cleanText = eventText.replace(/\[\[|\]\]/g, '').trim();
  const title = cleanText.split('-').slice(1).join('-').trim() || cleanText;
  
  const systemMatch = eventText.match(/(\bLTT \d+\b|Sol|Mars|Tau Ceti|Achenar|Altair|Beta Hydri|Delta Pavonis|Arcturus)/i);
  const system = systemMatch?.[1];

  return {
    id: `${year}-${title.toLowerCase().replace(/\s+/g, '-').substring(0, 30)}`,
    title,
    year,
    century,
    description: cleanText,
    faction,
    system,
    raw: line
  };
}

export async function loadLoreData(): Promise<LoreData> {
  const events: LoreEvent[] = [];
  const characters: Character[] = [];
  const factions: Faction[] = [];

  const factionEntries: [string, string, 'federation' | 'empire' | 'other'][] = [
    ['Federation', 'Interstellar democratic federation', 'federation'],
    ['Empire', 'Interstellar monarchy', 'empire'],
    ['Republic of Achenar', 'Formerly independent, now part of Empire', 'empire'],
    ['Taylor Colony', 'Independent colony system', 'other'],
    ['Pilots Federation', 'Professional pilot organization', 'other'],
    ['Thargoids', 'Ancient alien civilization', 'other'],
    ['Guardians', 'Ancient Guardian civilization', 'other']
  ];

  factionEntries.forEach(([name, desc, type]) => {
    factions.push({
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      type,
      description: desc
    });
  });

  const files = [
    '20th-century.md', '21st-century.md', '22nd-century.md', '23rd-century.md',
    '24th-century.md', '25th-century.md', '26th-century.md', '27th-century.md',
    '28th-century.md', '29th-century.md', '30th-century.md', '31st-century.md',
    '32nd-century.md', '33rd-century.md', '34th-century.md', 'ancient-history.md'
  ];

  for (const file of files) {
    const filePath = path.join(DOCS_PATH, file);
    if (!fs.existsSync(filePath)) continue;

    const content = fs.readFileSync(filePath, 'utf-8');
    const century = extractCentury(file);

    const lines = content.split('\n');
    for (const line of lines) {
      const event = parseEventLine(line, century);
      if (event) {
        events.push(event);
      }
    }
  }

  return { events, characters, factions };
}
