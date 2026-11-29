// Dedicated Login Page (Accessible, Light/Dark Adaptive, Real Backend Auth)
import { AuthService } from '../services/authService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { escapeHtml } from '../utils/sanitize.js';

export function renderLogin() {
  const { country, city } = LocationService.getCurrentLocation();
  const isLight = document.documentElement.classList.contains('light');

  return `
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/35 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden">
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" aria-label="Toggle dark and light theme" class="p-2.5 rounded-xl bg-surface-container/90 border border-outline-variant/50 text-on-surface-variant hover:text-on-surface transition-colors shadow-md" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">${isLight ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>

      <div class="relative w-full max-w-md bg-surface-container/90 backdrop-blur-2xl border border-outline-variant/50 rounded-3xl p-6 sm:p-8 shadow-2xl z-10">
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.svg" alt="AirAware AI Logo" class="h-9 w-9 object-contain" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-on-surface">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-on-surface mt-1">Welcome Back</h1>
          <p class="text-xs text-outline mt-1 max-w-xs">Sign in to access your Atmospheric Intelligence Observatory</p>
          
          <div id="backend-status-badge" class="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface-container-low border border-outline-variant/40 text-outline">
            <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse" id="backend-status-dot"></span>
            <span id="backend-status-text">Checking backend connection...</span>
          </div>
        </div>

        <div id="login-error-alert" role="alert" class="hidden mb-4 p-3 rounded-xl bg-error-container/30 border border-error/40 text-error text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="login-error-text"></span>
        </div>

        <!-- Quick Demo Fill Button for Seamless Demo Video Recording -->
        <div class="mb-4">
          <button type="button" id="quick-demo-fill-btn"
            class="w-full py-2.5 px-3 rounded-xl bg-primary/10 border border-primary/30 hover:bg-primary/20 text-primary font-medium text-xs transition-all flex items-center justify-center gap-2 shadow-sm">
            <span class="material-symbols-outlined text-sm">bolt</span>
            <span>Use Demo Account (Dr. Aris Vance)</span>
          </button>
        </div>

        <form id="login-form" class="space-y-4" novalidate>
          <div>
            <label for="login-email" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="login-email" required autocomplete="email"
                class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="name@organization.org" />
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label for="login-password" class="block text-xs font-semibold text-outline uppercase tracking-wider">Password</label>
              <button type="button" id="forgot-password-link" class="text-xs text-primary hover:underline font-medium">Forgot password?</button>
            </div>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">lock</span>
              <input type="password" id="login-password" required autocomplete="current-password"
                class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-10 pr-10 py-2.5 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter your password" />
              <button type="button" id="toggle-password-visibility" aria-label="Show or hide password" class="absolute right-3 top-2.5 p-1 text-outline hover:text-on-surface transition-colors">
                <span class="material-symbols-outlined text-base" id="pwd-icon">visibility</span>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between text-xs pt-1">
            <label for="login-remember" class="flex items-center gap-2 text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="login-remember" checked class="accent-primary w-4 h-4 rounded cursor-pointer" />
              <span>Remember me (7 days)</span>
            </label>
          </div>

          <button type="submit" id="login-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-60">
            <span id="btn-text">Sign In</span>
            <span id="btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <div class="relative flex items-center my-6">
          <div class="flex-grow border-t border-outline-variant/40"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">New to AirAware?</span>
          <div class="flex-grow border-t border-outline-variant/40"></div>
        </div>

        <div class="text-center">
          <a href="#signup" id="go-to-signup" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Create a new account with your country</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <div class="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-center gap-2 text-[11px] text-outline">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Active Region: <strong class="text-on-surface">${country.flag} ${escapeHtml(city.name)}, ${escapeHtml(country.name)}</strong></span>
        </div>
      </div>
    </div>
  `;
}

