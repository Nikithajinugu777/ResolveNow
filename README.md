# ResolveNow – Online Complaint Management

Platform for registering, tracking, and resolving complaints with role-based dashboards (Customer, Agent, Admin).

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Frontend:** React, Vite, Material UI, Bootstrap, Axios
- **Database:** MongoDB Atlas (configured in `server/.env`)

## Setup

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env` (or use existing) with:

```
PORT=5000
MONGO_URI=mongodb+srv://resolveadmin:<password>@cluster0.j8xgiwy.mongodb.net/resolvenow?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run start
```

Or with node:

```bash
node index.js
```

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at **http://localhost:3000** and proxies `/api` to the backend (port 5000).

### 3. Run both

- Terminal 1: `cd server && node index.js`
- Terminal 2: `cd client && npm run dev`

Then open **http://localhost:3000**.

## Roles

- **Customer:** Sign up → Submit complaints → My Complaints → Chat with assigned agent
- **Agent:** Login → View assigned complaints → Update status → Chat with customers
- **Admin:** Login → View all complaints → Assign to agents → Chat

## API (with auth)

- `POST /api/auth/register` – Register
- `POST /api/auth/login` – Login (returns JWT)
- `GET /api/auth/agents` – List agents (Admin only)
- `POST /api/complaints/submit` – Submit complaint (Customer)
- `GET /api/complaints/all` – All complaints (Admin)
- `GET /api/complaints/user/:userId` – User's complaints
- `GET /api/complaints/agent/:agentId` – Agent's assigned complaints
- `PUT /api/complaints/update/:id` – Update status/assign (Agent/Admin)
- `POST /api/chat/send` – Send message
- `GET /api/chat/:complaintId` – Get messages

Send JWT in header: `Authorization: Bearer <token>`.
