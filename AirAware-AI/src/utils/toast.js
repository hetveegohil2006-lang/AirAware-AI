// Toast Notification Utility
export function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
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
  toast.innerHTML = `
    <span class="material-symbols-outlined ${colors[type] || 'text-primary'}">${icons[type] || 'info'}</span>
    <span class="text-sm font-medium text-white">${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
