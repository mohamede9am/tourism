/** One thing the assistant knows, with where it came from, so an answer can say what it rests on. */
export interface KnowledgeItem {
  readonly title: string;
  readonly text: string;
  readonly updatedAt?: string;
}

/**
 * A module's contribution to what the assistant knows. Each module decides what it shares; the assistant never reads
 * another module's storage itself. Customer names, phone numbers and emails are never shared.
 */
export interface KnowledgeProvider {
  /** Stable key, e.g. `notes`. */
  readonly key: string;
  /** Shown to the admin: "what does the assistant know from here?". */
  readonly title: string;
  collect(): Promise<KnowledgeItem[]>;
}

export interface KnowledgeSection {
  readonly key: string;
  readonly title: string;
  readonly items: readonly KnowledgeItem[];
}

/** The language model behind the assistant. Null until a provider and its key are configured. */
export interface AssistantModel {
  answer(question: string, knowledge: readonly KnowledgeSection[]): Promise<string>;
}

export const collectKnowledge = async (providers: readonly KnowledgeProvider[]): Promise<KnowledgeSection[]> =>
  Promise.all(
    providers.map(async (provider) => ({ key: provider.key, title: provider.title, items: await provider.collect() })),
  );
