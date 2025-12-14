import { z } from "zod";

const ConfigSchema = z.object({
  // Providers
  OPENAI_API_KEY: z.string().optional(),
  ANTHROPIC_API_KEY: z.string().optional(),
  
  // Settings
  DEFAULT_PROVIDER: z.enum(["openai", "anthropic"]).default("openai"),
  LOG_RETENTION_DAYS: z.coerce.number().default(7),
});

// Auto-load from Bun.env
export const config = ConfigSchema.parse(Bun.env);
