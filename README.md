Marvel Store: Tier-1 Distributed E-Commerce Ecosystem
Marvel Store is a high-performance, multi-tenant marketplace engineered for Marvel enthusiasts to collect premium merchandise (Stark Tech replicas, Asgardian props, hoodies, and comic frames). Sellers manage dynamic inventory, while platform owners maintain global governance via a protected super terminal.

Designed to handle traffic surges during movie trailer drops or exclusive collectible releases, the architecture prevents race conditions and isolates backend services.

🏗️ Architectural Core
Ingress Traffic Splitting: An Nginx Load Balancer reads host headers to cleanly isolate traffic across three subdomains: marvelstore.com (Customer Store), admin.marvelstore.com (Seller Matrix), and super.marvelstore.com (Platform Control).

Hybrid Storage Layer: Built with a PostgreSQL Primary Node for strict transactional data (orders, stock totals, payouts), shielded by a PgBouncer connection pooler. Rich, text-indexed catalogs run on MongoDB Read Replicas.

The High-Speed Engine: Redis stores active sessions and manages atomic inventory counters (DECRBY) during flash drops, making overselling mathematically impossible.

Decoupled Job Workers: Heavy operations—like bulk CSV spreadsheet processing, payment webhooks, and automated notifications—are offloaded to background BullMQ queues.

🔄 System API Blueprint
Plaintext
/api/auth       -> Unified Identity Gateway (Async crypto offloading, session token caching)
/api/products   -> Dual-DB Matrix (Postgres transactions synced with dynamic Mongo catalogs)
/api/admin/bulk -> Asynchronous Spreadsheet Ingestion (Presigned cloud storage upload + BullMQ)
/api/checkout   -> Surge Checkout Guard (Redis inventory checking -> Asynchronous worker checkout)
/api/super      -> Governance Layer (Isolated Postgres Read Replica analytics reporting)
🛠️ Technical Stack
Frontend: Vite, React.js, Axios, Tailwind CSS, Lucide-React

Backend: Node.js, Express.js, Socket.io (WebSockets)

Databases: PostgreSQL (Relational Engine), MongoDB (Catalog Engine), Redis (Cache Layer)

DevOps: PgBouncer (Connection Shield), Nginx (Reverse Proxy), BullMQ (Job Queues), Docker
