# Low-Level Design — AI Bun.js CLI

## CLI Entrypoint
- Uses Yargs
- Dispatches commands

## Config Engine
- Zod schema
- Loads Bun.env

## LLM Manager
- callLLM(system, user)
- Provider switch

## Redactor
- Regex-based scrubbing

## Logger
- JSONL append via Bun.write

## File Utility
- Bun.file
- Size limit enforcement
