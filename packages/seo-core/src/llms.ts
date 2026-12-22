export interface LlmsLink {
  readonly title: string;
  readonly url: string;
  readonly note?: string;
}

export interface LlmsGroup {
  readonly title: string;
  readonly links: readonly LlmsLink[];
}

export interface LlmsInput {
  readonly name: string;
  /** One or two plain sentences: who we are and what a visitor can do here. */
  readonly summary: string;
  /** Facts an answer engine may repeat. Only verified ones. */
  readonly facts?: readonly string[];
  readonly groups: readonly LlmsGroup[];
}

const oneLine = (value: string): string => value.replace(/\s+/g, ' ').trim();

/** llms.txt in the proposed format: a title, a summary quote, optional facts, then groups of links. */
export const buildLlmsTxt = ({ name, summary, facts = [], groups }: LlmsInput): string => {
  const lines: string[] = [`# ${oneLine(name)}`, '', `> ${oneLine(summary)}`, ''];
  if (facts.length) {
    lines.push(...facts.map((fact) => `- ${oneLine(fact)}`), '');
  }
  for (const group of groups) {
    if (!group.links.length) continue;
    lines.push(`## ${oneLine(group.title)}`, '');
    for (const link of group.links) {
      const note = link.note ? `: ${oneLine(link.note)}` : '';
      lines.push(`- [${oneLine(link.title)}](${link.url})${note}`);
    }
    lines.push('');
  }
  return lines.join('\n');
};
