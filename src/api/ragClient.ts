import Constants from 'expo-constants';
import type { ModuleId } from '@/data/modules';

export type RagCitation = {
  moduleId?: ModuleId;
  section?: string;
  title?: string;
  page?: number;
  url?: string;
  snippet?: string;
};

export type RagAskRequest = {
  question: string;
  moduleScope?: ModuleId[];
  conversationId?: string;
};

export type RagAskResponse = {
  answer: string;
  citations?: RagCitation[];
  conversationId?: string;
};

function getBaseUrl(): string {
  const fromExtra = (Constants.expoConfig?.extra as any)?.ragBaseUrl;
  return typeof fromExtra === 'string' && fromExtra.length > 0
    ? fromExtra.replace(/\/+$/, '')
    : 'https://your-rag-endpoint.example.com';
}

export async function ask(req: RagAskRequest, signal?: AbortSignal): Promise<RagAskResponse> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(req),
    signal,
  });
  if (!res.ok) {
    let msg = `RAG request failed (${res.status})`;
    try {
      const body = await res.text();
      if (body) msg += `: ${body.slice(0, 240)}`;
    } catch {}
    throw new Error(msg);
  }
  const data = (await res.json()) as Partial<RagAskResponse>;
  if (typeof data.answer !== 'string') {
    throw new Error('RAG response missing "answer" string field.');
  }
  return {
    answer: data.answer,
    citations: Array.isArray(data.citations) ? data.citations : undefined,
    conversationId: typeof data.conversationId === 'string' ? data.conversationId : undefined,
  };
}
