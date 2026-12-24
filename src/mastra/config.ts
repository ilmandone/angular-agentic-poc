import { openai } from '@ai-sdk/openai';
import { MastraModelConfig } from '@mastra/core/llm';

/**
 * Source of truth for all the available models
 */

export const model = openai('gpt-5.6-luna') satisfies MastraModelConfig
