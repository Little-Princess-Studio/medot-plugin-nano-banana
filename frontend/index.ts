import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';
import { NANO_BANANA_MODEL_CONTRIBUTIONS } from './modelContributions';

export default async function registerNanoBananaPlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-nano-banana',
    name: 'Google Nano Banana',
    version: '0.1.0',
    author: 'Medot Team',
    category: 'custom',
    contributes: { models: [...NANO_BANANA_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) {
    registerGenerationAdapters('generation-nano-banana', [
      { id: 'nano-banana-2.1', provider: 'google', model: 'gemini-nano-banana-2.1', defaultForProvider: true, sizes: ['1024x1024'], referenceCount: 1 },
      { id: 'nano-banana-pro', provider: 'google', model: 'gemini-3-pro-image', sizes: ['1024x1024'], referenceCount: 1 }
    ]);
  }
  return registered;
}
