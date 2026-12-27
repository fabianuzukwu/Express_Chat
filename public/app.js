let nickname = '';
while (!nickname || nickname.length > 30) {
  nickname = (prompt('Choose a nickname (up to 30 characters)') || '').trim();
}

const socket = io();
const roomSelect = document.getElementById('room');
const roomForm = document.getElementById('room-form');
const newRoomInput = document.getElementById('new-room');
const messageList = document.getElementById('messages');
const chatForm = document.getElementById('chat-form');
const textInput = document.getElementById('text');
const errorText = document.getElementById('error');

function joinRoom() {
  messageList.textContent = '';
  errorText.textContent = '';
  socket.emit('join room', { name: nickname, room: roomSelect.value });
}

function addItem(content, className) {
  const item = document.createElement('li');
  item.textContent = content;
  item.classList.add(className);
  messageList.appendChild(item);
  messageList.scrollTop = messageList.scrollHeight;
}

function addMessage(msg) {
  const time = new Date(msg.time).toLocaleTimeString();
  let side = 'other';
  if (msg.name === nickname) {
    side = 'mine';
  }
  addItem(`[${time}] ${msg.name}: ${msg.text}`, side);
}

socket.on('connect', joinRoom);
roomSelect.addEventListener('change', joinRoom);

socket.on('history', (messages) => {
  messageList.textContent = '';
  for (const msg of messages) {
    addMessage(msg);
  }
});

socket.on('chat message', (msg) => {
  addMessage(msg);
});

socket.on('notice', (notice) => {
  addItem(notice, 'notice');
});

socket.on('error message', (message) => {
  errorText.textContent = message;
});

socket.on('rooms', (rooms) => {
  const current = roomSelect.value;
  roomSelect.textContent = '';

  for (const room of rooms) {
    const option = document.createElement('option');
    option.textContent = room;
    roomSelect.appendChild(option);
  }

  roomSelect.value = current;
});

socket.on('room created', (room) => {
  newRoomInput.value = '';
  roomSelect.value = room;
  joinRoom();
});

roomForm.addEventListener('submit', (event) => {
  event.preventDefault();
  errorText.textContent = '';
  socket.emit('create room', newRoomInput.value.trim());
});

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  errorText.textContent = '';

  socket.emit('chat message', textInput.value);

  if (textInput.value.length <= 500) {
    textInput.value = '';
  }
});