import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-user-pose-and-provide-feedback.ts';
import '@/ai/flows/suggest-yoga-flows-based-on-user-goals.ts';
import '@/ai/flows/generate-video-flow.ts';
