import { AI_RESPONSES } from '../data/mockData';
import type { MessageCategory, Persona } from '../types';

function detectCategory(text: string): MessageCategory {
  const lower = text.toLowerCase();

  if (
    lower.includes('seat') ||
    lower.includes('gate') ||
    lower.includes('restroom') ||
    lower.includes('toilet') ||
    lower.includes('food') ||
    lower.includes('exit') ||
    lower.includes('entrance') ||
    lower.includes('find') ||
    lower.includes('where') ||
    lower.includes('direction') ||
    lower.includes('map') ||
    lower.includes('navigate') ||
    lower.includes('route') ||
    lower.includes('section') ||
    lower.includes('concourse') ||
    lower.includes('lost') ||
    lower.includes('shop') ||
    lower.includes('store') ||
    lower.includes('atm') ||
    lower.includes('parking')
  ) {
    if (lower.includes('lost') && (lower.includes('bag') || lower.includes('item') || lower.includes('phone') || lower.includes('wallet'))) {
      return 'general';
    }
    return 'navigation';
  }

  if (
    lower.includes('crowd') ||
    lower.includes('congestion') ||
    lower.includes('density') ||
    lower.includes('capacity') ||
    lower.includes('overflow') ||
    lower.includes('full') ||
    lower.includes('redirect') ||
    lower.includes('steward') ||
    lower.includes('barrier')
  ) {
    return 'crowd';
  }

  if (
    lower.includes('transport') ||
    lower.includes('metro') ||
    lower.includes('bus') ||
    lower.includes('shuttle') ||
    lower.includes('train') ||
    lower.includes('taxi') ||
    lower.includes('uber') ||
    lower.includes('bike') ||
    lower.includes('walk') ||
    lower.includes('drive') ||
    lower.includes('parking') ||
    lower.includes('traffic') ||
    lower.includes('get back') ||
    lower.includes('get home') ||
    lower.includes('arrive')
  ) {
    return 'transport';
  }

  if (
    lower.includes('wheelchair') ||
    lower.includes('accessible') ||
    lower.includes('disability') ||
    lower.includes('blind') ||
    lower.includes('deaf') ||
    lower.includes('mobility') ||
    lower.includes('sign language') ||
    lower.includes('hearing') ||
    lower.includes('sensory') ||
    lower.includes('special need')
  ) {
    return 'accessibility';
  }

  if (
    lower.includes('sustain') ||
    lower.includes('carbon') ||
    lower.includes('green') ||
    lower.includes('eco') ||
    lower.includes('recycle') ||
    lower.includes('waste') ||
    lower.includes('energy') ||
    lower.includes('solar') ||
    lower.includes('water') ||
    lower.includes('environment') ||
    lower.includes('emission')
  ) {
    return 'sustainability';
  }

  if (
    lower.includes('translate') ||
    lower.includes('language') ||
    lower.includes('spanish') ||
    lower.includes('french') ||
    lower.includes('arabic') ||
    lower.includes('portuguese') ||
    lower.includes('chinese') ||
    lower.includes('german') ||
    lower.includes('hindi') ||
    lower.includes('speak') ||
    lower.includes('understand') ||
    lower.includes('communication')
  ) {
    return 'multilingual';
  }

  if (
    lower.includes('operation') ||
    lower.includes('staff') ||
    lower.includes('deploy') ||
    lower.includes('emergency') ||
    lower.includes('incident') ||
    lower.includes('medical') ||
    lower.includes('security') ||
    lower.includes('alert') ||
    lower.includes('report') ||
    lower.includes('vendor') ||
    lower.includes('assign') ||
    lower.includes('protocol') ||
    lower.includes('dispatch') ||
    lower.includes('dashboard') ||
    lower.includes('status') ||
    lower.includes('monitor')
  ) {
    return 'operations';
  }

  return 'general';
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePersonaContextResponse(persona: Persona, category: MessageCategory, query: string): string {
  // Persona-specific overrides
  if (persona === 'organizer' || persona === 'staff') {
    if (category === 'crowd') {
      return pickRandom(AI_RESPONSES.crowd);
    }
    if (category === 'operations') {
      return pickRandom(AI_RESPONSES.operations);
    }
    if (category === 'sustainability') {
      return pickRandom(AI_RESPONSES.sustainability);
    }
    if (category === 'transport') {
      return pickRandom(AI_RESPONSES.transport);
    }
  }

  if (persona === 'volunteer') {
    if (category === 'multilingual') {
      return pickRandom(AI_RESPONSES.multilingual);
    }
    if (category === 'operations') {
      return pickRandom(AI_RESPONSES.operations);
    }
  }

  // General category routing
  if (category === 'navigation') return pickRandom(AI_RESPONSES.navigation);
  if (category === 'crowd') return pickRandom(AI_RESPONSES.crowd);
  if (category === 'transport') return pickRandom(AI_RESPONSES.transport);
  if (category === 'accessibility') return pickRandom(AI_RESPONSES.accessibility);
  if (category === 'sustainability') return pickRandom(AI_RESPONSES.sustainability);
  if (category === 'multilingual') return pickRandom(AI_RESPONSES.multilingual);
  if (category === 'operations') return pickRandom(AI_RESPONSES.operations);
  if (category === 'general') return pickRandom(AI_RESPONSES.general);

  return generateFallback(query);
}

function generateFallback(query: string): string {
  return `🤖 **FIFA 2026 AI Assistant**

Thanks for your question! I'm here to help you with:

- 🗺️ **Navigation** – Find seats, gates, restrooms, food stalls
- 👥 **Crowd Management** – Real-time zone status and routing
- ♿ **Accessibility** – Full services for fans with disabilities
- 🚇 **Transport** – Eco-friendly options to/from stadium
- 🌍 **Sustainability** – Stadium environmental metrics
- 🌐 **Translation** – Assistance in 8+ languages
- 🖥️ **Operations** – Staff management and incident response

Could you provide more details about what you need? I'm analyzing your query: *"${query}"* and want to make sure I give you the most accurate information!

Type your question in any language and I'll respond in kind. 🏆`;
}

export interface AIEngineResult {
  content: string;
  category: MessageCategory;
  thinkingTime: number;
}

export async function processQuery(
  query: string,
  persona: Persona,
  _language: string
): Promise<AIEngineResult> {
  const category = detectCategory(query);

  // Simulate AI thinking time (800ms – 2000ms)
  const thinkingTime = 800 + Math.random() * 1200;
  await new Promise((resolve) => setTimeout(resolve, thinkingTime));

  const content = generatePersonaContextResponse(persona, category, query);

  return { content, category, thinkingTime: Math.round(thinkingTime) };
}
