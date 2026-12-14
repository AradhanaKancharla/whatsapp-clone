/* ============================================================
   WHATSAPP CLONE — Socket.IO client
   ============================================================ */
const socket = io();

const login = document.getElementById('login');
const chat = document.getElementById('chat');
const joinBtn = document.getElementById('joinBtn');
const usernameInput = document.getElementById('usernameInput');
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

let username = localStorage.getItem('username') || '';

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function enterChat() {
  login.classList.add('hidden');
  chat.classList.remove('hidden');
  socket.emit('join', username);
}

if (username) {
  usernameInput.value = username;
  enterChat();
}

joinBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (!name) return;
  username = name;
  localStorage.setItem('username', username);
  enterChat();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const msg = { user: username, text, time: new Date().toLocaleTimeString() };
  socket.emit('message', msg);
  input.value = '';
});

socket.on('message', (msg) => addMessage(msg));
socket.on('system', (text) => addSystemMessage(text));

function addMessage(data) {
  const li = document.createElement('li');
  const div = document.createElement('div');
  const isMe = data.user === username;
  div.className = `message ${isMe ? 'me' : ''}`;
  div.innerHTML = `
    <strong>${escapeHtml(data.user)}</strong><br>
    ${escapeHtml(data.text)}<br>
    <small>${data.time}</small>
  `;
  li.appendChild(div);
  messages.appendChild(li);
  scrollBottom();
}

function addSystemMessage(text) {
  const li = document.createElement('li');
  li.className = 'system';
  li.textContent = text;
  messages.appendChild(li);
  scrollBottom();
}

function scrollBottom() {
  messages.scrollTop = messages.scrollHeight;
}