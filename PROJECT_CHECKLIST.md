# ResolveNow – Project Checklist vs Description

This document compares your project description with the current codebase.

---

## ✅ What Matches the Description

### Backend (Server)

| Item | Status | Notes |
|------|--------|--------|
| **Tech stack** | ✅ | Express.js, MongoDB (Mongoose), body-parser, CORS |
| **User schema** | ✅ | name, email, password, phone, userType (customer/agent/admin) |
| **Complaint schema** | ✅ | userId, name, address, city, state, pincode, description, status, agentId |
| **Message/Chat schema** | ✅ | complaintId, senderId, senderName, message |
| **User registration** | ✅ | `POST /api/auth/register` with bcrypt hashing |
| **User login** | ✅ | `POST /api/auth/login` returns JWT |
| **Complaint submission** | ✅ | `POST /api/complaints/submit` |
| **Get all complaints** | ✅ | `GET /api/complaints/all` (for admin) |
| **Get user complaints** | ✅ | `GET /api/complaints/user/:userId` |
| **Update complaint status** | ✅ | `PUT /api/complaints/update/:id` (status, agentId) |
| **Chat: send message** | ✅ | `POST /api/chat/send` |
| **Chat: get messages** | ✅ | `GET /api/chat/:complaintId` |
| **Dependencies** | ✅ | express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv, socket.io (installed) |

### Schema vs Description

- **Assigned Complaint**: The description mentioned a separate “Assigned Complaint” schema (agentId, complaintId, status, agentName). The code uses `agentId` and `status` on the **Complaint** model instead. This is a valid simplification and avoids an extra collection.
- **Complaint “comment”**: The doc said “comment”; the code uses **description**. Same intent.

---

## ⚠️ Gaps and Issues

### 1. **No frontend in this workspace**
- The description and images refer to a **React** client (Material UI, Bootstrap, Axios).
- This repo currently has only the **server** folder. There is no `client` or `frontend` folder.
- **Action**: Add a React app (e.g. `create-react-app` or Vite) in a `client` folder, or use the frontend from your [Google Drive](https://drive.google.com/drive/folders/1uGwb-keRJCab88xNFCD4EoXzZsDChZe3) and place it here.

### 2. **No authentication middleware**
- All API routes are **unprotected**. Anyone can:
  - Submit complaints with any `userId`
  - Get all complaints
  - Update any complaint’s status
  - Send messages as any user
- **Action**: Add JWT verification middleware and use it on `/api/complaints` and `/api/chat`. Restrict “get all” and “update status” to admin/agent.

### 3. **JWT secret hardcoded**
- `authController.js` uses `"secret_key"` for signing tokens.
- **Action**: Use `process.env.JWT_SECRET` and add `JWT_SECRET` to `.env`.

### 4. **No route for agent’s assigned complaints**
- Agent dashboard needs “complaints assigned to me”.
- **Action**: Add e.g. `GET /api/complaints/agent/:agentId` that returns complaints where `agentId` matches.

### 5. **Socket.io not used**
- `socket.io` is in `package.json` but not used in `server/index.js`. The description mentioned real-time updates.
- **Action**: Either integrate Socket.io for live chat/notifications or remove it from dependencies.

### 6. **Email/SMS notifications**
- Description: “Receive notifications via email or SMS when there are any changes or resolutions.”
- **Status**: Not implemented.
- **Action**: Add a notification layer (e.g. Nodemailer for email, Twilio for SMS) and call it when complaint status changes or messages are sent.

### 7. **Email verification**
- Scenario: “John receives a verification email and confirms his account.”
- **Status**: Not implemented (registration only).
- **Action**: Optional: add email verification (e.g. send link, store token, verify endpoint).

### 8. **Error handling**
- Description mentioned “error handling middleware” and appropriate HTTP status codes.
- **Status**: Controllers use try/catch and send 500; no central error middleware.
- **Action**: Add an error-handling middleware and use it in `index.js`.

### 9. **File attachments**
- Scenario: “Attaches relevant documents or images showcasing the defect.”
- **Status**: Complaint model has no attachment field; no upload endpoint.
- **Action**: Add optional attachment support (e.g. file upload with Multer, store path or URL).

---

## 📁 Current Project Structure

```
ResolveNow/
├── server/
│   ├── .env              # PORT, MONGO_URI
│   ├── index.js          # Express app, routes, MongoDB connection
│   ├── package.json
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   └── complaintController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Complaint.js
│   │   └── Message.js
│   └── routes/
│       ├── authRoutes.js
│       ├── complaintRoutes.js
│       └── chatRoutes.js
└── (no client/ frontend folder)
```

---

## 🔧 Technical Architecture (Description vs Code)

| Description | Code |
|-------------|------|
| Frontend: React, Bootstrap, Material UI, Axios | ❌ No frontend in repo |
| Backend: Express.js | ✅ |
| Database: MongoDB | ✅ Mongoose |
| RESTful APIs | ✅ |
| Socket.io (real-time) | In package.json only |
| WebRTC API, video conference | Description mistakenly mentioned “video conference app”; not part of ResolveNow |

---

## Summary

- **Backend core**: Registration, login, complaints (create, list, update), and chat (send, get) are implemented and align with the description, with minor schema naming differences.
- **Critical missing**: Frontend, route protection (auth + role checks), JWT from env, and an agent-specific complaints endpoint.
- **Nice to have**: Notifications (email/SMS), email verification, Socket.io for real-time, file attachments, and central error middleware.

---

## ✅ Updates applied (backend)

The following was added to align with the description and secure the API:

1. **Auth middleware** (`server/middleware/auth.js`): Verifies JWT and attaches `req.user` (id, userType). Helpers: `requireAdmin`, `requireAgentOrAdmin`.
2. **Protected routes**:
   - Complaints: submit (auth), all (auth + admin), user/:userId (auth + own or admin), agent/:agentId (auth + agent or admin), update (auth + agent or admin).
   - Chat: send and get messages require auth.
3. **JWT secret** from environment: `JWT_SECRET` in `.env` (see `.env.example`).
4. **Agent complaints**: `GET /api/complaints/agent/:agentId` for the agent dashboard. Agents can only fetch their own; admin can fetch any agent’s.
5. **Security**: Complaint submit uses `req.user.id` (no client-supplied userId). Chat send uses `req.user.id` and DB for sender name. getUserComplaints only returns data if the requester is the user or admin.

**Frontend:** For any protected route, send the JWT in the request header:
- `Authorization: Bearer <token>` or `x-auth-token: <token>`.
