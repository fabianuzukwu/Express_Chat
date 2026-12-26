const messageList = document.getElementById('messages');
const form = document.getElementById('chat-form');
const nameInput = document.getElementById('name');
const textInput = document.getElementById('text');
const errorText = document.getElementById('error');

async function loadMessages() {
  const response = await fetch('/api/messages');
  const messages = await response.json();

  messageList.textContent = '';

  for (const msg of messages.data) {
    const item = document.createElement('li');
    const time = new Date(msg.time).toLocaleTimeString();
    item.textContent = `[${time}] ${msg.name}: ${msg.text}`;
    messageList.appendChild(item);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const response = await fetch('/api/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: nameInput.value, text: textInput.value }),
  });

  if (!response.ok) {
    errorText.textContent = 'Please enter a name and a message.';
    return;
  }

  errorText.textContent = '';
  textInput.value = '';
  loadMessages();
});

loadMessages();
setInterval(loadMessages, 3000)