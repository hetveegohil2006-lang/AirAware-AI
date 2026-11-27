// Dedicated Login Page Component
import { AuthService } from '../services/authService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';

export function renderLogin() {
  const { country, city } = LocationService.getCurrentLocation();

  return `
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/60 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden">
      
      <!-- Subtle atmospheric particle ambient glow -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Theme toggle button top right -->
      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" class="p-2.5 rounded-xl bg-surface-container/70 border border-outline-variant/30 text-on-surface-variant hover:text-white transition-colors" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">dark_mode</span>
        </button>
      </div>

      <!-- Main Login Card -->
      <div class="relative w-full max-w-md bg-surface-container/80 backdrop-blur-2xl border border-outline-variant/30 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 animate-fade-in">
        
        <!-- Logo Branding -->
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.png" alt="AirAware AI" class="h-9 w-auto object-contain" onerror="this.src='/assets/logo.svg'" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-white">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-white mt-1">Welcome Back</h1>
          <p class="text-xs text-outline mt-1 max-w-xs">Sign in to access your Atmospheric Intelligence Observatory</p>
        </div>

        <!-- Inline Error Message Display -->
        <div id="login-error-alert" class="hidden mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="login-error-text"></span>
        </div>

        <!-- Login Form -->
        <form id="login-form" class="space-y-4">
          
          <!-- Email Input -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="login-email" required
                value="aris.vance@deeporbital.org"
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="name@organization.org" />
            </div>
          </div>

          <!-- Password Input with Show/Hide Toggle -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider">Password</label>
              <button type="button" id="forgot-password-link" class="text-xs text-primary hover:underline font-medium">Forgot password?</button>
            </div>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">lock</span>
              <input type="password" id="login-password" required
                value="Password123"
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter password" />
              <button type="button" id="toggle-password-visibility" class="absolute right-3 top-2.5 p-1 text-outline hover:text-white transition-colors" title="Show / Hide Password">
                <span class="material-symbols-outlined text-base" id="pwd-icon">visibility</span>
              </button>
            </div>
          </div>

          <!-- Remember Me Checkbox -->
          <div class="flex items-center justify-between text-xs pt-1">
            <label class="flex items-center gap-2 text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="login-remember" checked class="accent-primary w-4 h-4 rounded cursor-pointer" />
              <span>Remember me</span>
            </label>
            
            <!-- Quick Demo Auto-fill Helper -->
            <button type="button" id="demo-fill-btn" class="text-[11px] text-secondary hover:text-primary transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">key</span>
              <span>Demo Account</span>
            </button>
          </div>

          <!-- Submit Button -->
          <button type="submit" id="login-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-2">
            <span id="btn-text">Sign In</span>
            <span id="btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative flex items-center my-6">
          <div class="flex-grow border-t border-outline-variant/20"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">New to AirAware?</span>
          <div class="flex-grow border-t border-outline-variant/20"></div>
        </div>

        <!-- Navigation Link to Sign Up -->
        <div class="text-center">
          <a href="#signup" id="go-to-signup" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Create a new account with your country</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <!-- Bottom Observatory Badge -->
        <div class="mt-6 pt-4 border-t border-outline-variant/20 flex items-center justify-center gap-2 text-[11px] text-outline">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Observatory Base: <strong>${country.flag} ${city.name}, ${country.name}</strong></span>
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

  // Password visibility toggle
  const pwdToggle = document.getElementById('toggle-password-visibility');
  const pwdIcon = document.getElementById('pwd-icon');
  if (pwdToggle && passwordInput) {
    pwdToggle.onclick = () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      pwdIcon.innerText = isPassword ? 'visibility_off' : 'visibility';
    };
  }

  // Demo auto-fill button
  const demoFillBtn = document.getElementById('demo-fill-btn');
  if (demoFillBtn) {
    demoFillBtn.onclick = () => {
      emailInput.value = 'aris.vance@deeporbital.org';
      passwordInput.value = 'Password123';
      showToast('Demo credentials auto-filled!', 'info');
    };
  }

  // Forgot password link
  const forgotLink = document.getElementById('forgot-password-link');
  if (forgotLink) {
    forgotLink.onclick = async () => {
      const email = emailInput.value.trim();
      if (!email) {
        showToast('Please enter your email address first.', 'warning');
        emailInput.focus();
        return;
      }

      const res = await AuthService.forgotPassword(email);
      showModal({
        title: 'Password Recovery (Demo Mode)',
        content: `
          <div class="flex flex-col gap-3">
            <div class="p-3.5 rounded-xl bg-surface-container-low border border-primary/20 text-xs text-on-surface-variant leading-relaxed">
              ${res.message}
            </div>
            <p class="text-[11px] text-outline leading-relaxed">
              Note: Since this is a frontend demonstration, actual SMTP email delivery is simulated. Your demo password is: <strong class="text-white">Password123</strong>.
            </p>
          </div>
        `,
        confirmText: 'Got It',
        onConfirm: () => {}
      });
    };
  }

  // Theme toggle on auth page
  const themeBtn = document.getElementById('auth-theme-toggle');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        themeBtn.querySelector('.material-symbols-outlined').innerText = 'light_mode';
        localStorage.setItem('airaware_theme', 'light');
      } else {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        themeBtn.querySelector('.material-symbols-outlined').innerText = 'dark_mode';
        localStorage.setItem('airaware_theme', 'dark');
      }
    };
  }

  // Form submission handler
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      errorAlert.classList.add('hidden');

      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const remember = rememberCheckbox.checked;

      // Validation
      if (!email || !email.includes('@')) {
        errorText.innerText = 'Please provide a valid email address.';
        errorAlert.classList.remove('hidden');
        emailInput.focus();
        return;
      }

      if (!password) {
        errorText.innerText = 'Please enter your password.';
        errorAlert.classList.remove('hidden');
        passwordInput.focus();
        return;
      }

      // Loading state
      submitBtn.disabled = true;
      btnText.innerText = 'Verifying...';
      btnSpinner.classList.remove('hidden');

      try {
        const result = await AuthService.login({ email, password, rememberMe: remember });

        if (!result.success) {
          errorText.innerText = result.error;
          errorAlert.classList.remove('hidden');
          submitBtn.disabled = false;
          btnText.innerText = 'Sign In';
          btnSpinner.classList.add('hidden');
          return;
        }

        showToast(`Welcome back, ${result.user.name}!`, 'success');
        
        // Redirect to Dashboard
        setTimeout(() => {
          window.location.hash = '#overview';
        }, 300);

      } catch (err) {
        errorText.innerText = 'An unexpected error occurred during sign in.';
        errorAlert.classList.remove('hidden');
        submitBtn.disabled = false;
        btnText.innerText = 'Sign In';
        btnSpinner.classList.add('hidden');
      }
    };
  }
}
