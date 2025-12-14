import { config } from "./config";

// Simple interface for input/output
export interface LLMRequest {
  system?: string;
  prompt: string;
}

export const getProvider = (providerName: string = config.DEFAULT_PROVIDER) => {
  // TODO: Return the specific provider function
  console.log(`Selected provider: ${providerName}`);
};
