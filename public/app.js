const API_URL = '/api/v1/whisper'

// Charge et affiche tous les whispers
async function loadWhispers() {
  const response = await fetch(API_URL)
  const whispers = await response.json()
  const container = document.getElementById('whispers')
  container.innerHTML = ''

  whispers.forEach(whisper => {
    const block = document.createElement('div')
    block.className = 'block'
    block.innerHTML = `
      <p>${whisper.message}</p>
      <div class="actions">
        <button onclick="editWhisper(${whisper.id}, '${whisper.message}')">✏️</button>
        <button onclick="removeWhisper(${whisper.id})">❌</button>
      </div>
    `
    container.appendChild(block)
  })
}

// Créer un whisper
async function spreadWhisper() {
  const message = prompt("What's your whisper?")
  if (!message) return
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  })
  loadWhispers()
}

// Modifier un whisper
async function editWhisper(id, currentMessage) {
  const message = prompt('Edit the Whisper', currentMessage)
  if (!message) return
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  })
  loadWhispers()
}

// Supprimer un whisper
async function removeWhisper(id) {
  const ok = confirm('Are you sure you want to delete this whisper?')
  if (!ok) return
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })
  loadWhispers()
}

// Charge les whispers au démarrage
loadWhispers()