import type { ArchitectureConcept } from '@/types/portfolio';

export const architectureConcepts: ArchitectureConcept[] = [
  {
    id: 'microservices',
    title: 'Microservices Architecture',
    subtitle: 'Decoupled domain services with an API gateway',
    category: 'Distributed Systems',
    explanation:
      'An illustrative microservices topology where an API Gateway routes external requests to independent domain services, each owning its own data store and communicating asynchronously over a message broker.',
    keyComponents: [
      'API Gateway for routing, rate limiting, and TLS termination',
      'Domain-isolated services (Auth, Orders, Notifications)',
      'Per-service database ownership to avoid tight coupling',
      'Event bus for asynchronous inter-service communication',
    ],
    diagram: `flowchart LR
    Client["Client App"] --> GW["API Gateway"]
    GW --> Auth["Auth Service (Go)"]
    GW --> Core["Core Domain Service (Go)"]
    GW --> Billing["Billing Service (Go)"]
    Core --> DB1[("PostgreSQL")]
    Billing --> DB2[("MySQL")]
    Core -. "Events" .-> Broker["Message Broker"]
    Broker -.-> Notify["Notification Worker"]`,
  },
  {
    id: 'rest-lifecycle',
    title: 'REST API Request Lifecycle',
    subtitle: 'Middleware pipeline to persistence in Gin / Go',
    category: 'API Engineering',
    explanation:
      'Illustrates how an incoming HTTP request traverses logging, recovery, authentication, and validation middleware before reaching the service layer and returning a structured JSON response.',
    keyComponents: [
      'Structured request logging and panic recovery middleware',
      'JWT verification and RBAC permission checks',
      'DTO validation before business logic execution',
      'Repository abstraction over SQL/NoSQL storage',
    ],
    diagram: `sequenceDiagram
    participant C as Client
    participant M as Middleware (Log/Auth/RBAC)
    participant H as Handler & Validator
    participant S as Service Layer
    participant R as Repository / DB
    C->>M: HTTP Request + Bearer Token
    M->>H: Verified Context
    H->>S: Validated Input DTO
    S->>R: Transactional Query
    R-->>S: Domain Record
    S-->>C: JSON Response (200 / 4xx / 5xx)`,
  },
  {
    id: 'graphql-architecture',
    title: 'GraphQL Architecture',
    subtitle: 'Schema-first resolvers with GQLGen & DataLoaders',
    category: 'API Engineering',
    explanation:
      'Demonstrates a schema-first GraphQL server (such as GQLGen in Golang) where a single endpoint resolves typed queries and mutations while batching database lookups to prevent N+1 queries.',
    keyComponents: [
      'Strongly-typed GraphQL schema (Queries, Mutations)',
      'Context-aware authentication and field-level authorization',
      'DataLoader batching to eliminate N+1 database queries',
      'Unified aggregation across relational and cache layers',
    ],
    diagram: `flowchart TD
    Client["Web / Mobile Client"] --> Endpoint["/graphql Endpoint"]
    Endpoint --> Parser["Query Parser & Validator"]
    Parser --> Resolvers["GQLGen Resolvers"]
    Resolvers --> Loader["DataLoader (Batch & Cache)"]
    Loader --> PG[("PostgreSQL")]
    Loader --> Redis[("Redis Cache")]`,
  },
  {
    id: 'auth-flow',
    title: 'Authentication & Authorization Flow',
    subtitle: 'Stateless JWT issuance with RBAC enforcement',
    category: 'Security',
    explanation:
      'A standard JWT + RBAC authentication flow separating credential verification, short-lived access tokens, refresh token rotation, and role-based endpoint guards.',
    keyComponents: [
      'Password hashing and credential verification',
      'Short-lived signed JWT access tokens with role claims',
      'Refresh token validation and revocation support',
      'RBAC middleware enforcing route and resource permissions',
    ],
    diagram: `sequenceDiagram
    participant U as User
    participant A as Auth Service
    participant G as RBAC Guard
    participant P as Protected Resource
    U->>A: POST /login (Credentials)
    A-->>U: Access JWT + Refresh Token
    U->>G: Request + Authorization: Bearer JWT
    G->>G: Verify Signature & Role Claims
    G->>P: Authorized Request
    P-->>U: Protected Data`,
  },
  {
    id: 'payment-gateway',
    title: 'Payment Gateway Integration',
    subtitle: 'Idempotent checkout, verification & webhook handling',
    category: 'Integrations',
    explanation:
      'Illustrates a resilient payment integration pattern: creating a pending order, redirecting to the payment gateway, and confirming fulfillment only after server-side verification or signed webhook confirmation.',
    keyComponents: [
      'Pending transaction record created before gateway redirect',
      'Idempotency keys to prevent duplicate charges',
      'Server-side payment verification / callback validation',
      'Atomic state transition to confirmed access/fulfillment',
    ],
    diagram: `sequenceDiagram
    participant U as User
    participant B as Backend API
    participant PG as Payment Gateway
    participant DB as Database
    U->>B: Initiate Checkout
    B->>DB: Create Pending Order
    B-->>U: Payment Session / Redirect
    U->>PG: Complete Payment
    PG-->>B: Callback / Webhook Notification
    B->>PG: Verify Transaction Status
    PG-->>B: Verified Paid
    B->>DB: Mark Confirmed & Provision Access`,
  },
  {
    id: 'background-jobs',
    title: 'Background Job Processing',
    subtitle: 'Scheduled cron jobs & asynchronous worker queues',
    category: 'Reliability',
    explanation:
      'Shows how time-based schedules (e.g., gocron) and event-driven queues offload heavy or recurring tasks from the synchronous API request path.',
    keyComponents: [
      'Cron scheduler for recurring daily/monthly batch tasks',
      'Worker pool consuming queued jobs with retry/backoff',
      'Dead-letter handling for failed job inspection',
      'Downstream notifications dispatched asynchronously',
    ],
    diagram: `flowchart LR
    API["API Server"] --> Queue["Job Queue"]
    Cron["Cron Scheduler (gocron)"] --> Queue
    Queue --> Worker["Background Workers"]
    Worker --> DB[("Database")]
    Worker --> Notify["Notification Service"]
    Worker -. "On Max Retries" .-> DLQ["Dead Letter Queue"]`,
  },
  {
    id: 'db-caching',
    title: 'Database & Caching Architecture',
    subtitle: 'Cache-aside pattern with Redis & relational storage',
    category: 'Data Layer',
    explanation:
      'Demonstrates the cache-aside pattern using Redis in front of PostgreSQL/MySQL, paired with connection pooling and versioned migrations (e.g., Goose) to keep reads fast and writes consistent.',
    keyComponents: [
      'Cache-aside lookup in Redis before hitting primary SQL',
      'TTL expiration and explicit invalidation on writes',
      'Connection pool management for predictable DB load',
      'Versioned schema migrations for safe deployments',
    ],
    diagram: `flowchart LR
    Service["Backend Service"] -->|"1. Check Cache"| Redis[("Redis Cache")]
    Redis -->|"Cache Hit"| Service
    Service -->|"2. Cache Miss"| Pool["Connection Pool"]
    Pool --> SQL[("PostgreSQL / MySQL")]
    Service -->|"3. Populate TTL"| Redis
    Migrations["Goose Migrations"] --> SQL`,
  },
];
