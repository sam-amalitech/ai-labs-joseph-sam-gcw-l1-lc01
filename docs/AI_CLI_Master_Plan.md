# AI-Powered CLI: Master Project Plan

**Project Name:** `ai-cli`
**Architecture:** Streamlined Modular (Option B Simplified)
**Tech Stack:** Bun.js, TypeScript, Yargs, Zod, Native Fetch

---

## 1. System Context & Architecture
**Instructions for AI Agent:**
Use this context for all code generation. We are building a secure, local-first CLI tool. We prioritize **simplicity** (Bun native features), **security** (redaction of secrets), and **robustness** (fail-fast validation).

### Core Architecture (Streamlined B)
The application avoids complex Dependency Injection containers in favor of standard ES Module exports and functional composition.

* **Runtime:** Bun.js (v1.0+)
* **CLI Parser:** `yargs` (for robust command/option parsing)
* **Configuration:** `zod` (for schema validation of `.env` and inputs)
* **Logging:** JSONL format with local file storage (using `Bun.file`)
* **LLM Integration:** Direct SDK usage (OpenAI/Anthropic) wrapped in a unified manager.

### Visual Data Flow
```mermaid
graph TD
    User[User Terminal] -->|ai debug error.log| Entry[src/index.ts (Yargs)]
    Entry -->|Dispatch| Command[src/commands/debug.ts]
    Command -->|1. Read| FileUtil[src/utils/file.ts]
    Command -->|2. Scrub Secrets| Redactor[src/security/redactor.ts]
    Command -->|3. Generate Prompt| LLM[src/core/llm.ts]
    LLM -->|API Call| Cloud[OpenAI / Anthropic]
    Cloud -->|Response| LLM
    LLM -->|4. Return| Command
    Command -->|5. Print| User
    Command -->|6. Audit| Logger[src/core/logger.ts]
    Logger -->|Append| LogFile[logs/cli-YYYY-MM-DD.jsonl]

```

---

## 2. Project Scaffolding
Run this script to set up the directory structure and initial files.

### `scaffold.sh`
```bash
#!/bin/bash

# 1. Initialize project name
PROJECT_NAME="ai-cli"
echo "🚀 Scaffolding $PROJECT_NAME (Bun + TypeScript - Streamlined Architecture)..."

# 2. Create Directory Structure
mkdir -p src/commands
mkdir -p src/core
mkdir -p src/security
mkdir -p src/utils
mkdir -p logs
mkdir -p test

# 3. Create .gitignore
cat <<EOF > .gitignore
node_modules
logs
.env
dist
.DS_Store
EOF

# 4. Initialize package.json (if not exists)
if [ ! -f package.json ]; then
  bun init -y
fi

# 5. Add Dependencies
echo "📦 Installing dependencies..."
bun add yargs zod openai @anthropic-ai/sdk
bun add -d @types/yargs @types/node

echo "✅ Setup complete. Ready for implementation."

```

---

## 3. Implementation Plan (Step-by-Step)
Feed these prompts to your AI agent sequentially to build the application.

### Phase 1: Foundation & Security
#### Step 1: Configuration Engine
**Prompt:**

> Create `src/core/config.ts`.
> 1. Import `z` from "zod".
> 2. Define a schema (`ConfigSchema`) that validates:
> * `OPENAI_API_KEY` (string, optional)
> * `ANTHROPIC_API_KEY` (string, optional)
> * `DEFAULT_PROVIDER` (enum: 'openai' | 'anthropic', default: 'openai')
> * `LOG_RETENTION_DAYS` (number, default: 7)
> 
> 
> 3. Use `Bun.env` to parse the configuration.
> 4. Export the parsed `config` object.
> 5. Ensure that if validation fails, the app throws a readable Zod error.
> 
> 

#### Step 2: The Redactor (Security Layer)
**Prompt:**

> Create `src/security/redactor.ts`.
> 1. Export a function `redact(text: string): string`.
> 2. Implement Regex replacements for sensitive data:
> * Generic API Keys (regex looking for `sk-`, `AKIA`, etc.)
> * IPv4 Addresses
> * Email addresses
> 
> 
> 3. Replace matches with `[REDACTED:<type>]`.
> 4. Create a test file `test/redactor.test.ts` using `bun:test` to verify it catches a dummy API key inside a log string.
> 
> 

#### Step 3: Logging Infrastructure
**Prompt:**

> Create `src/core/logger.ts`.
> 1. Export a function `writeLog(event: object): Promise<void>`.
> 2. The function should:
> * Calculate the filename based on the current date: `logs/cli-YYYY-MM-DD.jsonl`.
> * Ensure the `logs/` directory exists (using `fs` or Bun APIs).
> * Create a log entry object with a timestamp (`ts`) and the spread `event` data.
> * Append the entry as a single-line JSON string using `Bun.write` (append mode).
> 
> 
> 
> 

---

### Phase 2: Core Utilities & Logic
#### Step 4: File Handling
**Prompt:**

> Create `src/utils/file.ts`.
> 1. Export `readFileSafe(path: string): Promise<string>`.
> 2. Use `Bun.file(path)`.
> 3. Check if file exists; if not, throw a user-friendly error (not a stack trace).
> 4. Implement a safety check: if file size > 1MB, throw an error "File too large for AI context".
> 
> 

#### Step 5: LLM Provider Manager
**Prompt:**

> Create `src/core/llm.ts`.
> 1. Import `config` and the official OpenAI/Anthropic SDKs.
> 2. Define a type `LLMResponse = { text: string, usage: any }`.
> 3. Create a provider dispatcher that switches based on `config.DEFAULT_PROVIDER`.
> 4. Implement `callLLM(systemPrompt: string, userPrompt: string): Promise<LLMResponse>`.
> * For OpenAI, use `gpt-4o`.
> * For Anthropic, use `claude-3-5-sonnet-latest`.
> 
> 
> 5. Handle authentication errors gracefully.
> 
> 

---

### Phase 3: Wiring & CLI Entry Point
#### Step 6: Debug Command Logic
**Prompt:**

> Create `src/commands/debug.ts`.
> 1. Export a function `handleDebug(filePath: string, options: { verbose: boolean })`.
> 2. Implement the workflow:
> * Log "Analyzing {file}..."
> * `readFileSafe(filePath)`
> * `redact(content)` (Security check)
> * Construct prompt: "You are a Senior Engineer. Analyze this error log: \n\n{content}"
> * `callLLM(...)`
> * `writeLog(...)` (Audit trail: store prompt hash and response, not raw secret content if possible)
> * Console log the AI response.
> 
> 
> 
> 

#### Step 7: Yargs Entry Point
**Prompt:**

> Create `src/index.ts`.
> 1. Use `yargs` with `hideBin(process.argv)`.
> 2. Define the command structure:
> * `.command('debug <file>', ...)`
> 
> 
> 3. In the handler, call `handleDebug` from `src/commands/debug.ts`.
> 4. Add a global `.option('verbose')`.
> 5. Add a `.fail()` handler to print errors in red text and exit with code 1.
> 
> 

---

## 4. Verification & Usage
### Setup
```bash
bash scaffold.sh
bun install

```

### Environment Variables
Create a `.env` file:

```bash
OPENAI_API_KEY=sk-...
# or
ANTHROPIC_API_KEY=sk-ant-...
DEFAULT_PROVIDER=openai

```

### Running the Tool
```bash
# Debug a file
bun run src/index.ts debug ./error.log

# Get Help
bun run src/index.ts --help

```