export function initLogin() {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const rememberCheckbox = document.getElementById('login-remember');
  const submitBtn = document.getElementById('login-submit-btn');
  const btnText = document.getElementById('btn-text');
  const btnSpinner = document.getElementById('btn-spinner');
  const errorAlert = document.getElementById('login-error-alert');
  const errorText = document.getElementById('login-error-text');

  // Check live backend connection status on load
  const statusDot = document.getElementById('backend-status-dot');
  const statusText = document.getElementById('backend-status-text');
  AuthService.checkBackendHealth().then(isOnline => {
    if (statusDot && statusText) {
      if (isOnline) {
        statusDot.className = 'w-2 h-2 rounded-full bg-emerald-400';
        statusText.textContent = 'Live Backend Connected (Port 3001)';
        statusText.className = 'text-emerald-400 font-medium';
      } else {
        statusDot.className = 'w-2 h-2 rounded-full bg-amber-400';
        statusText.textContent = 'Offline Demo Ready (Start backend with npm start)';
        statusText.className = 'text-amber-400 font-medium';
      }
    }
  });

  // Quick Demo Account Autofill
  const demoFillBtn = document.getElementById('quick-demo-fill-btn');
  if (demoFillBtn) {
    demoFillBtn.onclick = () => {
      if (emailInput) emailInput.value = 'aris.vance@deeporbital.org';
      if (passwordInput) passwordInput.value = 'Password123';
      errorAlert.classList.add('hidden');
      showToast('Demo credentials applied: Dr. Aris Vance', 'info');
      if (submitBtn) submitBtn.focus();
    };
  }

  const pwdToggle = document.getElementById('toggle-password-visibility');
  const pwdIcon = document.getElementById('pwd-icon');
  if (pwdToggle && passwordInput) {
    pwdToggle.onclick = () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      pwdIcon.innerText = isPassword ? 'visibility_off' : 'visibility';
    };
  }

  const forgotLink = document.getElementById('forgot-password-link');
  if (forgotLink) {
    forgotLink.onclick = async () => {
      const email = emailInput.value.trim();
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address first.', 'warning');
        emailInput.focus();
        return;
      }

      const res = await AuthService.forgotPassword(email);
      showModal({
        title: 'Password Recovery (Local Simulation)',
        content: `
          <div class="flex flex-col gap-3">
            <div class="p-3.5 rounded-xl bg-surface-container-low border border-primary/20 text-xs text-on-surface-variant leading-relaxed">
              ${escapeHtml(res.message)}
            </div>
            <p class="text-[11px] text-outline leading-relaxed">
              Note: Email delivery requires an external SMTP provider (such as Resend or SendGrid) in production. You can create a new account anytime via Sign Up.
            </p>
          </div>
        `,
        confirmText: 'Got It',
        onConfirm: () => {}
      });
    };
  }

  const themeBtn = document.getElementById('auth-theme-toggle');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const isDark = document.documentElement.classList.contains('dark');
      document.documentElement.classList.toggle('dark', !isDark);
      document.documentElement.classList.toggle('light', isDark);
      themeBtn.querySelector('.material-symbols-outlined').innerText = isDark ? 'light_mode' : 'dark_mode';
      localStorage.setItem('airaware_theme', isDark ? 'light' : 'dark');
    };
  }

  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      errorAlert.classList.add('hidden');

      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const remember = rememberCheckbox.checked;

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorText.textContent = 'Please provide a valid email address.';
        errorAlert.classList.remove('hidden');
        emailInput.focus();
        return;
      }

      if (!password) {
        errorText.textContent = 'Please enter your password.';
        errorAlert.classList.remove('hidden');
        passwordInput.focus();
        return;
      }

      submitBtn.disabled = true;
      btnText.innerText = 'Verifying...';
      btnSpinner.classList.remove('hidden');

      try {
        const result = await AuthService.login({ email, password, rememberMe: remember });
        if (!result.success) {
          errorText.textContent = result.error;
          errorAlert.classList.remove('hidden');
          submitBtn.disabled = false;
          btnText.innerText = 'Sign In';
          btnSpinner.classList.add('hidden');
          return;
        }

        if (result.notice) {
          showToast(result.notice, 'warning');
        } else {
          showToast(`Welcome back, ${result.user.name}!`, 'success');
        }
        window.location.hash = '#overview';
      } catch (err) {
        errorText.textContent = 'An unexpected error occurred during sign in.';
        errorAlert.classList.remove('hidden');
        submitBtn.disabled = false;
        btnText.innerText = 'Sign In';
        btnSpinner.classList.add('hidden');
      }
    };
  }
}
