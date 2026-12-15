
---

# 2. `whatsapp-clone`

## `00_documentation.md`

```markdown
# Project Overview

This project is a **WhatsApp clone** built with **Node.js, Express, and
Socket.IO** on the backend, and **HTML/CSS/vanilla JavaScript** on the frontend.
It enables real-time messaging between connected clients. Below are concise,
sectioned explanations for each part of the project.

---

## 1. User Section

This section explains how users interact with the chat app.

### 1.1. How does a user join the chat?

- **Answer:** Opening `index.html` connects the browser to the Socket.IO server
  (`server.js`). The user is identified by a name/handle entered in the UI (see
  `script.js`).

### 1.2. How do users send and receive messages?

- **Sending:** The frontend emits a `chat message` event via Socket.IO.
- **Receiving:** The server broadcasts the message to connected clients, and
  `script.js` appends it to the chat window in real time.

### 1.3. How is the UI structured?

- `index.html` — chat layout (sidebar / chat window / input box).
- `style.css` — WhatsApp-like styling.
- `script.js` — Socket.IO client logic and DOM updates.

---

## 2. Server Section

### 2.1. What does `server.js` do?

- Starts an Express server and attaches Socket.IO.
- Serves the static frontend files.
- Listens for connection, message, and disconnect events.
- Relays messages to all connected clients in real time.

### 2.2. Is there a database?

- **No.** Messages exist only in memory for the duration of the server process.
  Restarting the server clears the chat history.

---

## 3. Security & Limitations

- No authentication or user accounts are implemented.
- Messages are broadcast in plain text; do not use for sensitive data.
- To persist messages, add a database (e.g., MongoDB or SQLite) and store
  messages on the server before broadcasting.
