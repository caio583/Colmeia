function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast-notification ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function showConfirmModal(message, onConfirm, onCancel = null) {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <p style="margin-bottom: 16px;">${message}</p>
      <div class="modal-buttons">
        <button class="modal-cancel">Cancelar</button>
        <button class="modal-confirm">Confirmar</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector('.modal-confirm').onclick = () => { if (onConfirm) onConfirm(); modal.remove(); };
  modal.querySelector('.modal-cancel').onclick = () => { if (onCancel) onCancel(); modal.remove(); };
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

function formatMoney(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateUniqueId() {
  return Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function saveWithTimestamp(key, data) {
  localStorage.setItem(key, JSON.stringify({ data: data, timestamp: Date.now() }));
}

function loadWithTimestamp(key, maxAge = 86400000) {
  const saved = localStorage.getItem(key);
  if (!saved) return null;
  const parsed = JSON.parse(saved);
  if (Date.now() - parsed.timestamp > maxAge) {
    localStorage.removeItem(key);
    return null;
  }
  return parsed.data;
}

function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}