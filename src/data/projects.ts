import type { ProjectDetail } from '@/types/portfolio';

export const projectsData: ProjectDetail[] = [
  {
    slug: 'orblinq',
    id: '01',
    title: 'Orblinq',
    category: 'B2B E-commerce',
    company: 'CBNITS',
    technologies: ['Golang', 'PostgreSQL'],
    shortDescription:
      'A B2B e-commerce platform supporting customized bulk orders for corporate customers.',
    overview:
      'Orblinq is a B2B e-commerce platform designed to handle customized bulk ordering workflows for corporate buyers, requiring structured product catalogs, order lifecycle tracking, and role-based access.',
    businessProblem:
      'Corporate procurement involves multi-tier user roles, bulk order customization, and consistent order state tracking—workflows that standard consumer storefronts do not model cleanly.',
    solution:
      'Built a Golang backend backed by PostgreSQL to power product management, bulk order tracking, and role-based user operations with transactional data integrity.',
    contributions: [
      'Backend API development.',
      'Product management.',
      'Order tracking.',
      'Role-based user functionalities.',
      'Database operations.',
    ],
    keyWorkflows: [
      'Product catalog creation, updates, and corporate visibility controls',
      'Customized bulk order submission and status progression tracking',
      'Role-based access checks for corporate buyers and administrators',
      'PostgreSQL transactional persistence for order and product records',
    ],
    architectureDiagram: `flowchart LR
    Client["Corporate Portal / Client"] --> API["Golang REST API"]
    API --> RBAC["Role-Based Access Layer"]
    RBAC --> ProdSvc["Product Management"]
    RBAC --> OrderSvc["Order Tracking"]
    ProdSvc --> DB[("PostgreSQL")]
    OrderSvc --> DB`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      '[Editable Placeholder] Add specific bulk-order validation or concurrency challenges you solved.',
      'Maintaining clean role boundaries across corporate buyer and administrative actions.',
    ],
    lessonsLearned: [
      'Structuring relational schemas in PostgreSQL for multi-step B2B order lifecycles.',
      '[Editable Placeholder] Add key engineering takeaways from this project.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'ezpharmacy',
    id: '02',
    title: 'eZPharmacy',
    category: 'Healthcare Technology',
    company: 'CBNITS',
    technologies: ['Golang', 'GraphQL', 'PostgreSQL'],
    shortDescription:
      'A healthcare application supporting interactions between doctors, patients and pharmacists.',
    overview:
      'eZPharmacy connects doctors, patients, and pharmacists on a unified healthcare platform, enabling structured prescription workflows, medical history access, and cross-role communication.',
    businessProblem:
      'Coordinating prescriptions, patient medical history, and communication between three distinct healthcare personas requires flexible, strongly-typed data fetching and strict relational consistency.',
    solution:
      'Implemented GraphQL APIs in Golang connected to PostgreSQL to serve tailored queries and mutations for doctors, patients, and pharmacists without over-fetching.',
    contributions: [
      'GraphQL API development.',
      'Prescription-related workflows.',
      'Medical history management.',
      'Communication-related functionalities.',
    ],
    keyWorkflows: [
      'Doctor-to-pharmacist and patient prescription lifecycle management',
      'Patient medical history retrieval and structured updates',
      'Communication workflows bridging patients, doctors, and pharmacists',
      'GraphQL schema resolvers backed by PostgreSQL queries',
    ],
    architectureDiagram: `flowchart LR
    Actors["Doctors / Patients / Pharmacists"] --> GQL["Golang GraphQL API"]
    GQL --> Rx["Prescription Workflows"]
    GQL --> History["Medical History"]
    GQL --> Comm["Communication Module"]
    Rx --> DB[("PostgreSQL")]
    History --> DB
    Comm --> DB`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      'Designing GraphQL schemas that serve distinct views for doctors, patients, and pharmacists cleanly.',
      '[Editable Placeholder] Add specific prescription or medical data modeling challenges.',
    ],
    lessonsLearned: [
      'Using Golang with GraphQL to enforce type safety across multi-role healthcare workflows.',
      '[Editable Placeholder] Add key engineering takeaways from this project.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'ezrx',
    id: '03',
    title: 'eZRX',
    category: 'Pharmaceutical Distribution',
    company: 'CBNITS',
    technologies: ['Golang', 'GraphQL'],
    shortDescription:
      'A pharmaceutical distribution platform supporting supply-chain operations.',
    overview:
      'eZRX is a pharmaceutical distribution platform supporting supply-chain operations, inventory tracking, and order processing, developed collaboratively within a 10-member engineering team.',
    businessProblem:
      'Pharmaceutical supply chains require coordinated inventory visibility and accurate order processing across multiple stakeholders.',
    solution:
      'Developed GraphQL APIs in Golang for inventory management and order processing while collaborating closely within a 10-member development team.',
    contributions: [
      'GraphQL API development.',
      'Inventory management.',
      'Order processing.',
      'Collaboration within a 10-member development team.',
    ],
    keyWorkflows: [
      'Pharmaceutical inventory tracking and availability updates',
      'Supply-chain order creation and fulfillment processing',
      'GraphQL resolver integration across shared team modules',
    ],
    architectureDiagram: `flowchart LR
    SupplyClient["Distribution Portal"] --> GQL["Golang GraphQL API"]
    GQL --> Inv["Inventory Management"]
    GQL --> Orders["Order Processing"]
    Inv --> Store[("Supply Chain Data Store")]
    Orders --> Store`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      'Coordinating GraphQL schema changes and API contracts across a 10-member team.',
      '[Editable Placeholder] Add specific inventory or order-processing challenges.',
    ],
    lessonsLearned: [
      'Effective schema-first collaboration and API contract discipline in larger engineering teams.',
      '[Editable Placeholder] Add key engineering takeaways from this project.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'swiftsecurity',
    id: '04',
    title: 'SwiftSecurity',
    category: 'Cybersecurity',
    company: 'CBNITS',
    technologies: ['Golang', 'MongoDB', 'Microservices'],
    shortDescription:
      'A cybersecurity platform supporting threat detection and security response workflows.',
    overview:
      'SwiftSecurity is a cybersecurity platform built on a microservices architecture in Golang and MongoDB to support threat detection and security response workflows.',
    businessProblem:
      'Security platforms must process threat signals reliably with low latency so response workflows are not delayed under load.',
    solution:
      'Contributed to Golang microservices backed by MongoDB, focusing on backend optimization, latency reduction, and overall service reliability.',
    contributions: [
      'Microservice development.',
      'Backend optimization.',
      'Latency reduction.',
      'Reliability improvements.',
    ],
    keyWorkflows: [
      'Modular microservice handling for threat detection events',
      'Security response workflow orchestration',
      'MongoDB document storage and query path optimization',
    ],
    architectureDiagram: `flowchart LR
    Events["Security Signals"] --> Gateway["Service Entry"]
    Gateway --> Detect["Threat Detection Microservice (Go)"]
    Gateway --> Respond["Response Workflow Microservice (Go)"]
    Detect --> Mongo[("MongoDB")]
    Respond --> Mongo`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      'Identifying and reducing backend latency bottlenecks in microservice request paths.',
      'Improving service reliability for continuous security workflows.',
    ],
    lessonsLearned: [
      'Profiling Golang services and optimizing MongoDB access patterns for lower latency.',
      '[Editable Placeholder] Add specific reliability lessons learned.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'crew-stay',
    id: '05',
    title: 'Crew Stay',
    category: 'Travel & Hospitality',
    company: 'CBNITS',
    technologies: ['Node.js', 'Express.js', 'MongoDB'],
    shortDescription:
      'A property booking platform similar to Airbnb.',
    overview:
      'Crew Stay is a travel and hospitality property booking platform enabling users to discover properties, manage bookings, and interact through structured user accounts.',
    businessProblem:
      'Property booking platforms need flexible property search, reliable booking APIs, and clean user and listing data structures.',
    solution:
      'Built backend services using Node.js, Express.js, and MongoDB covering property search, booking APIs, user management, and database schema design.',
    contributions: [
      'Property search.',
      'Booking APIs.',
      'User management.',
      'Database structure.',
    ],
    keyWorkflows: [
      'Filtered property search and listing retrieval',
      'Property booking creation and reservation APIs',
      'User account management and authentication',
      'Document-oriented MongoDB schema design for listings and bookings',
    ],
    architectureDiagram: `flowchart LR
    Web["Booking Web / Mobile Client"] --> Express["Node.js / Express.js API"]
    Express --> Search["Property Search"]
    Express --> Booking["Booking APIs"]
    Express --> Users["User Management"]
    Search --> Mongo[("MongoDB")]
    Booking --> Mongo
    Users --> Mongo`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      'Structuring MongoDB collections to support efficient property search and booking lookups.',
      '[Editable Placeholder] Add specific booking conflict or search challenges.',
    ],
    lessonsLearned: [
      'Designing RESTful Express.js APIs and document schemas for hospitality booking flows.',
      '[Editable Placeholder] Add key engineering takeaways from this project.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'mednova-ai',
    id: '06',
    title: 'MedNova.AI',
    category: 'Artificial Intelligence',
    company: 'CBNITS',
    technologies: ['Python', 'Ollama', 'Vector Databases'],
    shortDescription:
      'An AI-powered healthcare assistant using healthcare-related information sources.',
    overview:
      'MedNova.AI is an AI-powered healthcare assistant built with Python, Ollama, and vector databases to deliver semantic search and intelligent question-answering over healthcare information sources.',
    businessProblem:
      'Healthcare information retrieval requires accurate semantic matching against domain knowledge sources rather than generic keyword search.',
    solution:
      'Integrated Ollama local LLM capabilities with vector database indexing in Python to power semantic search and context-aware question-answering workflows.',
    contributions: [
      'AI model integration.',
      'Ollama integration.',
      'Vector database integration.',
      'Semantic search.',
      'Intelligent question-answering workflows.',
    ],
    keyWorkflows: [
      'Embedding and indexing healthcare-related information sources into a vector database',
      'Semantic similarity retrieval for incoming user queries',
      'Context-augmented prompt construction and inference via Ollama',
      'Structured question-answering response delivery in Python',
    ],
    architectureDiagram: `flowchart LR
    User["User Query"] --> PyAPI["Python AI Service"]
    PyAPI --> Embed["Semantic Search"]
    Embed --> VDB[("Vector Database")]
    VDB --> Context["Retrieved Healthcare Context"]
    Context --> Ollama["Ollama LLM"]
    Ollama --> PyAPI`,
    architectureNote:
      'Illustrative conceptual architecture based on confirmed project capabilities (no proprietary company internals disclosed).',
    technicalChallenges: [
      'Connecting vector similarity retrieval cleanly with Ollama prompt workflows.',
      '[Editable Placeholder] Add specific chunking, retrieval, or prompt-tuning challenges.',
    ],
    lessonsLearned: [
      'Building Retrieval-Augmented Generation (RAG) style workflows with Ollama and vector stores.',
      '[Editable Placeholder] Add key engineering takeaways from this project.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'brainstake-accounting',
    id: '07',
    title: 'BrainStake Accounting Management',
    category: 'Financial Technology',
    company: 'NEXTZENMINDS PVT LTD',
    technologies: ['Golang', 'MySQL', 'Goose', 'gocron'],
    shortDescription:
      'An accounting management backend supporting financial business workflows.',
    overview:
      'BrainStake Accounting Management is a financial technology backend built in Golang and MySQL, utilizing Goose for database migrations and gocron for scheduled monthly financial processing workflows.',
    businessProblem:
      'Financial business workflows require version-controlled database schema changes, reliable connection management, automated monthly scheduled jobs, and timely notifications.',
    solution:
      'Developed the Golang backend with MySQL, managed schema evolution with Goose migrations, scheduled recurring monthly workflows with gocron, and integrated notification services.',
    contributions: [
      'Golang backend development.',
      'MySQL database operations.',
      'Goose database migrations.',
      'Scheduled processing using gocron.',
      'Monthly financial processing workflows.',
      'Database connection management.',
      'Notification service integration.',
    ],
    keyWorkflows: [
      'Versioned MySQL schema migrations managed via Goose',
      'Automated monthly financial processing jobs triggered by gocron',
      'Managed MySQL database connection pooling and operations',
      'External notification service integration for workflow updates',
    ],
    architectureDiagram: `flowchart LR
    API["Golang Backend"] --> DB[("MySQL")]
    Goose["Goose Migrations"] --> DB
    Cron["gocron Scheduler"] --> Jobs["Monthly Financial Workflows"]
    Jobs --> DB
    Jobs --> Notify["Notification Service"]`,
    architectureNote:
      'Illustrative conceptual architecture reflecting confirmed technologies (Golang, MySQL, Goose, gocron). Specific accounting modules are intentionally omitted.',
    technicalChallenges: [
      'Ensuring reliable execution of scheduled monthly processing jobs with gocron.',
      'Managing database connections and safe schema migrations with Goose.',
    ],
    lessonsLearned: [
      'Disciplined migration management with Goose and dependable background scheduling in Go.',
      '[Editable Placeholder] Add confirmed engineering takeaways as appropriate.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'eschools-management',
    id: '08',
    title: 'eSchools Management',
    category: 'Education Technology',
    company: 'NEXTZENMINDS PVT LTD',
    technologies: ['Golang', 'Stack Configuration Pending'],
    stackNote: 'Golang confirmed — confirm and configure the full backend stack in src/data/projects.ts.',
    shortDescription:
      'An education management application.',
    overview:
      '[Editable Placeholder] eSchools Management is an education management application. Update this overview with confirmed platform scope and target users.',
    businessProblem:
      '[Editable Placeholder] Describe the core educational administration or institutional workflow problem addressed by eSchools Management.',
    solution:
      '[Editable Placeholder] Describe the Golang backend solution once the full technology stack and module details are confirmed.',
    contributions: [
      '[Editable Placeholder] Add confirmed backend development contributions.',
      '[Editable Placeholder] Add confirmed API or database responsibilities.',
      '[Editable Placeholder] Add confirmed integration or workflow contributions.',
    ],
    keyWorkflows: [
      '[Editable Placeholder] Add confirmed backend workflows for eSchools Management.',
    ],
    architectureDiagram: `flowchart LR
    Client["School Portal Client"] --> GoAPI["Golang Backend Service"]
    GoAPI --> Store[("Database — Confirm Stack")]`,
    architectureNote:
      'Placeholder diagram — update once the complete eSchools Management stack is confirmed.',
    technicalChallenges: [
      '[Editable Placeholder] Add confirmed technical challenges.',
    ],
    lessonsLearned: [
      '[Editable Placeholder] Add confirmed lessons learned.',
    ],
    hasEditablePlaceholders: true,
  },
  {
    slug: 'amai-learning-platform',
    id: '09',
    title: 'AMAI – Online Learning Platform',
    category: 'EdTech',
    company: 'NEXTZENMINDS PVT LTD',
    technologies: ['iVeri Payment Gateway', 'Backend Stack — Confirm Configuration'],
    stackNote:
      'Payment gateway integration with iVeri is confirmed. Confirm and configure the full backend technology stack in src/data/projects.ts.',
    shortDescription:
      'An online learning platform where students can independently enroll, complete payments through the iVeri payment gateway and access live classes.',
    overview:
      'AMAI is an online learning platform enabling students to register, independently enroll in courses, complete payments via the iVeri payment gateway, and gain access to live classes upon payment verification.',
    businessProblem:
      'Students need a seamless self-service enrollment flow where course access is reliably unlocked only after payment through iVeri is verified.',
    solution:
      'Implemented the backend enrollment and iVeri payment integration workflows connecting student registration, payment verification, enrollment confirmation, and live-class access.',
    contributions: [
      'Student enrollment.',
      'Payment gateway integration with iVeri.',
      'Payment and enrollment workflows.',
      'Live-class access.',
    ],
    keyWorkflows: [
      'Student Registration',
      'Course Enrollment',
      'Payment through iVeri',
      'Payment Verification',
      'Enrollment Confirmation',
      'Live Class Access',
    ],
    workflowSteps: [
      'Student Registration',
      'Course Enrollment',
      'Payment through iVeri',
      'Payment Verification',
      'Enrollment Confirmation',
      'Live Class Access',
    ],
    architectureDiagram: `flowchart TD
    S1["Student Registration"] --> S2["Course Enrollment"]
    S2 --> S3["Payment through iVeri"]
    S3 --> S4["Payment Verification"]
    S4 --> S5["Enrollment Confirmation"]
    S5 --> S6["Live Class Access"]`,
    architectureNote:
      'Confirmed end-to-end student enrollment and iVeri payment workflow.',
    technicalChallenges: [
      'Ensuring enrollment confirmation and live-class access occur strictly after verified iVeri payment responses.',
      '[Editable Placeholder] Add any additional confirmed payment callback or state-handling details.',
    ],
    lessonsLearned: [
      'Designing deterministic state transitions across registration, payment verification, and access provisioning.',
      '[Editable Placeholder] Confirm and add backend stack details.',
    ],
    hasEditablePlaceholders: true,
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projectsData.find((project) => project.slug === slug);
}
