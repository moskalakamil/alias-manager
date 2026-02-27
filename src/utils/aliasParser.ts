import {Alias} from '../types';

export const SECTION_START = '# >>> AliasManager';
export const SECTION_END = '# <<< AliasManager';

const ALIAS_REGEX = /^alias\s+([^=]+)='(.+)'$/;

export function parseAliases(content: string): Alias[] {
  const startIdx = content.indexOf(SECTION_START);
  const endIdx = content.indexOf(SECTION_END);
  if (startIdx === -1 || endIdx === -1) {
    return [];
  }

  const section = content.slice(startIdx + SECTION_START.length, endIdx);
  return section
    .split('\n')
    .filter(line => line.trim().startsWith('alias '))
    .map((line, i) => {
      const match = line.match(ALIAS_REGEX);
      if (!match) {
        return null;
      }
      return {id: String(i), name: match[1].trim(), command: match[2].trim()};
    })
    .filter(Boolean) as Alias[];
}

export function serializeAliases(aliases: Alias[]): string {
  const lines = aliases.map(a => `alias ${a.name}='${a.command}'`).join('\n');
  return `${SECTION_START}\n${lines}\n${SECTION_END}`;
}

export function applySection(fileContent: string, aliases: Alias[]): string {
  const newSection = serializeAliases(aliases);
  const startIdx = fileContent.indexOf(SECTION_START);
  const endIdx = fileContent.indexOf(SECTION_END);

  if (startIdx === -1 || endIdx === -1) {
    return fileContent.trimEnd() + '\n\n' + newSection + '\n';
  }

  return (
    fileContent.slice(0, startIdx) +
    newSection +
    fileContent.slice(endIdx + SECTION_END.length)
  );
}
