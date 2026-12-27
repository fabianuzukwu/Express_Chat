let nickname = '';
while (!nickname) {
  nickname = (prompt('Choose a nickname') || '').trim();
}

const socket = io();
const messageList = document.getElementById('messages');
const form = document.getElementById('chat-form');
const textInput = document.getElementById('text');

function addItem(content, className) {
  const item = document.createElement('li');
  item.textContent = content;
  item.classList.add(className);
  messageList.appendChild(item);
  messageList.scrollTop = messageList.scrollHeight;
}

function addMessage(msg) {
  const time = new Date(msg.time).toLocaleTimeString();
  let side;
  if (msg.name === nickname) {
    side = 'mine';
  } else {
    side = 'other';
  }
  addItem(`[${time}] ${msg.name}: ${msg.text}`, side);
}

socket.on('connect', () => {
  socket.emit('join', nickname);
});

socket.on('history', (messages) => {
  messageList.textContent = '';
  for (const msg of messages) {
    addMessage(msg);
  }
});

socket.on('chat message', addMessage);

socket.on('notice', (notice) => {
  addItem(notice, 'notice');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = textInput.value.trim();
  if (!text) return;

  socket.emit('chat message', text);
  textInput.value = '';
});