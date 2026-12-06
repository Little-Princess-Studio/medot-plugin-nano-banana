import type { ModelContribution } from '@core/modelManagement/contracts';

export const NANO_BANANA_MODEL_CONTRIBUTIONS: readonly ModelContribution[] = [
  {
    id: 'image.google.nano-banana-2.1',
    groupId: 'image.nano-banana',
    groupLabel: 'Nano Banana',
    label: 'Nano Banana 2.1',
    capability: 'image',
    connection: 'official-api',
    provider: 'google',
    model: 'gemini-nano-banana-2.1',
    execution: 'available',
    defaultSize: '1024x1024',
    documentationUrl: 'https://ai.google.dev/gemini-api/docs/image-generation'
  },
  {
    id: 'image.google.nano-banana-pro',
    groupId: 'image.nano-banana',
    groupLabel: 'Nano Banana',
    label: 'Nano Banana Pro',
    capability: 'image',
    connection: 'official-api',
    provider: 'google',
    model: 'gemini-3-pro-image',
    execution: 'available',
    defaultSize: '1024x1024',
    documentationUrl: 'https://ai.google.dev/gemini-api/docs/image-generation'
  }
];
