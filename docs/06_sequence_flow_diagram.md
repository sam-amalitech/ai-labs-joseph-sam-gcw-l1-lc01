# Sequence Flow Diagram

```mermaid
sequenceDiagram
  User->>CLI: ai debug file
  CLI->>Command: handle
  Command->>File: read
  File->>Redactor: clean
  Redactor->>LLM: prompt
  LLM->>Command: response
  Command->>Logger: log
  Command->>User: output
```
