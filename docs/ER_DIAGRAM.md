# ER Diagram

This file shows the main entities in the MINI-ERP schema and their relationships. Below is both an ASCII summary and a Mermaid diagram you can render in editors that support Mermaid.

## ASCII Summary

projects
  - id PK
  - name
  - budget
  - spent
  - progress
  - start_date, end_date, created_at, updated_at

users
  - id PK
  - username
  - email
  - password_hash
  - role_id FK -> roles.id

roles
  - id PK
  - name

invoices
  - id PK
  - project_id FK -> projects.id
  - number
  - amount
  - currency
  - due_date
  - status

payments
  - id PK
  - invoice_id FK -> invoices.id
  - amount
  - currency
  - paid_at

accounts
  - id PK
  - code
  - name
  - type
  - balance

journal_entries
  - id PK
  - account_id FK -> accounts.id
  - debit
  - credit
  - description
  - entry_date

exchange_rates
  - id PK
  - base_currency
  - target_currency
  - rate
  - date

risk_logs
  - id PK
  - project_id FK -> projects.id
  - risk_score
  - risk_level
  - notes

audit_logs
  - id PK
  - user_id FK -> users.id
  - action
  - metadata
  - created_at

## Mermaid ER Diagram

```mermaid
erDiagram
    USERS ||--o{ ROLES : has
    USERS ||--o{ AUDIT_LOGS : "creates"
    PROJECTS ||--o{ INVOICES : "has"
    INVOICES ||--o{ PAYMENTS : "receives"
    ACCOUNTS ||--o{ JOURNAL_ENTRIES : "logs"
    PROJECTS ||--o{ RISK_LOGS : "records"

    USERS {
      integer id PK
      string username
      string email
    }
    ROLES {
      integer id PK
      string name
    }
    PROJECTS {
      integer id PK
      string name
      decimal budget
      decimal spent
    }
    INVOICES {
      integer id PK
      integer project_id FK
      string number
      decimal amount
    }
    PAYMENTS {
      integer id PK
      integer invoice_id FK
      decimal amount
      date paid_at
    }
    ACCOUNTS {
      integer id PK
      string code
      string name
      decimal balance
    }
    JOURNAL_ENTRIES {
      integer id PK
      integer account_id FK
      decimal debit
      decimal credit
    }
    RISK_LOGS {
      integer id PK
      integer project_id FK
      integer risk_score
    }
    AUDIT_LOGS {
      integer id PK
      integer user_id FK
      string action
    }
```

## How to render / export

- Use a Markdown editor with Mermaid support (VS Code + 'Markdown Preview Enhanced' or built-in Mermaid). To export an image, use the Mermaid CLI:

```bash
npx mmdc -i docs/ER_DIAGRAM.md -o docs/ER_DIAGRAM.png
```

Or copy the Mermaid block and paste to the online Mermaid live editor to export PNG/SVG.
