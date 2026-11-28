// Accessible & XSS-Safe Toast Notification Utility
export function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const icons = {
    info: 'info',
    success: 'check_circle',
    warning: 'warning',
    error: 'error',
    alert: 'notifications_active'
  };

  const colors = {
    info: 'text-primary',
    success: 'text-emerald-400',
    warning: 'text-amber-400',
    error: 'text-rose-400',
    alert: 'text-secondary'
  };

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');

  const iconEl = document.createElement('span');
  iconEl.className = `material-symbols-outlined ${colors[type] || 'text-primary'}`;
  iconEl.textContent = icons[type] || 'info';

  const textEl = document.createElement('span');
  textEl.className = 'text-sm font-medium text-on-surface';
  textEl.textContent = String(message || '');

  toast.appendChild(iconEl);
  toast.appendChild(textEl);
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
