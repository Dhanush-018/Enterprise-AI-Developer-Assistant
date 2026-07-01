# Enterprise AI Developer Assistant — Full Documentation

> **Note on scope:** This documentation is generated from the project description you provided (tech stack, workflow, module list, and table/endpoint categories). No source code was uploaded to this conversation, so exact field names, column types, and endpoint signatures below are presented as a **standard, reasonable implementation pattern** for the stack you described (FastAPI + SQLAlchemy + PostgreSQL + JWT + ChromaDB + LangChain + Sentence Transformers + Gemini) rather than a literal read of your code. Before publishing, verify table columns, exact routes, and request/response bodies against your actual repository — I'm happy to regenerate any section with full accuracy once the source is uploaded.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Database Design](#3-database-design)
4. [RAG Pipeline](#4-rag-pipeline)
5. [API Documentation](#5-api-documentation)
6. [Installation Guide](#6-installation-guide)
7. [User Guide](#7-user-guide)
8. [Developer Guide](#8-developer-guide)
9. [Deployment Guide](#9-deployment-guide)
10. [Future Enhancements](#10-future-enhancements)

---

## 1. Project Overview

### 1.1 Introduction

**Enterprise AI Developer Assistant** is a full-stack enterprise knowledge management platform that lets developers securely manage projects, developers, and technical documents, while interacting with an AI-powered chatbot for both document-based and database-based Q&A.

### 1.2 Problem Statement

Enterprise development teams typically struggle with:

- Technical documentation (specs, wikis, design docs, PDFs) scattered across drives and folders, making it hard to search or reuse.
- No unified system to track projects, developers, teams, repositories, and their relationships in one place.
- Engineers spending significant time manually searching documents or database schemas to answer routine technical questions.
- No secure, role-aware way to expose internal knowledge to an AI assistant without duplicating effort or losing context.

### 1.3 Objectives

- Provide a **secure, authenticated** platform (JWT-based) for managing enterprise projects, developers, and documents.
- Allow users to **upload PDF documents** and automatically process them into a searchable knowledge base.
- Enable **natural language question answering** over uploaded documents using Retrieval-Augmented Generation (RAG).
- Enable **natural language question answering over the PostgreSQL schema**, so users can ask about system data without writing SQL.
- Maintain **chat history** for traceability and continuity of AI conversations.
- Offer a clean, modular backend built on FastAPI that is easy to extend with new services.

### 1.4 Implemented Solution

The platform is implemented as a full-stack system:

- **Frontend**: A web client that authenticates users and provides UI for projects, developers, documents, and the AI chatbot.
- **Backend (FastAPI)**: Exposes REST APIs for authentication, project/developer/document management, and chat.
- **Authentication**: JWT-based authentication protects all sensitive endpoints.
- **Relational data (PostgreSQL + SQLAlchemy)**: Stores structured enterprise data — users, projects, developers, documents, and related entities.
- **Document Processing Pipeline**: PDF upload → text extraction → chunking → embedding generation (Sentence Transformers) → storage in **ChromaDB** (vector database).
- **RAG-based Chatbot**: Retrieves relevant document chunks from ChromaDB and passes them as context to the **Google Gemini API** to generate grounded answers.
- **Database Q&A Mode**: A separate chatbot mode that answers questions about the PostgreSQL schema using SQL-based retrieval instead of vector search.
- **LangChain**: Used to orchestrate parts of the retrieval/generation workflow.

### 1.5 Major Modules

| Module | Responsibility |
|---|---|
| Authentication Module | User registration/login, JWT issuance and validation |
| Project Management | CRUD for enterprise projects |
| Developer Management | CRUD for developer profiles and project associations |
| Document Management | PDF upload, storage, and lifecycle management |
| Document Processing Service | Text extraction, chunking, embedding generation |
| Vector Store (ChromaDB) | Stores and indexes chunk embeddings for semantic search |
| Retriever Service | Performs semantic search against ChromaDB |
| Gemini Service | Sends retrieved context + user query to Gemini API and returns the answer |
| Database AI Service | Converts natural language questions into schema-aware answers over PostgreSQL |
| Chat Service | Manages chat sessions and persists chat history |

### 1.6 Overall Workflow (High Level)

1. User logs in and receives a JWT.
2. User creates/manages projects, developers, and documents through authenticated REST APIs.
3. User uploads a PDF document, which is processed into embeddings and stored in ChromaDB.
4. User asks a question in the chatbot:
   - **Document mode** → RAG pipeline retrieves relevant chunks → Gemini generates the answer.
   - **Database mode** → Database AI Service interprets the question against the PostgreSQL schema and returns a data-driven answer.
5. The question and answer are saved to chat history for later reference.

---

## 2. System Architecture

### 2.1 Architecture Overview

The system follows a layered, service-oriented architecture: a frontend client, a FastAPI backend exposing REST APIs, a relational database for structured data, and a vector database for semantic document search — with an LLM (Gemini) as the generation layer.

```mermaid
graph TB
    subgraph Client
        FE[Frontend Application]
    end

    subgraph Backend["FastAPI Backend"]
        AUTH[JWT Authentication Layer]
        API[REST API Routers]
        DOCSVC[Document Upload Service]
        EXTRACT[PDF Text Extraction]
        CHUNK[Chunking Service]
        EMBED[Embedding Generation - Sentence Transformers]
        RETRIEVE[Retriever Service]
        GEMINI[Gemini Service]
        DBAI[Database AI Service]
        CHATSVC[Chat History Service]
    end

    subgraph DataLayer["Data Layer"]
        PG[(PostgreSQL)]
        CHROMA[(ChromaDB Vector Store)]
    end

    subgraph External["External Services"]
        GEMINIAPI[Google Gemini API]
    end

    FE -->|HTTPS/REST + JWT| API
    API --> AUTH
    AUTH --> PG
    API --> DOCSVC
    DOCSVC --> EXTRACT
    EXTRACT --> CHUNK
    CHUNK --> EMBED
    EMBED --> CHROMA
    DOCSVC --> PG

    API --> RETRIEVE
    RETRIEVE --> CHROMA
    RETRIEVE --> GEMINI
    GEMINI --> GEMINIAPI

    API --> DBAI
    DBAI --> PG

    API --> CHATSVC
    CHATSVC --> PG
```

### 2.2 Component Descriptions

- **Frontend**: Consumes REST APIs, stores the JWT (e.g., in memory/local storage), and attaches it as a Bearer token on every authenticated request.
- **FastAPI Backend**: Central application server exposing versioned REST endpoints, organized into routers by domain (auth, projects, developers, documents, chat, database, health).
- **JWT Authentication**: Issues signed access tokens on login; a dependency/middleware validates the token on protected routes and extracts the current user.
- **REST APIs**: Standard CRUD + action endpoints following FastAPI conventions, documented automatically via Swagger/OpenAPI.
- **PostgreSQL**: System of record for users, projects, developers, documents (metadata), and related enterprise entities.
- **Document Upload Service**: Accepts PDF uploads, validates them, stores file references, and triggers processing.
- **PDF Text Extraction**: Extracts raw text from uploaded PDFs.
- **Chunking Service**: Splits extracted text into semantically coherent chunks suitable for embedding.
- **Embedding Generation**: Uses Sentence Transformers to convert each chunk into a vector embedding.
- **ChromaDB Vector Database**: Persists chunk embeddings plus metadata (document ID, page, chunk index) for fast similarity search.
- **Retriever Service**: Embeds the user's question and performs a semantic search against ChromaDB to fetch top-matching chunks.
- **Gemini Service**: Constructs a prompt from the retrieved context and question, calls the Google Gemini API, and returns the generated answer.
- **Database AI Service**: Handles the second chatbot mode — interpreting natural language questions about the PostgreSQL schema/data and returning SQL-derived answers.
- **Chat History Service**: Persists each question/answer pair (and mode used) per user/session for later review.

### 2.3 Request Flow: Login to AI Response

```mermaid
sequenceDiagram
    actor User
    participant FE as Frontend
    participant API as FastAPI Router
    participant AUTH as JWT Auth
    participant PG as PostgreSQL
    participant RET as Retriever Service
    participant CHROMA as ChromaDB
    participant GEM as Gemini Service
    participant GAPI as Gemini API
    participant CHAT as Chat History Service

    User->>FE: Enter credentials
    FE->>API: POST /auth/login
    API->>AUTH: Validate credentials
    AUTH->>PG: Verify user record
    PG-->>AUTH: User found
    AUTH-->>API: Generate JWT
    API-->>FE: Return access token

    User->>FE: Ask a question (Document mode)
    FE->>API: POST /chat (Authorization: Bearer JWT)
    API->>AUTH: Validate token
    AUTH-->>API: Token valid, user identified
    API->>RET: Forward question
    RET->>CHROMA: Semantic search (embedded query)
    CHROMA-->>RET: Top matching chunks
    RET->>GEM: Question + retrieved context
    GEM->>GAPI: Generate answer request
    GAPI-->>GEM: Generated answer
    GEM-->>API: Final answer
    API->>CHAT: Save Q&A to chat history
    CHAT->>PG: Persist chat record
    API-->>FE: Return answer
    FE-->>User: Display AI response
```

### 2.4 Database Question Flow

```mermaid
sequenceDiagram
    actor User
    participant FE as Frontend
    participant API as FastAPI Router
    participant DBAI as Database AI Service
    participant PG as PostgreSQL
    participant CHAT as Chat History Service

    User->>FE: Ask a schema/data question
    FE->>API: POST /chat (mode=database)
    API->>DBAI: Forward question
    DBAI->>PG: Run SQL-based retrieval
    PG-->>DBAI: Query results
    DBAI-->>API: Formatted answer
    API->>CHAT: Save Q&A to chat history
    API-->>FE: Return answer
```

---

## 3. Database Design

> As noted at the top of this document, exact columns/types were not available from uploaded source code. The tables below reflect the entities you listed, modeled using standard SQLAlchemy conventions (integer/UUID primary keys, foreign keys, and typical relationships for this domain). **Please verify against your actual models before treating this as authoritative.**

### 3.1 Core Tables

| Table | Purpose |
|---|---|
| `users` | Application user accounts and credentials |
| `roles` | Defines available roles (e.g., Admin, Developer, Viewer) |
| `user_roles` | Many-to-many mapping between users and roles |
| `teams` | Enterprise teams |
| `projects` | Enterprise projects |
| `developers` | Developer profiles |
| `documents` | Uploaded PDF documents and metadata |
| `repositories` | Source code repositories linked to projects |
| `microservices` | Microservices belonging to a project |
| `apis` | API definitions exposed by microservices |
| `source_files` | Source files tracked within a repository |
| `wiki_pages` | Technical documentation/wiki content |
| `releases` | Release/version records for a project |
| `deployments` | Deployment records for a release/microservice |
| `tasks` | Work items/tasks assigned to developers |
| `user_stories` | Agile user stories linked to projects/tasks |
| `code_reviews` | Code review records linked to source files/tasks |
| `feedback` | Feedback entries (e.g., on releases or documents) |
| `bugs` | Bug/defect tracking records |
| `chat_history` | AI chatbot conversation log per user |

### 3.2 Relationships Summary

- `users` 1—* `chat_history` (a user has many chat messages)
- `users` *—* `roles` via `user_roles`
- `users` *—* `teams` (developers/users belong to teams)
- `teams` 1—* `projects` (a team owns multiple projects)
- `projects` 1—* `developers` (developers assigned to a project)
- `projects` 1—* `documents`
- `projects` 1—* `repositories`
- `projects` 1—* `microservices`
- `projects` 1—* `releases`
- `projects` 1—* `tasks`
- `projects` 1—* `user_stories`
- `repositories` 1—* `source_files`
- `microservices` 1—* `apis`
- `microservices` 1—* `deployments`
- `releases` 1—* `deployments`
- `source_files` 1—* `code_reviews`
- `tasks` 1—* `code_reviews`
- `user_stories` 1—* `tasks`
- `releases` 1—* `feedback`
- `documents` 1—* `feedback`
- `projects` 1—* `bugs`
- `developers` 1—* `bugs` (assignee)

### 3.3 Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned_to
    USERS ||--o{ CHAT_HISTORY : sends
    USERS }o--o{ TEAMS : belongs_to

    TEAMS ||--o{ PROJECTS : owns
    PROJECTS ||--o{ DEVELOPERS : includes
    PROJECTS ||--o{ DOCUMENTS : contains
    PROJECTS ||--o{ REPOSITORIES : has
    PROJECTS ||--o{ MICROSERVICES : has
    PROJECTS ||--o{ RELEASES : has
    PROJECTS ||--o{ TASKS : has
    PROJECTS ||--o{ USER_STORIES : has
    PROJECTS ||--o{ BUGS : has

    REPOSITORIES ||--o{ SOURCE_FILES : contains
    SOURCE_FILES ||--o{ CODE_REVIEWS : reviewed_in

    MICROSERVICES ||--o{ APIS : exposes
    MICROSERVICES ||--o{ DEPLOYMENTS : deployed_as

    RELEASES ||--o{ DEPLOYMENTS : triggers
    RELEASES ||--o{ FEEDBACK : receives

    USER_STORIES ||--o{ TASKS : breaks_into
    TASKS ||--o{ CODE_REVIEWS : results_in
    DEVELOPERS ||--o{ BUGS : assigned

    DOCUMENTS ||--o{ FEEDBACK : receives
    DOCUMENTS ||--o{ WIKI_PAGES : linked_to

    USERS {
        int id PK
        string username
        string email
        string password_hash
        datetime created_at
    }
    ROLES {
        int id PK
        string name
    }
    USER_ROLES {
        int id PK
        int user_id FK
        int role_id FK
    }
    TEAMS {
        int id PK
        string name
    }
    PROJECTS {
        int id PK
        string name
        string description
        int team_id FK
        datetime created_at
    }
    DEVELOPERS {
        int id PK
        string name
        string email
        int project_id FK
    }
    DOCUMENTS {
        int id PK
        string filename
        string file_path
        int project_id FK
        int uploaded_by FK
        datetime uploaded_at
    }
    REPOSITORIES {
        int id PK
        string name
        string url
        int project_id FK
    }
    SOURCE_FILES {
        int id PK
        string file_path
        int repository_id FK
    }
    MICROSERVICES {
        int id PK
        string name
        int project_id FK
    }
    APIS {
        int id PK
        string endpoint_path
        string method
        int microservice_id FK
    }
    RELEASES {
        int id PK
        string version
        int project_id FK
        datetime released_at
    }
    DEPLOYMENTS {
        int id PK
        string environment
        int release_id FK
        int microservice_id FK
        datetime deployed_at
    }
    TASKS {
        int id PK
        string title
        string status
        int project_id FK
        int user_story_id FK
        int developer_id FK
    }
    USER_STORIES {
        int id PK
        string title
        string description
        int project_id FK
    }
    CODE_REVIEWS {
        int id PK
        int task_id FK
        int source_file_id FK
        string status
        string comments
    }
    FEEDBACK {
        int id PK
        string content
        int release_id FK
        int document_id FK
    }
    BUGS {
        int id PK
        string title
        string severity
        string status
        int project_id FK
        int developer_id FK
    }
    WIKI_PAGES {
        int id PK
        string title
        text content
        int document_id FK
    }
    CHAT_HISTORY {
        int id PK
        int user_id FK
        string mode
        text question
        text answer
        datetime created_at
    }
```

---

## 4. RAG Pipeline

### 4.1 Overview

The Retrieval-Augmented Generation (RAG) pipeline lets the chatbot answer questions grounded in the enterprise's uploaded PDF documents, rather than relying solely on the LLM's general knowledge.

### 4.2 Pipeline Stages

**1. Upload PDF**
The user uploads a PDF via the Document Upload Service. The file is validated (type/size) and stored, with metadata saved in PostgreSQL.

**2. Extract Text**
The PDF Text Extraction component reads the PDF and extracts raw text content page by page.

**3. Chunk Text**
The Chunking Service splits the extracted text into smaller, semantically coherent chunks (e.g., by paragraph or fixed token windows with overlap), which is necessary because embedding models and LLMs perform better on focused, appropriately sized text segments.

**4. Generate Sentence Transformer Embeddings**
Each chunk is passed through a Sentence Transformers model to produce a dense vector embedding representing its semantic meaning.

**5. Store Chunks and Metadata in ChromaDB**
Each embedding is stored in ChromaDB along with metadata such as document ID, chunk index, and source page — enabling both similarity search and traceability back to the original document.

**6. Convert User Question to Embedding**
When a user asks a question in document mode, the Retriever Service encodes the question using the same Sentence Transformers model, ensuring the query and document chunks live in the same vector space.

**7. Semantic Search**
The question embedding is compared against stored chunk embeddings in ChromaDB using vector similarity search.

**8. Retrieve Top Matching Chunks**
The top-N most relevant chunks are retrieved based on similarity score.

**9. Pass Context to Gemini API**
The Gemini Service assembles a prompt combining the user's question and the retrieved chunks as context, then sends it to the Google Gemini API.

**10. Generate Final Answer**
Gemini generates a grounded answer using the provided context, which is returned to the user and saved to chat history.

### 4.3 RAG Pipeline Flow Diagram

```mermaid
flowchart TD
    A[Upload PDF] --> B[Extract Text]
    B --> C[Chunk Text]
    C --> D[Generate Sentence Transformer Embeddings]
    D --> E[(Store Chunks + Metadata in ChromaDB)]

    F[User Question] --> G[Convert Question to Embedding]
    G --> H[Semantic Search in ChromaDB]
    E -.-> H
    H --> I[Retrieve Top Matching Chunks]
    I --> J[Pass Context + Question to Gemini API]
    J --> K[Generate Final Answer]
    K --> L[Return Answer to User]
    K --> M[(Save to Chat History)]
```

### 4.4 Ingestion vs. Query Time

```mermaid
graph LR
    subgraph Ingestion["Ingestion Time (on upload)"]
        A1[PDF] --> A2[Text Extraction] --> A3[Chunking] --> A4[Embedding] --> A5[(ChromaDB)]
    end
    subgraph QueryTime["Query Time (on question)"]
        B1[User Question] --> B2[Embed Question] --> B3[Similarity Search]
        A5 -.indexed chunks.-> B3
        B3 --> B4[Top-K Chunks] --> B5[Gemini Prompt] --> B6[Answer]
    end
```

---

## 5. API Documentation

> Documented in Swagger/OpenAPI style, organized by domain. Exact paths/schemas should be cross-checked against your live `/docs` (Swagger UI) once the backend is running, since this reflects the standard structure implied by your module list rather than a line-by-line code read.

### 5.1 Authentication

#### `POST /auth/register`
- **Description**: Register a new user account.
- **Auth required**: No
- **Request Body**:
```json
{
  "username": "jdoe",
  "email": "jdoe@company.com",
  "password": "SecurePass123"
}
```
- **Response** (201):
```json
{
  "id": 1,
  "username": "jdoe",
  "email": "jdoe@company.com"
}
```

#### `POST /auth/login`
- **Description**: Authenticate a user and issue a JWT access token.
- **Auth required**: No
- **Request Body**:
```json
{
  "username": "jdoe",
  "password": "SecurePass123"
}
```
- **Response** (200):
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer"
}
```

### 5.2 Projects

#### `GET /projects`
- **Description**: List all projects visible to the current user.
- **Auth required**: Yes
- **Response** (200):
```json
[
  { "id": 1, "name": "Core Platform", "description": "Main enterprise platform" }
]
```

#### `POST /projects`
- **Description**: Create a new project.
- **Auth required**: Yes
- **Request Body**:
```json
{ "name": "Core Platform", "description": "Main enterprise platform" }
```
- **Response** (201):
```json
{ "id": 1, "name": "Core Platform", "description": "Main enterprise platform" }
```

#### `GET /projects/{project_id}`
- **Description**: Retrieve details of a specific project.
- **Auth required**: Yes

#### `PUT /projects/{project_id}`
- **Description**: Update a project.
- **Auth required**: Yes

#### `DELETE /projects/{project_id}`
- **Description**: Delete a project.
- **Auth required**: Yes

### 5.3 Developers

#### `GET /developers`
- **Description**: List all developers.
- **Auth required**: Yes

#### `POST /developers`
- **Description**: Add a new developer.
- **Auth required**: Yes
- **Request Body**:
```json
{ "name": "Jane Doe", "email": "jane@company.com", "project_id": 1 }
```

#### `GET /developers/{developer_id}`
- **Description**: Retrieve a developer's profile.
- **Auth required**: Yes

#### `PUT /developers/{developer_id}`
- **Description**: Update a developer profile.
- **Auth required**: Yes

#### `DELETE /developers/{developer_id}`
- **Description**: Remove a developer.
- **Auth required**: Yes

### 5.4 Documents

#### `POST /documents/upload`
- **Description**: Upload a PDF document; triggers text extraction, chunking, embedding, and storage in ChromaDB.
- **Auth required**: Yes
- **Request Body**: `multipart/form-data` with `file` field (PDF) and `project_id`.
- **Response** (201):
```json
{
  "id": 10,
  "filename": "architecture_spec.pdf",
  "project_id": 1,
  "status": "processed"
}
```

#### `GET /documents`
- **Description**: List uploaded documents.
- **Auth required**: Yes

#### `GET /documents/{document_id}`
- **Description**: Get metadata for a specific document.
- **Auth required**: Yes

#### `DELETE /documents/{document_id}`
- **Description**: Delete a document and its associated chunks/embeddings.
- **Auth required**: Yes

### 5.5 Chat

#### `POST /chat`
- **Description**: Ask the AI a question in either `document` (RAG) or `database` (SQL-based) mode.
- **Auth required**: Yes
- **Request Body**:
```json
{
  "question": "What does the deployment pipeline for the billing service look like?",
  "mode": "document"
}
```
- **Response** (200):
```json
{
  "answer": "Based on the uploaded architecture document, the billing service is deployed via...",
  "mode": "document",
  "sources": ["architecture_spec.pdf (page 4)"]
}
```

#### `GET /chat/history`
- **Description**: Retrieve the current user's chat history.
- **Auth required**: Yes
- **Response** (200):
```json
[
  {
    "id": 1,
    "question": "What tables store deployment info?",
    "answer": "The `deployments` table stores deployment records...",
    "mode": "database",
    "created_at": "2026-06-30T10:15:00Z"
  }
]
```

### 5.6 Database

#### `POST /database/query`
- **Description**: Ask a natural language question about the PostgreSQL schema/data; answered via SQL-based retrieval.
- **Auth required**: Yes
- **Request Body**:
```json
{ "question": "How many active projects are there?" }
```
- **Response** (200):
```json
{ "answer": "There are 12 active projects.", "generated_sql": "SELECT COUNT(*) FROM projects WHERE status = 'active';" }
```

### 5.7 Health

#### `GET /health`
- **Description**: Health check endpoint for uptime monitoring.
- **Auth required**: No
- **Response** (200):
```json
{ "status": "ok" }
```

---

## 6. Installation Guide

### 6.1 Prerequisites

- Python 3.10+
- PostgreSQL 13+
- Node.js 18+ (for frontend, if applicable)
- Git

### 6.2 Clone the Repository

```bash
git clone <your-repository-url>
cd enterprise-ai-developer-assistant
```

### 6.3 Backend Setup

**Create a virtual environment:**
```bash
python -m venv venv
# Activate:
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate         # Windows
```

**Install backend dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

### 6.4 Configure Environment Variables

Create a `.env` file in the backend root:

```env
# Database
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/enterprise_ai_db

# JWT
JWT_SECRET_KEY=your-secret-key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

# ChromaDB
CHROMA_PERSIST_DIR=./chroma_store

# Google Gemini
GEMINI_API_KEY=your-gemini-api-key
```

### 6.5 Setup PostgreSQL

```bash
# Create the database
createdb enterprise_ai_db

# Run migrations (if using Alembic)
alembic upgrade head
```

### 6.6 Run the Backend

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 6.7 Frontend Setup

```bash
cd ../frontend
npm install
```

### 6.8 Run the Frontend

```bash
npm run dev
```

### 6.9 Verify Swagger Documentation

Open your browser to:
```
http://localhost:8000/docs
```
This shows the interactive Swagger/OpenAPI UI for all backend endpoints.

### 6.10 Access the Application

- **Backend API**: `http://localhost:8000`
- **Frontend**: `http://localhost:5173` (or the port configured by your frontend tool)

### 6.11 Troubleshooting

| Issue | Likely Cause | Fix |
|---|---|---|
| `could not connect to server` (Postgres) | PostgreSQL not running or wrong `DATABASE_URL` | Confirm service is running; check credentials/port |
| `401 Unauthorized` on protected routes | Missing/expired JWT | Re-login to obtain a fresh token; include `Authorization: Bearer <token>` header |
| PDF upload fails silently | Unsupported file type or size limit | Confirm file is a valid PDF and under the configured max size |
| Chatbot returns no context | ChromaDB collection empty or embedding mismatch | Confirm the document finished processing before querying |
| `GEMINI_API_KEY` errors | Missing/invalid API key | Verify key in `.env` and Gemini API quota |

---

## 7. User Guide

### 7.1 Login

Navigate to the application URL and log in with your registered username/email and password.

`[Screenshot: Login Page]`

### 7.2 Dashboard

After logging in, you land on the Dashboard, showing an overview of your projects, recent documents, and recent chat activity.

`[Screenshot: Dashboard Overview]`

### 7.3 Projects

- View all enterprise projects you have access to.
- Create a new project with a name and description.
- Click into a project to see its developers, documents, and related activity.

`[Screenshot: Projects List]`
`[Screenshot: Create Project Form]`

### 7.4 Developers

- View developers assigned to a project.
- Add a new developer profile (name, email, project association).
- Edit or remove developer records.

`[Screenshot: Developers List]`

### 7.5 Upload Documents

1. Go to a project's **Documents** tab.
2. Click **Upload Document** and select a PDF file.
3. The system extracts text, generates embeddings, and indexes the document — this may take a few seconds depending on document size.

`[Screenshot: Upload Document Dialog]`

### 7.6 Manage Documents

- View a list of all uploaded documents with status (processed/processing).
- Delete documents you no longer need — this also removes their embeddings from ChromaDB.

`[Screenshot: Document Management Table]`

### 7.7 Ask AI Questions

1. Open the **Chatbot** panel.
2. Choose a mode:
   - **Document Q&A**: Ask questions answered using your uploaded PDFs (RAG).
   - **Database Q&A**: Ask questions about system data (e.g., "How many projects are active?").
3. Type your question and submit.

`[Screenshot: Chat Interface - Document Mode]`
`[Screenshot: Chat Interface - Database Mode]`

### 7.8 View Chat History

Open the **Chat History** section to review previous questions and answers, including which mode was used.

`[Screenshot: Chat History List]`

### 7.9 Logout

Click your profile icon and select **Logout** to end your session and invalidate the current token on the client.

`[Screenshot: Logout Menu]`

---

## 8. Developer Guide

### 8.1 Folder Structure (Typical)

```
backend/
├── main.py                  # FastAPI app entrypoint
├── core/
│   ├── config.py             # Environment/config loading
│   └── security.py           # JWT creation/validation, password hashing
├── models/                   # SQLAlchemy ORM models
│   ├── user.py
│   ├── project.py
│   ├── developer.py
│   ├── document.py
│   └── ...
├── schemas/                  # Pydantic request/response schemas
│   ├── user.py
│   ├── project.py
│   └── ...
├── routers/                  # FastAPI route definitions
│   ├── auth.py
│   ├── projects.py
│   ├── developers.py
│   ├── documents.py
│   ├── chat.py
│   ├── database.py
│   └── health.py
├── services/
│   ├── document_service.py   # Upload handling
│   ├── extraction_service.py # PDF text extraction
│   ├── chunking_service.py   # Text splitting
│   ├── embedding_service.py  # Sentence Transformers
│   ├── retriever_service.py  # ChromaDB semantic search
│   ├── gemini_service.py     # Gemini API integration
│   ├── database_ai_service.py# SQL-based Q&A
│   └── chat_service.py       # Chat history persistence
├── db/
│   ├── database.py           # SQLAlchemy engine/session
│   └── base.py
└── requirements.txt
```

### 8.2 Models

SQLAlchemy models define the relational schema (see [Database Design](#3-database-design)). Each model typically maps to one table, using `Base = declarative_base()` and standard `Column`, `relationship()`, and `ForeignKey` declarations.

### 8.3 Schemas

Pydantic schemas separate API contracts from ORM models — typically split into `Create`, `Update`, and `Read`/`Out` variants per entity, enabling input validation and controlled response shaping.

### 8.4 Services

Each service encapsulates one responsibility (single-responsibility principle):
- `extraction_service.py` — reads PDF bytes, returns extracted text.
- `chunking_service.py` — splits text into chunks (e.g., via LangChain text splitters).
- `embedding_service.py` — wraps the Sentence Transformers model to embed text.
- `retriever_service.py` — queries ChromaDB for top-K similar chunks.
- `gemini_service.py` — builds prompts and calls the Google Gemini API.
- `database_ai_service.py` — interprets natural language questions against the PostgreSQL schema.
- `chat_service.py` — persists and retrieves chat history.

### 8.5 Routers

Routers group endpoints by domain and are included into the main FastAPI app via `app.include_router(...)`, each typically prefixed (e.g., `/projects`, `/documents`, `/chat`).

### 8.6 Authentication

JWT authentication is implemented via a security dependency (e.g., `get_current_user`) that:
1. Extracts the Bearer token from the `Authorization` header.
2. Decodes and validates the JWT signature/expiry.
3. Loads the corresponding user from PostgreSQL.
4. Raises `401 Unauthorized` if validation fails.

This dependency is injected into any route requiring authentication.

### 8.7 Database Layer

SQLAlchemy's `Session` is provided per-request via a FastAPI dependency (`get_db`), ensuring proper connection lifecycle and rollback on errors.

### 8.8 Vector Database (ChromaDB)

ChromaDB stores chunk embeddings in a persistent collection, keyed by document/chunk IDs, with associated metadata for filtering and traceability.

### 8.9 Embedding Service

Wraps a Sentence Transformers model (loaded once at startup) to convert text into fixed-size dense vectors used both for indexing chunks and encoding queries.

### 8.10 Retriever Service

Given a query embedding, performs a similarity search against ChromaDB and returns the top-K chunks with their metadata and similarity scores.

### 8.11 Gemini Service

Formats a prompt combining the user's question and retrieved context, sends it to the Google Gemini API, and parses the response text.

### 8.12 Chat Flow

`Router (chat.py) → mode dispatch → (Retriever + Gemini) OR (Database AI Service) → Chat Service (persist) → Response`

### 8.13 Coding Standards

- Follow PEP 8 for Python code style.
- Keep routers thin — business logic belongs in services.
- Use Pydantic schemas for all request/response validation; never expose ORM models directly.
- Handle exceptions with FastAPI's `HTTPException` and consistent error response shapes.
- Keep environment-specific values in `.env`, never hard-coded.

### 8.14 Extending the Project

- **New entity**: Add a SQLAlchemy model → Pydantic schemas → service (if needed) → router → register router in `main.py`.
- **New chatbot mode**: Add a new service implementing the retrieval/generation logic, then extend the `/chat` dispatch logic to route to it based on `mode`.
- **New embedding model**: Swap the Sentence Transformers model in `embedding_service.py`; re-index existing documents if the vector dimensionality changes.

---

## 9. Deployment Guide

> Only approaches suitable for this project's current stack (FastAPI + PostgreSQL + ChromaDB) are covered. Docker is included as a planned/future option, not an assumed current capability.

### 9.1 Production Environment

Run the application on a Linux server (or VM) with Python 3.10+, PostgreSQL, and sufficient disk space for the ChromaDB persistence directory and uploaded PDFs.

### 9.2 PostgreSQL

- Use a managed or dedicated PostgreSQL instance separate from the application server where possible.
- Enable regular backups (see [Backup Strategy](#96-backup-strategy)).
- Restrict network access to the database (firewall/security group rules).

### 9.3 Reverse Proxy & HTTPS

- Place **Nginx** (or similar) in front of the FastAPI app to handle TLS termination, static file serving, and request forwarding.
- Obtain certificates via **Let's Encrypt/Certbot** and enforce HTTPS by redirecting all HTTP traffic.

Example Nginx snippet:
```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 9.4 Gunicorn/Uvicorn

Run the FastAPI app with Uvicorn workers managed by Gunicorn for production-grade process management:

```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

Use a process manager (e.g., `systemd`) to keep the service running and restart it on failure.

### 9.5 Docker (Future Deployment)

Docker is not currently part of the project but is a natural next step:
- Containerize the FastAPI backend and frontend separately.
- Use a `docker-compose.yml` to orchestrate the backend, PostgreSQL, and a persistent volume for ChromaDB data.
- This is tracked as a future enhancement (see [Future Enhancements](#10-future-enhancements)).

### 9.6 Environment Variables

Never commit `.env` files. In production, inject secrets via your hosting provider's secret manager or environment variable configuration (e.g., systemd `EnvironmentFile`, cloud provider secrets).

### 9.7 Security Best Practices

- Rotate `JWT_SECRET_KEY` and `GEMINI_API_KEY` periodically.
- Enforce strong password policies and hash passwords (e.g., bcrypt) — never store plaintext.
- Restrict CORS origins to known frontend domains.
- Validate and sanitize all file uploads (type, size).
- Apply least-privilege database credentials for the application user.

### 9.8 Logging

- Configure structured application logging (e.g., Python `logging` module) with rotating file handlers or a centralized log aggregator.
- Log authentication failures, upload errors, and Gemini API errors for observability without logging sensitive content (e.g., full document text or secrets).

### 9.9 Backup Strategy

- Schedule regular automated PostgreSQL backups (e.g., `pg_dump` on a cron schedule) with off-site/retained storage.
- Periodically back up the ChromaDB persistence directory and the uploaded PDF file store, since these hold data not reconstructable from PostgreSQL alone.

---

## 10. Future Enhancements

1. **Multiple LLM Support** — Abstract the generation layer so the platform can plug in additional LLM providers alongside Gemini, giving flexibility in cost/performance/compliance trade-offs.

2. **Code Repository Indexing** — Extend the ingestion pipeline to parse and embed source code files (not just PDFs), enabling the chatbot to answer questions about the codebase itself.

3. **GitHub Integration** — Connect directly to GitHub to sync repositories, pull requests, and commit history into the platform's `repositories`/`source_files` tables automatically.

4. **Role-Based Access Control (RBAC)** — Build on the existing `roles`/`user_roles` tables to enforce fine-grained permissions (e.g., who can upload, delete, or view specific projects/documents).

5. **OCR Support** — Add Optical Character Recognition for scanned PDFs that contain images of text rather than extractable text.

6. **Image Document Processing** — Extend document ingestion to support diagrams/screenshots, extracting descriptive text or captions for indexing.

7. **Hybrid Search** — Combine semantic (vector) search with keyword-based search for more robust retrieval, especially for exact terms like error codes or identifiers.

8. **Document Versioning** — Track multiple versions of the same document over time, with the ability to query against a specific version or the latest.

9. **Docker Deployment** — Containerize the full stack (backend, frontend, PostgreSQL, ChromaDB) for consistent, portable deployment.

10. **CI/CD** — Automate testing, linting, and deployment pipelines (e.g., GitHub Actions) to ship changes safely and consistently.

11. **Cloud Deployment** — Formalize deployment to a cloud provider (AWS/Azure/GCP) with managed PostgreSQL and object storage for uploaded documents.

12. **Audit Logs** — Track who performed which actions (uploads, deletions, project changes) for compliance and traceability.

13. **Analytics Dashboard** — Surface usage metrics (most-asked questions, most-used documents, chatbot mode split) to help teams understand how the platform is used.

---

*Generated for the Enterprise AI Developer Assistant project. Review and adjust sections marked as assumptions once verified against your actual source code.*
