# Step-by-Step Documentation for Setup

> **Note:** This project is a **Node.js + Express + Socket.IO** application
> written in **JavaScript**. It currently does **not** use a database — messages
> are kept in memory and are lost when the server restarts. This document covers
> full setup, running, testing, and an optional database persistence upgrade.

---

## Step 1: Prerequisites

1. Install **Node.js** (includes `npm`): https://nodejs.org/
2. Verify installation:
```bash
node -v
npm -v
```
3. No PHP, Python, or MySQL is required for the base app.

---

## Step 2: Cloning the Project

```bash
git clone https://github.com/AradhanaKancharla/whatsapp-clone.git
cd whatsapp-clone
```

Project structure:
```
whatsapp-clone/
├── index.html        # Chat UI
├── style.css         # WhatsApp-like styling
├── script.js         # Socket.IO client logic
├── server.js         # Express + Socket.IO server
├── package.json      # Dependencies
└── .gitignore
```

---

## Step 3: Installing Dependencies

```bash
npm install
```

This installs **Express** and **Socket.IO** (and any other packages listed in
`package.json`).

---

## Step 4: Running the Server

```bash
node server.js
```
(or `npm start` if a start script is defined in `package.json`).

The terminal will print the port — usually:
```
Server running on http://localhost:3000
```

Open that URL in your browser.

---

## Step 5: Testing Real-Time Messaging

1. Open the app in **two browser windows/tabs** (or two different browsers).
2. Enter a name/handle in each if prompted.
3. Send a message from one window — it should appear in the other **instantly**.
4. Check the server terminal for connection/message logs.
5. Refresh a tab — the socket reconnects; note that **previous messages are lost**
   because there is no database yet.

---

## Step 6: Optional — Adding Database Persistence (MongoDB)

To keep messages after a server restart, add **MongoDB** (JavaScript-friendly):

### 6.1 Install the driver

```bash
npm install mongodb
```

### 6.2 Start MongoDB locally

Install MongoDB Community Server from https://www.mongodb.com/try/download/community
and start it (default: `mongodb://localhost:27017`).

### 6.3 Update `server.js`

```js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { MongoClient } = require("mongodb");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const MONGO_URL = "mongodb://localhost:27017";
const client = new MongoClient(MONGO_URL);

async function start() {
  await client.connect();
  const messages = client.db("whatsapp_clone").collection("messages");

  app.use(express.static(__dirname));

  io.on("connection", async (socket) => {
    // Send previous messages to the newly connected client
    const history = await messages.find().sort({ createdAt: 1 }).toArray();
    socket.emit("history", history);

    // Save and broadcast new messages
    socket.on("chat message", async (msg) => {
      const doc = { ...msg, createdAt: new Date() };
      await messages.insertOne(doc);
      io.emit("chat message", doc);
    });
  });

  server.listen(3000, () => console.log("Server running on http://localhost:3000"));
}

start().catch(console.error);
```

### 6.4 Update `script.js` (client)

```js
const socket = io();

// Render previous messages
socket.on("history", (messages) => {
  messages.forEach(renderMessage);
});

// Render new messages
socket.on("chat message", (msg) => {
  renderMessage(msg);
});

function renderMessage(msg) {
  // your existing DOM append logic here
}
```

### 6.5 Restart the server

```bash
node server.js
```

Messages should now persist across server restarts.

> **Alternative databases:** use `better-sqlite3` (SQLite) or `mysql2` (MySQL)
> if you prefer a relational store. The pattern is the same: connect on startup,
> insert on message, fetch history on connection.

---

## Step 7: Security Checklist Before Deployment

- Sanitize/escape user messages before rendering in the DOM (prevent XSS).
- Add authentication if needed (usernames/passwords or OAuth).
- Add rate limiting to prevent spam.
- Do not expose MongoDB/MySQL credentials in client-side code.

---

## Step 8: Deployment

Deploy the Node.js server to a host that supports long-running processes:

- **Render** / **Railway** / **Fly.io** / **Heroku**
- Set the `PORT` environment variable if the host requires it.
- If using MongoDB, use a cloud cluster (e.g., MongoDB Atlas) and set the
  connection string as an environment variable.

---

## Step 9: Next Steps

1. Test chat between two browser windows.
2. Add MongoDB persistence (Step 6) if message history is required.
3. Add authentication and input sanitization.
4. Deploy and verify real-time messaging works over the internet.
