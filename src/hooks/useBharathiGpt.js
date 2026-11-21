import { useCallback, useEffect, useRef, useState } from 'react';
import {
  assistantPromptChips,
  answerDirectFact,
  buildRagContext,
  chatbotKnowledge,
  composeGroundedFallback,
  classifyQueryIntent,
} from '../data/chatbotKnowledge';
import { getRecruiterSystemPrompt, buildFinalGeminiPrompt } from '../data/recruiterSystemPrompt';
import { portfolioData } from '../data/portfolioData';

const STORAGE_KEY = 'bharathi-gpt-cache-v1';
const HISTORY_LIMIT = 20;

// The model is called through /api/gemini, which holds the API key on the
// server. No key ever reaches the browser. Set VITE_BHARATHI_GPT_PROVIDER=local
// to skip the network entirely and answer from the local knowledge base.
const getProviderConfig = () => {
  const explicitProvider = String(import.meta.env.VITE_BHARATHI_GPT_PROVIDER || '').toLowerCase();
  return { provider: explicitProvider === 'local' ? 'local' : 'gemini', model: 'server' };
};

const readCache = () => {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return new Map();
    }

    const entries = JSON.parse(stored);
    return new Map(Array.isArray(entries) ? entries : []);
  } catch {
    return new Map();
  }
};

const writeCache = (cache) => {
  try {
    const entries = Array.from(cache.entries()).slice(-HISTORY_LIMIT);
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage failures.
  }
};

const buildCacheKey = (provider, model, query, contextText) => [provider, model, query, contextText].join('::');

const formatChatHistory = (messages) => messages
  .map((message) => `${message.role === 'user' ? 'User' : 'BharathiGPT'}: ${message.content}`)
  .join('\n');

const generateWithGemini = async ({ systemPrompt, userPrompt, conversationHistory }) => {
  // userPrompt already contains the fully composed Master Prompt payload
  // (background context + [USER'S REAL-TIME QUERY] boundary)
  const userContent = conversationHistory
    ? `Recent Conversation History:
${conversationHistory}

${userPrompt}`
    : userPrompt;

  const response = await fetch('/api/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ op: 'generate', systemPrompt, userContent }),
  });

  if (!response.ok) {
    throw new Error(`Assistant request failed (${response.status})`);
  }

  const data = await response.json();
  return data?.text || '';
};

const useBharathiGpt = () => {
  const [messages, setMessages] = useState([{ role: 'assistant', content: chatbotKnowledge.profileSummary }]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const cacheRef = useRef(new Map());
  const messagesRef = useRef(messages);
  const providerConfig = getProviderConfig();

  useEffect(() => {
    cacheRef.current = readCache();
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const persistCache = useCallback(() => {
    writeCache(cacheRef.current);
  }, []);

  const generateResponse = useCallback(async (query) => {
    // NOTE: answerDirectFact is intentionally NOT called here.
    // All questions - including simple ones like "Which college?" - flow to
    // Gemini so the response is natural and conversational.

    const ragContext = await buildRagContext(query);
    const conversationHistory = formatChatHistory(messagesRef.current.slice(-8));
    const cacheKey = buildCacheKey(
      providerConfig.provider,
      providerConfig.model,
      query,
      `${ragContext.contextText}::${conversationHistory}`,
    );

    if (cacheRef.current.has(cacheKey)) {
      return cacheRef.current.get(cacheKey);
    }

    // Build context from only the freshly-retrieved RAG snippets.
    // The full portfolio bio is already in the system instruction - no need
    // to repeat it here. Keeping only the retrieved snippets lets Gemini
    // focus on the most relevant chunks for this specific query.
    const localContext = ragContext?.contextText?.trim() || '';

    const systemPrompt = getRecruiterSystemPrompt(ragContext);
    // Master Prompt: wraps localContext as a hidden background string
    const userPrompt = buildFinalGeminiPrompt(localContext, query);

    if (import.meta.env.DEV && providerConfig.provider === 'gemini') {
      console.groupCollapsed('[BharathiGPT] Gemini context debug');
      console.log('intent', ragContext.intent || classifyQueryIntent(query));
      console.log('retrievedChunks', ragContext.snippets);
      console.log('localContext (hidden background)', localContext);
      console.log('systemPrompt', systemPrompt);
      console.log('userPrompt (full master payload)', userPrompt);
      console.groupEnd();
    }

    let responseText = '';

    try {
      if (providerConfig.provider === 'gemini') {
        responseText = await generateWithGemini({ systemPrompt, userPrompt, conversationHistory });
      }
    } catch {
      responseText = '';
    }

    if (!responseText) {
      // Try grounded fallback first, then raw direct fact as absolute last resort
      responseText = composeGroundedFallback(query, ragContext) || answerDirectFact(query) || '';
    }

    // Only cache non-empty results
    if (responseText) {
      cacheRef.current.set(cacheKey, responseText);
      persistCache();
    }

    return responseText;
  }, [persistCache, providerConfig.model, providerConfig.provider]);

  const sendMessage = useCallback(async (rawQuery) => {
    const trimmedQuery = rawQuery.trim();

    if (!trimmedQuery || isThinking) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', content: trimmedQuery },
    ]);
    setInput('');
    setIsThinking(true);

    try {
      const responseText = await generateResponse(trimmedQuery);
      
      let cleanText = responseText;
      let actionObj = null;
      
      // Parse a trailing action enclosed in ||| ... ||| (models sometimes
      // emit two pipes instead of three, so accept either).
      const actionRegex = /\|{2,3}\s*(\{.*?\})\s*\|{2,3}/s;
      const match = responseText.match(actionRegex);
      
      if (match) {
        cleanText = responseText.replace(actionRegex, '').trim();
        try {
          actionObj = JSON.parse(match[1].trim());
        } catch (e) {
          console.error('[BharathiGPT] Failed to parse action JSON:', e);
        }
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'assistant', content: cleanText },
      ]);

      // Execute custom UI actions
      if (actionObj) {
        console.log('[BharathiGPT] Triggered Action:', actionObj);
        
        // Dispatch custom global event for interested components (e.g., Projects)
        window.dispatchEvent(new CustomEvent('portfolio-action', { detail: actionObj }));

        // Perform standard DOM reactions immediately
        if (actionObj.action === 'NAVIGATE' && actionObj.payload) {
          const element = document.getElementById(actionObj.payload);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else if (actionObj.action === 'DOWNLOAD_RESUME') {
          // Take the URL from the bundler-resolved asset. A literal
          // /src/assets/... path only exists in dev; the production build
          // emits a content-hashed filename, so hardcoding it 404s live.
          // Opens in a new tab, matching the résumé buttons.
          window.open(portfolioData.hero.buttons.resume.href, '_blank', 'noopener,noreferrer');
        }
      }
    } catch (err) {
      console.error('[BharathiGPT] Error in sendMessage:', err);
    } finally {
      setIsThinking(false);
    }
  }, [generateResponse, isThinking]);

  return {
    assistantPromptChips,
    input,
    isThinking,
    messages,
    sendMessage,
    setInput,
  };
};

export default useBharathiGpt;
