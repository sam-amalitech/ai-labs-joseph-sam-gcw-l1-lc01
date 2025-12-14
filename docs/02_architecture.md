# High-Level Architecture — AI Bun.js CLI

## Architectural Style
- Streamlined Modular
- Functional ES Modules
- Bun.js runtime

## Core Components
- CLI Entrypoint (Yargs)
- Command Modules
- Core Services (Config, LLM, Logger)
- Utilities (File Reader)
- Security Layer (Redactor)

## Data Flow
User → CLI → Command → File → Redactor → LLM → Logger → Output
