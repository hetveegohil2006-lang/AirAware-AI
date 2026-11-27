// AI Advisor / Atmospheric Copilot Page (Location-Aware)
import { AICopilotService } from '../services/aiCopilotService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';

export function renderAIAdvisor() {
  const { city, country } = LocationService.getCurrentLocation();
  const prompts = AICopilotService.getSuggestedPrompts();

  return `
    <div class="relative w-full flex-1 flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-hidden">
      
      <!-- Top Copilot Status Bar -->
      <div class="px-4 md:px-8 py-3 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center text-primary shadow-lg shadow-indigo-500/20">
            <span class="material-symbols-outlined text-lg">neurology</span>
          </div>
          <div>
            <h2 class="font-headline-sm text-sm md:text-base font-bold text-white flex items-center gap-1.5">
              <span>Atmospheric Intelligence Copilot</span>
              <span class="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-normal">v2.4</span>
            </h2>
            <p class="text-[11px] text-outline flex items-center gap-1">
              <span>${country.flag} ${city.name}, ${country.name}</span>
              <span>•</span>
              <span class="text-emerald-400">Context Mesh Connected</span>
            </p>
          </div>
        </div>

        <!-- Mode Selectors -->
        <div class="flex items-center gap-1.5 p-1 rounded-xl bg-surface-container border border-outline-variant/20 text-xs">
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium">Family Health Guard</button>
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg text-outline hover:text-white">Commute Optimizer</button>
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg text-outline hover:text-white">Home Protocol</button>
        </div>
      </div>

      <!-- Chat Feed Conversation Area -->
      <div id="copilot-chat-feed" class="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-4">
        <!-- Initial Assistant Message -->
        <div class="flex gap-3 justify-start animate-fade-in my-1">
          <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-primary text-sm">neurology</span>
          </div>
          <div class="max-w-2xl bg-surface-container border border-outline-variant/30 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-xl leading-relaxed">
            Good morning Dr. Vance. Synced with **DeepOrbital Array for ${city.name}, ${country.flag} ${country.name}**.<br/><br/>
            Current atmospheric telemetry indicates <strong>AQI ${city.aqi} (${city.status})</strong> with ${city.wind} wind flow. ${city.inversionRisk} is currently monitored across the regional boundary layer. How can I assist your health and protective schedule today?
            <div class="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-outline-variant/30">
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Optimal ${city.name} commute
              </button>
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Ventilation window in ${city.name}
              </button>
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Pediatric advice for ${city.name}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Suggested Question Prompt Chips Dock -->
      <div class="px-4 md:px-8 py-2 bg-surface/80 border-t border-outline-variant/10 flex items-center gap-2 overflow-x-auto">
        <span class="text-[10px] uppercase font-bold text-outline shrink-0">Suggested:</span>
        ${prompts.map(p => `
          <button class="prompt-chip shrink-0 text-xs px-3 py-1 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-white hover:border-primary/50 transition-colors">
            ${p}
          </button>
        `).join('')}
      </div>

      <!-- Chat Input Dock -->
      <div class="p-4 md:px-8 bg-surface-container border-t border-outline-variant/30">
        <div class="flex items-center gap-2 max-w-4xl mx-auto bg-surface-container-low border border-outline-variant/40 rounded-2xl p-2 shadow-xl">
          <input type="text" id="copilot-input"
            placeholder="Ask atmospheric copilot about air quality, commute routing, or protective ventilation in ${city.name}..."
            class="flex-1 bg-transparent px-3 text-sm text-white focus:outline-none" />
          <button id="copilot-send-btn" class="p-2.5 rounded-xl bg-primary-container text-white hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all">
            <span class="material-symbols-outlined text-lg">send</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initAIAdvisor() {
  const input = document.getElementById('copilot-input');
  const sendBtn = document.getElementById('copilot-send-btn');
  const chatFeed = document.getElementById('copilot-chat-feed');

  let activeMode = 'Family Health Guard';

  document.querySelectorAll('.copilot-mode-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.copilot-mode-btn').forEach(b => {
        b.classList.remove('bg-primary-container', 'text-white', 'font-medium');
        b.classList.add('text-outline');
      });
      btn.classList.add('bg-primary-container', 'text-white', 'font-medium');
      btn.classList.remove('text-outline');
      activeMode = btn.innerText;
      showToast(`Copilot mode: ${activeMode}`, 'info');
    };
  });

  const handleSend = async (customText = null) => {
    const text = customText || (input ? input.value.trim() : '');
    if (!text) return;

    if (input) input.value = '';

    // Append user message
    appendChatMessage('user', text);

    // Append typing indicator
    const typing = appendTyping();

    // Query service
    const { reply, followUps } = await AICopilotService.queryCopilot(text, activeMode);
    if (typing) typing.remove();

    appendChatMessage('assistant', reply, followUps);
  };

  if (sendBtn) {
    sendBtn.onclick = () => handleSend();
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
      }
    });
  }

  document.querySelectorAll('.prompt-chip, .followup-chip').forEach(chip => {
    chip.onclick = () => {
      handleSend(chip.innerText.trim());
    };
  });
}

function appendChatMessage(sender, text, followUps = []) {
  const chatFeed = document.getElementById('copilot-chat-feed');
  if (!chatFeed) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `flex gap-3 ${sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in my-1`;

  const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');

  if (sender === 'user') {
    msgDiv.innerHTML = `
      <div class="max-w-xl bg-primary-container text-white p-3.5 rounded-2xl rounded-tr-sm text-sm shadow-lg">
        ${formattedText}
      </div>
    `;
  } else {
    const followUpHtml = followUps.length > 0 
      ? `<div class="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-outline-variant/30">
          ${followUps.map(f => `<button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">${f}</button>`).join('')}
        </div>` 
      : '';

    msgDiv.innerHTML = `
      <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-primary text-sm">neurology</span>
      </div>
      <div class="max-w-2xl bg-surface-container border border-outline-variant/30 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-xl leading-relaxed">
        ${formattedText}
        ${followUpHtml}
      </div>
    `;

    msgDiv.querySelectorAll('.followup-chip').forEach(btn => {
      btn.onclick = () => {
        const input = document.getElementById('copilot-input');
        if (input) {
          input.value = btn.innerText;
          input.focus();
        }
      };
    });
  }

  chatFeed.appendChild(msgDiv);
  chatFeed.scrollTo({ top: chatFeed.scrollHeight, behavior: 'smooth' });
}

function appendTyping() {
  const chatFeed = document.getElementById('copilot-chat-feed');
  if (!chatFeed) return null;

  const typingDiv = document.createElement('div');
  typingDiv.className = 'flex gap-3 items-center my-2 text-xs text-outline';
  typingDiv.innerHTML = `
    <div class="w-7 h-7 rounded-lg bg-surface-container-high flex items-center justify-center">
      <span class="material-symbols-outlined text-xs text-primary animate-spin">cyclone</span>
    </div>
    <span>Synthesizing localized satellite LIDAR vectors...</span>
  `;
  chatFeed.appendChild(typingDiv);
  chatFeed.scrollTo({ top: chatFeed.scrollHeight, behavior: 'smooth' });
  return typingDiv;
}
