const socket = io('http://localhost:3000');

const messagesDiv = document.getElementById('messages');
const contentInput = document.getElementById('content');
const sendButton = document.getElementById('send');
const statusDiv = document.getElementById('status');

// Connexion établie
socket.on('connect', () => {
  console.log('Connected to WebSocket');
  statusDiv.textContent = '🟢 Connecté';
  statusDiv.style.color = '#4ade80';
});

// Déconnexion
socket.on('disconnect', () => {
  console.log('Disconnected from WebSocket');
  statusDiv.textContent = '🔴 Déconnecté';
  statusDiv.style.color = '#f87171';
});

// Recevoir un message
socket.on('receive_message', (msg) => {
  console.log('Message received:', msg);
  addMessageToUI(msg);
});

// Fonction pour ajouter un message à l'interface
function addMessageToUI(msg) {
  // Supprimer le message "empty state" s'il existe
  const emptyState = messagesDiv.querySelector('.empty-state');
  if (emptyState) {
    emptyState.remove();
  }

  const div = document.createElement('div');
  div.className = 'message';
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = msg.content;
  
  const dateDiv = document.createElement('div');
  dateDiv.className = 'message-date';
  const date = new Date(msg.date);
  dateDiv.textContent = date.toLocaleString('fr-FR');
  
  div.appendChild(contentDiv);
  div.appendChild(dateDiv);
  messagesDiv.appendChild(div);
  
  // Scroll automatique vers le bas
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Envoyer un message
function sendMessage() {
  const content = contentInput.value.trim();
  
  if (content) {
    socket.emit('send_message', { content });
    contentInput.value = '';
    contentInput.focus();
  }
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

contentInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// Charger les anciens messages au démarrage
socket.emit('get_all_messages');
socket.on('get_all_messages', (messages) => {
  if (messages && messages.length > 0) {
    const emptyState = messagesDiv.querySelector('.empty-state');
    if (emptyState) {
      emptyState.remove();
    }
    messages.forEach(addMessageToUI);
  }
});