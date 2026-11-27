// Dedicated Sign Up Page Component with Country & City Personalization
import { AuthService } from '../services/authService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';

export function renderSignup() {
  const countries = LocationService.countries;
  const { country, city } = LocationService.getCurrentLocation();

  return `
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/60 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden py-8">
      
      <!-- Subtle atmospheric particle ambient glow -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Theme toggle button top right -->
      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" class="p-2.5 rounded-xl bg-surface-container/70 border border-outline-variant/30 text-on-surface-variant hover:text-white transition-colors" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">dark_mode</span>
        </button>
      </div>

      <!-- Main Sign Up Card -->
      <div class="relative w-full max-w-lg bg-surface-container/80 backdrop-blur-2xl border border-outline-variant/30 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 animate-fade-in">
        
        <!-- Logo Branding -->
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.png" alt="AirAware AI" class="h-9 w-auto object-contain" onerror="this.src='/assets/logo.svg'" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-white">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-white mt-1">Create Account</h1>
          <p class="text-xs text-outline mt-1 max-w-sm">Join the global network of atmospheric intelligence researchers</p>
        </div>

        <!-- Inline Error Message Display -->
        <div id="signup-error-alert" class="hidden mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="signup-error-text"></span>
        </div>

        <!-- Sign Up Form -->
        <form id="signup-form" class="space-y-3.5">
          
          <!-- Full Name -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Full Name</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">person</span>
              <input type="text" id="signup-name" required
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Dr. Jane Doe" />
            </div>
          </div>

          <!-- Email Address -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="signup-email" required
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="jane.doe@research.org" />
            </div>
          </div>

          <!-- Password & Confirm Password Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Password</label>
              <div class="relative">
                <input type="password" id="signup-password" required minlength="6"
                  class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-3.5 pr-9 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Min 6 characters" />
                <button type="button" id="toggle-signup-pwd" class="absolute right-2.5 top-2 p-1 text-outline hover:text-white transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-pwd-icon">visibility</span>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Confirm Password</label>
              <div class="relative">
                <input type="password" id="signup-confirm-password" required minlength="6"
                  class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-3.5 pr-9 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Re-enter password" />
                <button type="button" id="toggle-signup-confirm-pwd" class="absolute right-2.5 top-2 p-1 text-outline hover:text-white transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-confirm-pwd-icon">visibility</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Country & City Selection (Requirement 3) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <!-- Country Dropdown -->
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Country</label>
              <div class="relative">
                <select id="signup-country" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                  ${countries.map(c => `
                    <option value="${c.code}" ${c.code === country.code ? 'selected' : ''}>
                      ${c.flag} ${c.name}
                    </option>
                  `).join('')}
                </select>
                <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
              </div>
            </div>

            <!-- City Dropdown -->
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Observatory City</label>
              <div class="relative">
                <select id="signup-city" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                  <!-- Populated dynamically -->
                </select>
                <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
              </div>
            </div>
          </div>

          <!-- Terms & Privacy Acknowledgement -->
          <div class="pt-2">
            <label class="flex items-start gap-2 text-xs text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="signup-terms" required checked class="accent-primary w-4 h-4 rounded cursor-pointer mt-0.5" />
              <span>I agree to the <span class="text-primary hover:underline">Atmospheric Data Terms</span> and acknowledge simulated environmental telemetry for demonstration.</span>
            </label>
          </div>

          <!-- Submit Button -->
          <button type="submit" id="signup-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-4">
            <span id="signup-btn-text">Create Account</span>
            <span id="signup-btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative flex items-center my-5">
          <div class="flex-grow border-t border-outline-variant/20"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">Already have an account?</span>
          <div class="flex-grow border-t border-outline-variant/20"></div>
        </div>

        <!-- Navigation Link to Login -->
        <div class="text-center">
          <a href="#login" id="go-to-login" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Sign In to existing observatory</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

export function initSignup() {
  const form = document.getElementById('signup-form');
  const nameInput = document.getElementById('signup-name');
  const emailInput = document.getElementById('signup-email');
  const passwordInput = document.getElementById('signup-password');
  const confirmPasswordInput = document.getElementById('signup-confirm-password');
  const countrySelect = document.getElementById('signup-country');
  const citySelect = document.getElementById('signup-city');
  const termsCheckbox = document.getElementById('signup-terms');
  const submitBtn = document.getElementById('signup-submit-btn');
  const btnText = document.getElementById('signup-btn-text');
  const btnSpinner = document.getElementById('signup-btn-spinner');
  const errorAlert = document.getElementById('signup-error-alert');
  const errorText = document.getElementById('signup-error-text');

  const countries = LocationService.countries;

  // Function to populate cities dynamically based on chosen country
  const populateCities = (countryCode) => {
    const c = countries.find(item => item.code === countryCode) || countries[0];
    if (citySelect) {
      citySelect.innerHTML = c.cities.map(cty => `
        <option value="${cty.id}">
          ${cty.name} (AQI ${cty.aqi})
        </option>
      `).join('');
    }
  };

  if (countrySelect) {
    populateCities(countrySelect.value);
    countrySelect.onchange = () => {
      populateCities(countrySelect.value);
    };
  }

  // Password visibility toggles
  const pwdToggle = document.getElementById('toggle-signup-pwd');
  const pwdIcon = document.getElementById('signup-pwd-icon');
  if (pwdToggle && passwordInput) {
    pwdToggle.onclick = () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      pwdIcon.innerText = isPassword ? 'visibility_off' : 'visibility';
    };
  }

  const confirmPwdToggle = document.getElementById('toggle-signup-confirm-pwd');
  const confirmPwdIcon = document.getElementById('signup-confirm-pwd-icon');
  if (confirmPwdToggle && confirmPasswordInput) {
    confirmPwdToggle.onclick = () => {
      const isPassword = confirmPasswordInput.type === 'password';
      confirmPasswordInput.type = isPassword ? 'text' : 'password';
      confirmPwdIcon.innerText = isPassword ? 'visibility_off' : 'visibility';
    };
  }

  // Theme toggle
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

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;
      const countryCode = countrySelect.value;
      const cityId = citySelect.value;

      // Validation
      if (!name) {
        errorText.innerText = 'Please enter your full name.';
        errorAlert.classList.remove('hidden');
        nameInput.focus();
        return;
      }

      if (!email || !email.includes('@')) {
        errorText.innerText = 'Please provide a valid email address.';
        errorAlert.classList.remove('hidden');
        emailInput.focus();
        return;
      }

      if (password.length < 6) {
        errorText.innerText = 'Password must be at least 6 characters in length.';
        errorAlert.classList.remove('hidden');
        passwordInput.focus();
        return;
      }

      if (password !== confirmPassword) {
        errorText.innerText = 'Passwords do not match. Please re-check.';
        errorAlert.classList.remove('hidden');
        confirmPasswordInput.focus();
        return;
      }

      if (!termsCheckbox.checked) {
        errorText.innerText = 'You must acknowledge the terms to create an account.';
        errorAlert.classList.remove('hidden');
        return;
      }

      // Loading state
      submitBtn.disabled = true;
      btnText.innerText = 'Setting up Observatory...';
      btnSpinner.classList.remove('hidden');

      try {
        const result = await AuthService.signUp({
          name,
          email,
          password,
          countryCode,
          cityId
        });

        if (!result.success) {
          errorText.innerText = result.error;
          errorAlert.classList.remove('hidden');
          submitBtn.disabled = false;
          btnText.innerText = 'Create Account';
          btnSpinner.classList.add('hidden');
          return;
        }

        const currentLoc = LocationService.getCurrentLocation();
        showToast(`Account created for ${result.user.name}! Default observatory set to ${currentLoc.country.flag} ${currentLoc.city.name}.`, 'success');

        // Redirect to Dashboard
        setTimeout(() => {
          window.location.hash = '#overview';
        }, 300);

      } catch (err) {
        errorText.innerText = 'An error occurred during account creation.';
        errorAlert.classList.remove('hidden');
        submitBtn.disabled = false;
        btnText.innerText = 'Create Account';
        btnSpinner.classList.add('hidden');
      }
    };
  }
}
