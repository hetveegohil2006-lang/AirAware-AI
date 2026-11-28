// AI Advisor / Atmospheric Copilot Page (Backed by SQLite History + Google Gemini)
import { AICopilotService } from '../services/aiCopilotService.js';
import { LocationService } from '../services/locationService.js';
import { AtmosphericService } from '../services/atmosphericService.js';
import { showToast } from '../utils/toast.js';
import { escapeHtml, renderSafeMarkdown } from '../utils/sanitize.js';

export function renderAIAdvisor() {
  const { city, country } = LocationService.getCurrentLocation();
  const station = AtmosphericService.activeStation;
  const prompts = AICopilotService.getSuggestedPrompts();

  return `
    <div class="relative w-full flex-1 flex flex-col bg-surface-container-lowest overflow-hidden">
      <!-- Top Advisor Bar -->
      <div class="px-4 md:px-8 py-3 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 flex flex-wrap items-center justify-between gap-3 z-20">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-primary-container flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <span class="material-symbols-outlined text-lg">psychology</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="font-headline-sm text-sm md:text-base font-bold text-on-surface">AirAware AI Copilot</h2>
              <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 font-semibold flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Powered by Gemini</span>
              </span>
            </div>
            <p class="text-[11px] text-outline flex items-center gap-1.5 mt-0.5">
              <span>${country.flag} ${escapeHtml(city.name)}, ${escapeHtml(country.name)}</span>
              <span>•</span>
              <span id="ai-context-status" class="text-on-surface-variant">${station.isLive ? `Live AQI ${station.aqi}` : 'General Regional Context'}</span>
            </p>
          </div>
        </div>

        <button id="clear-chat-btn" class="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/50 text-outline hover:text-on-surface hover:border-primary/40 text-xs transition-colors" title="Clear Chat History">
          <span class="material-symbols-outlined text-sm">delete_sweep</span>
          <span>Clear Chat</span>
        </button>
      </div>

      <!-- Scrollable Message Feed -->
      <div id="copilot-chat-feed" class="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-4">
        <div class="flex gap-3 justify-start my-1">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-primary-container flex items-center justify-center text-white shrink-0 shadow-md">
            <span class="material-symbols-outlined text-sm">psychology</span>
          </div>
          <div class="max-w-2xl bg-surface-container border border-outline-variant/40 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-md leading-relaxed">
            Hello! I am <strong>AirAware AI</strong>, your atmospheric intelligence assistant powered by Google Gemini. Ask me about air quality indicators, indoor ventilation, pollution sources, or outdoor planning in <strong>${escapeHtml(city.name)}, ${escapeHtml(country.name)}</strong>.
          </div>
        </div>
      </div>

      <!-- Suggested Prompt Chips -->
      <div class="px-4 md:px-8 py-2.5 bg-surface/80 border-t border-outline-variant/20 flex items-center gap-2 overflow-x-auto">
        <span class="text-[10px] uppercase font-bold text-outline shrink-0 flex items-center gap-1">
          <span class="material-symbols-outlined text-xs text-primary">lightbulb</span>
          <span>Suggested:</span>
        </span>
        ${prompts.map(p => `
          <button type="button" class="prompt-chip shrink-0 text-xs px-3 py-1 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface-variant hover:text-on-surface hover:border-primary/50 transition-colors">
            ${escapeHtml(p)}
          </button>
        `).join('')}
      </div>

      <!-- Message Input Form -->
      <div class="p-4 md:px-8 bg-surface-container border-t border-outline-variant/30">
        <div class="flex items-center gap-2 max-w-4xl mx-auto bg-surface-container-low border border-outline-variant/60 rounded-2xl p-2 shadow-lg focus-within:border-primary/70 transition-colors">
          <input type="text" id="copilot-input" aria-label="Ask AirAware AI Copilot"
            placeholder="Ask AirAware AI about air quality or protective steps in ${escapeHtml(city.name)}..."
            class="flex-1 bg-transparent px-3 text-sm text-on-surface placeholder-outline focus:outline-none disabled:opacity-50" />
          <button id="copilot-send-btn" aria-label="Send message" class="p-2.5 rounded-xl bg-primary-container text-white hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
            <span class="material-symbols-outlined text-lg" id="send-btn-icon">send</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

export async function initAIAdvisor() {
  const input = document.getElementById('copilot-input');
  const sendBtn = document.getElementById('copilot-send-btn');
  const sendBtnIcon = document.getElementById('send-btn-icon');
  const chatFeed = document.getElementById('copilot-chat-feed');
  const clearChatBtn = document.getElementById('clear-chat-btn');

  let isSubmitting = false;
  let activeAbortController = null;

  // Fetch saved history & live AQI context
  const [savedMessages, liveStation] = await Promise.all([
    AICopilotService.loadHistory(),
    AtmosphericService.fetchLiveConditions()
  ]);

  const statusEl = document.getElementById('ai-context-status');
  if (statusEl) {
    statusEl.textContent = liveStation.isLive ? `Live Open-Meteo AQI ${liveStation.aqi}` : 'General Regional Context';
  }

  if (savedMessages.length > 0) {
    savedMessages.forEach(msg => {
      appendChatMessage(msg.role === 'user' ? 'user' : 'assistant', msg.text);
    });
  }

  const handleSend = async (customText = null) => {
    if (isSubmitting) return;
    const text = customText || (input ? input.value.trim() : '');
    if (!text) return;

    if (input) input.value = '';
    isSubmitting = true;
    if (input) input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;
    if (sendBtnIcon) {
      sendBtnIcon.innerText = 'cyclone';
      sendBtnIcon.classList.add('animate-spin');
    }

    appendChatMessage('user', text);
    const typingElement = appendTypingIndicator();

    activeAbortController = new AbortController();

    try {
      const result = await AICopilotService.queryCopilot(text, { signal: activeAbortController.signal });
      if (typingElement) typingElement.remove();
      appendChatMessage('assistant', result.reply, result.isError, text, handleSend);
    } catch (err) {
      if (typingElement) typingElement.remove();
      appendChatMessage('assistant', 'Unable to connect to the Gemini service. Please verify your connection and try again.', true, text, handleSend);
    } finally {
      isSubmitting = false;
      activeAbortController = null;
      if (input) {
        input.disabled = false;
        input.focus();
      }
      if (sendBtn) sendBtn.disabled = false;
      if (sendBtnIcon) {
        sendBtnIcon.innerText = 'send';
        sendBtnIcon.classList.remove('animate-spin');
      }
    }
  };

  if (sendBtn) sendBtn.onclick = () => handleSend();

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });
  }

  document.querySelectorAll('.prompt-chip').forEach(chip => {
    chip.onclick = () => handleSend(chip.innerText.trim());
  });

  if (clearChatBtn) {
    clearChatBtn.onclick = async () => {
      await AICopilotService.clearHistory();
      const { city, country } = LocationService.getCurrentLocation();
      chatFeed.innerHTML = `
        <div class="flex gap-3 justify-start my-1">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-primary-container flex items-center justify-center text-white shrink-0 shadow-md">
            <span class="material-symbols-outlined text-sm">psychology</span>
          </div>
          <div class="max-w-2xl bg-surface-container border border-outline-variant/40 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-md leading-relaxed">
            Chat history cleared. How can AirAware AI assist you in <strong>${escapeHtml(city.name)}, ${escapeHtml(country.name)}</strong>?
          </div>
        </div>
      `;
      showToast('Conversation history cleared.', 'info');
    };
  }
}

function appendChatMessage(sender, text, isError = false, failedPromptText = null, onRetryCallback = null) {
  const chatFeed = document.getElementById('copilot-chat-feed');
  if (!chatFeed) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `flex gap-3 ${sender === 'user' ? 'justify-end' : 'justify-start'} my-1`;

  if (sender === 'user') {
    const bubble = document.createElement('div');
    bubble.className = 'max-w-xl bg-primary-container text-white p-3.5 rounded-2xl rounded-tr-sm text-sm shadow-md leading-relaxed';
    bubble.textContent = text;
    msgDiv.appendChild(bubble);
  } else {
    const errorBorderClass = isError
      ? 'border-error/40 bg-error-container/20 text-error'
      : 'border-outline-variant/40 bg-surface-container text-on-surface';

    const bubble = document.createElement('div');
    bubble.className = `max-w-2xl border ${errorBorderClass} p-4 rounded-2xl rounded-tl-sm text-sm shadow-md leading-relaxed`;
    bubble.innerHTML = renderSafeMarkdown(text);

    if (isError && failedPromptText && onRetryCallback) {
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary border border-primary/40 text-xs font-semibold cursor-pointer transition-all shadow-sm';
      retryBtn.innerHTML = `
        <span class="material-symbols-outlined text-sm">refresh</span>
        <span>Retry</span>
      `;
      retryBtn.onclick = () => {
        msgDiv.remove();
        onRetryCallback(failedPromptText);
      };
      bubble.appendChild(retryBtn);
    }

    const iconDiv = document.createElement('div');
    iconDiv.className = 'w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-primary-container flex items-center justify-center text-white shrink-0 shadow-md';
    iconDiv.innerHTML = `<span class="material-symbols-outlined text-sm">${isError ? 'warning' : 'psychology'}</span>`;

    msgDiv.appendChild(iconDiv);
    msgDiv.appendChild(bubble);
  }

  chatFeed.appendChild(msgDiv);
  chatFeed.scrollTo({ top: chatFeed.scrollHeight, behavior: 'smooth' });
}

function appendTypingIndicator() {
  const chatFeed = document.getElementById('copilot-chat-feed');
  if (!chatFeed) return null;

  const typingDiv = document.createElement('div');
  typingDiv.className = 'flex gap-3 items-center my-2 text-xs text-outline';
  typingDiv.innerHTML = `
    <div class="w-8 h-8 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
      <span class="material-symbols-outlined text-base animate-spin">cyclone</span>
    </div>
    <span class="font-medium text-secondary">AirAware AI is consulting Gemini...</span>
  `;
  chatFeed.appendChild(typingDiv);
  chatFeed.scrollTo({ top: chatFeed.scrollHeight, behavior: 'smooth' });
  return typingDiv;
}
