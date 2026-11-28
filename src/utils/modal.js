// Accessible Modal Dialog Utility with Escape Key & Focus Restoration
import { escapeHtml } from './sanitize.js';

export function showModal({ title, content, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm = null }) {
  let container = document.getElementById('modal-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'modal-container';
    container.setAttribute('role', 'dialog');
    container.setAttribute('aria-modal', 'true');
    document.body.appendChild(container);
  }

  const previousFocus = document.activeElement;

  container.innerHTML = `
    <div class="modal-box p-6 flex flex-col gap-4">
      <div class="flex items-center justify-between pb-3 border-b border-outline-variant/30">
        <h3 id="modal-title-heading" class="font-headline-sm text-lg font-bold text-on-surface flex items-center gap-2">
          <span class="material-symbols-outlined text-primary">satellite_alt</span>
          <span>${escapeHtml(title)}</span>
        </h3>
        <button id="modal-close-btn" aria-label="Close modal" class="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div class="modal-body text-sm text-on-surface-variant leading-relaxed">
        ${content}
      </div>
      <div class="flex items-center justify-end gap-3 pt-3 border-t border-outline-variant/30">
        <button id="modal-cancel-btn" class="px-4 py-2 rounded-xl text-sm font-medium text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors">
          ${escapeHtml(cancelText)}
        </button>
        <button id="modal-confirm-btn" class="px-5 py-2 rounded-xl text-sm font-semibold bg-primary-container text-white hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all">
          ${escapeHtml(confirmText)}
        </button>
      </div>
    </div>
  `;

  container.setAttribute('aria-labelledby', 'modal-title-heading');
  container.setAttribute('aria-hidden', 'false');
  container.classList.add('active');

  const onKeyDown = (e) => {
    if (e.key === 'Escape') close();
  };

  const close = () => {
    container.classList.remove('active');
    container.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', onKeyDown);
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  };

  document.addEventListener('keydown', onKeyDown);

  container.querySelector('#modal-close-btn').onclick = close;
  container.querySelector('#modal-cancel-btn').onclick = close;
  container.querySelector('#modal-confirm-btn').onclick = async () => {
    if (onConfirm) {
      const keepOpen = await onConfirm();
      if (keepOpen === false) return;
    }
    close();
  };

  container.onclick = (e) => {
    if (e.target === container) close();
  };

  setTimeout(() => {
    container.querySelector('#modal-close-btn')?.focus();
  }, 50);
}
