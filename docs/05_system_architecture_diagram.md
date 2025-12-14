# System Architecture Diagram

```mermaid
flowchart TD
  CLI --> Command
  Command --> File
  File --> Redactor
  Redactor --> LLM
  LLM --> Logger
  Logger --> CLI
```
