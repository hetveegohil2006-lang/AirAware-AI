// Dedicated Sign Up Page with Searchable Country & City Personalization
import { AuthService } from '../services/authService.js';
import { LocationService } from '../services/locationService.js';
import { showToast } from '../utils/toast.js';
import { escapeHtml } from '../utils/sanitize.js';

export function renderSignup() {
  const countries = LocationService.countries;
  const { country } = LocationService.getCurrentLocation();
  const isLight = document.documentElement.classList.contains('light');

  return `
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-high/35 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden py-8">
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" aria-label="Toggle dark and light theme" class="p-2.5 rounded-xl bg-surface-container/90 border border-outline-variant/50 text-on-surface-variant hover:text-on-surface transition-colors shadow-md" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">${isLight ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>

      <div class="relative w-full max-w-lg bg-surface-container/90 backdrop-blur-2xl border border-outline-variant/50 rounded-3xl p-6 sm:p-8 shadow-2xl z-10">
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.svg" alt="AirAware AI Logo" class="h-9 w-9 object-contain" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-on-surface">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-on-surface mt-1">Create Account</h1>
          <p class="text-xs text-outline mt-1 max-w-sm">Join the global network for air-quality awareness</p>
        </div>

        <div id="signup-error-alert" role="alert" class="hidden mb-4 p-3 rounded-xl bg-error-container/30 border border-error/40 text-error text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="signup-error-text"></span>
        </div>

        <form id="signup-form" class="space-y-3.5" novalidate>
          <div>
            <label for="signup-name" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Full Name</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">person</span>
              <input type="text" id="signup-name" required autocomplete="name"
                class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-10 pr-3.5 py-2 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Jane Doe" />
            </div>
          </div>

          <div>
            <label for="signup-email" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="signup-email" required autocomplete="email"
                class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-10 pr-3.5 py-2 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="jane.doe@example.com" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="signup-password" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Password</label>
              <div class="relative">
                <input type="password" id="signup-password" required minlength="6" autocomplete="new-password"
                  class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-3.5 pr-9 py-2 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Min 6 characters" />
                <button type="button" id="toggle-signup-pwd" aria-label="Show or hide password" class="absolute right-2.5 top-2 p-1 text-outline hover:text-on-surface transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-pwd-icon">visibility</span>
                </button>
              </div>
            </div>

            <div>
              <label for="signup-confirm-password" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Confirm Password</label>
              <div class="relative">
                <input type="password" id="signup-confirm-password" required minlength="6" autocomplete="new-password"
                  class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-3.5 pr-9 py-2 text-sm text-on-surface placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Re-enter password" />
                <button type="button" id="toggle-signup-confirm-pwd" aria-label="Show or hide confirm password" class="absolute right-2.5 top-2 p-1 text-outline hover:text-on-surface transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-confirm-pwd-icon">visibility</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Searchable Country Filter + Country & City Selection -->
          <div class="pt-1 space-y-2.5">
            <div>
              <label for="signup-country-search" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Filter Countries</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-2 text-sm text-outline pointer-events-none">search</span>
                <input type="text" id="signup-country-search" placeholder="Type country name (e.g. India, United Kingdom)..."
                  class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl pl-9 pr-3 py-1.5 text-xs text-on-surface placeholder-outline focus:outline-none focus:border-primary" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="signup-country" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Country</label>
                <div class="relative">
                  <select id="signup-country" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer appearance-none">
                    ${countries.map(c => `
                      <option value="${c.code}" ${c.code === country.code ? 'selected' : ''}>
                        ${c.flag} ${escapeHtml(c.name)}
                      </option>
                    `).join('')}
                  </select>
                  <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
                </div>
              </div>

              <div>
                <label for="signup-city" class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">City</label>
                <div class="relative">
                  <select id="signup-city" class="w-full bg-surface-container-low border border-outline-variant/60 rounded-xl px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer appearance-none">
                  </select>
                  <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-2">
            <label for="signup-terms" class="flex items-start gap-2 text-xs text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="signup-terms" required class="accent-primary w-4 h-4 rounded cursor-pointer mt-0.5" />
              <span>I agree to the <span class="text-primary font-medium">Terms &amp; Privacy Notice</span> and understand live vs. simulated environmental telemetry.</span>
            </label>
          </div>

          <button type="submit" id="signup-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-60">
            <span id="signup-btn-text">Create Account</span>
            <span id="signup-btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <div class="relative flex items-center my-5">
          <div class="flex-grow border-t border-outline-variant/40"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">Already have an account?</span>
          <div class="flex-grow border-t border-outline-variant/40"></div>
        </div>

        <div class="text-center">
          <a href="#login" id="go-to-login" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Sign In to existing account</span>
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
  const countrySearch = document.getElementById('signup-country-search');
  const countrySelect = document.getElementById('signup-country');
  const citySelect = document.getElementById('signup-city');
  const termsCheckbox = document.getElementById('signup-terms');
  const submitBtn = document.getElementById('signup-submit-btn');
  const btnText = document.getElementById('signup-btn-text');
  const btnSpinner = document.getElementById('signup-btn-spinner');
  const errorAlert = document.getElementById('signup-error-alert');
  const errorText = document.getElementById('signup-error-text');

  const countries = LocationService.countries;

  const populateCities = (countryCode) => {
    const c = countries.find(item => item.code === countryCode) || countries[0];
    if (citySelect) {
      citySelect.innerHTML = c.cities.map(cty => `
        <option value="${cty.id}">${escapeHtml(cty.name)}</option>
      `).join('');
    }
  };

  if (countrySearch && countrySelect) {
    countrySearch.oninput = () => {
      const q = countrySearch.value.trim().toLowerCase();
      const filtered = q ? countries.filter(c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)) : countries;
      if (filtered.length > 0) {
        countrySelect.innerHTML = filtered.map(c => `<option value="${c.code}">${c.flag} ${escapeHtml(c.name)}</option>`).join('');
        populateCities(countrySelect.value);
      } else {
        countrySelect.innerHTML = '<option value="" disabled>No matching country</option>';
      }
    };
  }

  if (countrySelect) {
    populateCities(countrySelect.value);
    countrySelect.onchange = () => populateCities(countrySelect.value);
  }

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

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;
      const countryCode = countrySelect.value;
      const cityId = citySelect.value;

      if (name.length < 2) {
        errorText.textContent = 'Please enter your full name (at least 2 characters).';
        errorAlert.classList.remove('hidden');
        nameInput.focus();
        return;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorText.textContent = 'Please provide a valid email address.';
        errorAlert.classList.remove('hidden');
        emailInput.focus();
        return;
      }

      if (password.length < 6) {
        errorText.textContent = 'Password must be at least 6 characters in length.';
        errorAlert.classList.remove('hidden');
        passwordInput.focus();
        return;
      }

      if (password !== confirmPassword) {
        errorText.textContent = 'Passwords do not match. Please re-check.';
        errorAlert.classList.remove('hidden');
        confirmPasswordInput.focus();
        return;
      }

      if (!countryCode || !cityId) {
        errorText.textContent = 'Please select a valid country and city.';
        errorAlert.classList.remove('hidden');
        return;
      }

      if (!termsCheckbox.checked) {
        errorText.textContent = 'Please acknowledge the Terms & Privacy Notice.';
        errorAlert.classList.remove('hidden');
        return;
      }

      submitBtn.disabled = true;
      btnText.innerText = 'Creating Observatory...';
      btnSpinner.classList.remove('hidden');

      try {
        const result = await AuthService.signUp({ name, email, password, countryCode, cityId });
        if (!result.success) {
          errorText.textContent = result.error;
          errorAlert.classList.remove('hidden');
          submitBtn.disabled = false;
          btnText.innerText = 'Create Account';
          btnSpinner.classList.add('hidden');
          return;
        }

        const currentLoc = LocationService.getCurrentLocation();
        showToast(`Welcome, ${result.user.name}! Observatory set to ${currentLoc.country.flag} ${currentLoc.city.name}.`, 'success');
        window.location.hash = '#overview';
      } catch (err) {
        errorText.textContent = 'An error occurred during account creation.';
        errorAlert.classList.remove('hidden');
        submitBtn.disabled = false;
        btnText.innerText = 'Create Account';
        btnSpinner.classList.add('hidden');
      }
    };
  }
}
