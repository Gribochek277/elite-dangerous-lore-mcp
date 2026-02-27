import fs from 'fs';
import path from 'path';

const WIKI_BASE = 'https://elite-dangerous.fandom.com/wiki';
const DOCS_PATH = process.cwd();

export async function searchWiki(query: string): Promise<{ title: string; url: string; snippet: string }[]> {
  try {
    const searchUrl = `${WIKI_BASE}/wiki/Special:Search?search=${encodeURIComponent(query)}&limit=10`;
    const response = await fetch(searchUrl);
    const html = await response.text();
    
    const results: { title: string; url: string; snippet: string }[] = [];
    const titleMatches = html.match(/<a[^>]*class="[^"]*title[^"]*"[^>]*href="(\/wiki\/[^"#]+)"[^>]*>([^<]+)<\/a>/g);
    
    if (titleMatches) {
      for (const match of titleMatches.slice(0, 5)) {
        const hrefMatch = match.match(/href="(\/wiki\/[^"#]+)"/);
        const textMatch = match.match(/>([^<]+)<\/a>/);
        if (hrefMatch && textMatch) {
          const title = textMatch[1];
          if (!title.includes('Special:') && !title.includes('File:')) {
            results.push({
              title,
              url: `${WIKI_BASE}${hrefMatch[1]}`,
              snippet: ''
            });
          }
        }
      }
    }
    
    return results;
  } catch (error) {
    console.error('Wiki search error:', error);
    return [];
  }
}

export async function fetchWikiPage(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    const html = await response.text();
    
    const contentMatch = html.match(/<div[^>]*id="mw-content-text"[^>]*>([\s\S]*?)<div[^>]*class="printfooter"/);
    if (contentMatch) {
      return contentMatch[1]
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+/g, ' ')
        .trim();
    }
    return '';
  } catch (error) {
    console.error('Wiki fetch error:', error);
    return '';
  }
}

export function createLoreEntry(title: string, content: string): { success: boolean; path?: string; error?: string } {
  try {
    const safeTitle = title.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase();
    const filePath = path.join(DOCS_PATH, `${safeTitle}.md`);
    
    if (fs.existsSync(filePath)) {
      return { success: false, error: 'Entry already exists' };
    }
    
    const mdContent = `---
tags: ["elite-dangerous", "lore", "${safeTitle}"]
---

# ${title}

${content}

---

*Last Updated: ${new Date().toISOString().split('T')[0]}*
*Source: Elite Dangerous Wiki*
`;

    fs.writeFileSync(filePath, mdContent);
    return { success: true, path: filePath };
  } catch (error) {
    return { success: false, error: String(error) };
  }
}
