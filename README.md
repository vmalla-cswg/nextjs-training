Your README file is ready. This document is structured to serve as both a technical guide and a reference for the architectural decisions discussed, such as the use of API routes and the importance of JWT security.

````markdown
# Next.js + Cloud SQL (PostgreSQL) Inventory System

This project is a full-stack Next.js application designed with a **RESTful API architecture**. It demonstrates secure user authentication using **JWT** and **Bcrypt**, integrated with a **Google Cloud SQL PostgreSQL** database.

---

## 🚀 Getting Started

### 1. Prerequisites
* **Node.js:** v18.17 or later.
* **Google Cloud CLI:** Authenticated to your GCP account.
* **Cloud SQL Auth Proxy:** Downloaded and available in your system path.
* **PostgreSQL Instance:** A running instance on Google Cloud SQL.

### 2. Environment Variables (`.env.local`)
Create a `.env.local` file in the root directory. This file ensures a **clear separation of concerns** by keeping backend secrets away from the frontend UI.

```bash
# Database Connection (via local Proxy)
PGUSER=your_db_username
PGHOST=127.0.0.1
PGDATABASE=your_database_name
PGPASSWORD=your_db_password
PGPORT=5432

# Security
# Generate a secret: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_random_long_string_here
````

-----

## 🗄️ Database Schema

Connect to your database via the Cloud SQL Auth Proxy and execute the following SQL scripts to set up the required tables:

```sql
-- Create Users Table for Authentication
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Items Table for CRUD Operations
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Add Initial Data
INSERT INTO items (name, description) 
VALUES ('Sample Item', 'This is a test description');
```

-----

## 🛠️ Installation & Execution

### Step 1: Start the Cloud SQL Auth Proxy

The proxy acts as a secure tunnel. Without it, your local app cannot reach the private Cloud SQL instance.

```bash
./cloud-sql-proxy project-id:region:instance-name
```

*Wait for the message: "Listening on 127.0.0.1:5432"*

### Step 2: Install Project Dependencies

```bash
npm install
```

### Step 3: Run the Development Server

```bash
npm run dev
```

Access the application at [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000).

-----

## 🏗️ Architectural Overview

### 1\. API Routes vs. Server Actions

We utilize the `/api` directory for **dedicated RESTful endpoints**. This architectural choice ensures:

  * **Universal Consumption:** The backend is accessible by mobile apps or tools like Postman.
  * **Decoupling:** Changes to backend logic (e.g., SQL queries) do not require UI changes as long as the JSON "Contract" remains the same.

### 2\. Authentication & Security

  * **Bcrypt Hashing:** Passwords are never stored in plain text. They are hashed on the server before database insertion.
  * **Stateless JWT:** We use JSON Web Tokens for authentication. The server verifies the **digital signature** using the `JWT_SECRET`, eliminating the need for a database lookup on every request.
  * **HTTP-Only Cookies:** Tokens are stored in cookies with the `httpOnly` flag, making them inaccessible to client-side scripts and mitigating XSS risks.

### 3\. Application Bouncer (Middleware)

A centralized `middleware.ts` file intercepts requests to protected routes (like `/welcome`). It validates the JWT and redirects unauthorized users to `/login`, avoiding the need to repeat security checks in every component.

### 4\. React Hooks

  * **`useState`:** Manages local "memory" for loading states, errors, and form inputs.
  * **`useEffect`:** Handles side effects, such as fetching initial data from the API when a component mounts.
  * **`useRouter`:** Provides programmatic navigation for a seamless user experience.

<!-- end list -->

```
```
