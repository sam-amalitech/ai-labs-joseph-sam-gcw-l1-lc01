import { join } from "path";

export const writeLog = async (data: any) => {
  const date = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
  const logFile = join(process.cwd(), "logs", `cli-${date}.jsonl`);
  
  // Append to file using Bun native file writer
  const entry = JSON.stringify({ ts: new Date().toISOString(), ...data }) + "\n";
  await Bun.write(Bun.file(logFile), entry); 
};
