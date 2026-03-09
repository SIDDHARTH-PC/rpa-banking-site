/* ============================================================
   RPA in Banking — script.js
   Features:
   1. Dark / Light Mode Toggle
   2. ROI Calculator
   3. (Smooth Scrolling handled in CSS via scroll-behavior: smooth)
   4. Demo Form Validation
   ============================================================ */


/* ── 1. DARK / LIGHT MODE TOGGLE ── */

const themeToggle = document.getElementById('theme-toggle');
const html        = document.documentElement;

// Icons for each theme
const ICONS = { dark: '🌙', light: '☀️' };

// On load, apply saved preference (default: dark)
(function initTheme() {
  const saved = localStorage.getItem('rpa-theme') || 'dark';
  applyTheme(saved, false);
})();

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
});

function applyTheme(theme, save) {
  html.setAttribute('data-theme', theme);
  themeToggle.textContent = ICONS[theme];
  themeToggle.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
  if (save) localStorage.setItem('rpa-theme', theme);
}


/* ── 2. ROI CALCULATOR ── */

function calculateROI() {
  const hoursInput = document.getElementById('hours-input');
  const wageInput  = document.getElementById('wage-input');
  const resultBox  = document.getElementById('roi-result');

  const hours = parseFloat(hoursInput.value);
  const wage  = parseFloat(wageInput.value) || 25;

  // Validation
  if (!hours || hours <= 0 || isNaN(hours)) {
    hoursInput.focus();
    hoursInput.style.borderColor = 'var(--danger)';
    setTimeout(() => (hoursInput.style.borderColor = ''), 2000);
    return;
  }

  hoursInput.style.borderColor = '';

  // Core calculation
  const weeklySavings  = hours * wage;
  const annualSavings  = weeklySavings * 52;
  const errorReduction = 95; // % typical RPA error reduction

  // Format numbers
  const fmtUSD = (n) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  // Render result
  resultBox.style.display = 'block';
  resultBox.innerHTML = `
    <strong>💡 Your RPA Impact Estimate</strong><br/><br/>
    RPA can save your bank <strong>${fmtUSD(weeklySavings)} per week</strong>
    (${fmtUSD(annualSavings)}/year) and eliminate up to <strong>${errorReduction}% of human error</strong>
    across ${hours.toLocaleString()} hours of manual data entry!
    <div class="roi-metrics">
      <span class="roi-chip">📅 Weekly: ${fmtUSD(weeklySavings)}</span>
      <span class="roi-chip">📈 Annual: ${fmtUSD(annualSavings)}</span>
      <span class="roi-chip">✅ Error Reduction: ${errorReduction}%</span>
    </div>
  `;

  // Smooth scroll to result
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Allow Enter key to trigger calculation
document.getElementById('hours-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') calculateROI();
});
document.getElementById('wage-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') calculateROI();
});


/* ── 4. DEMO FORM VALIDATION ── */

function submitDemo() {
  const nameEl   = document.getElementById('demo-name');
  const emailEl  = document.getElementById('demo-email');
  const errName  = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const success  = document.getElementById('form-success');

  let valid = true;

  // Reset state
  [nameEl, emailEl].forEach(el => el.classList.remove('error'));
  [errName, errEmail].forEach(el => el.classList.remove('visible'));
  success.style.display = 'none';

  // Validate: Name must not be empty
  if (!nameEl.value.trim()) {
    nameEl.classList.add('error');
    errName.classList.add('visible');
    valid = false;
  }

  // Validate: Email must include "@" and have something on both sides
  const email = emailEl.value.trim();
  const atIdx = email.indexOf('@');
  if (!email || atIdx < 1 || atIdx === email.length - 1 || !email.includes('.', atIdx)) {
    emailEl.classList.add('error');
    errEmail.classList.add('visible');
    valid = false;
  }

  if (!valid) {
    // Shake animation on first error field
    const firstError = document.querySelector('.form-row input.error');
    if (firstError) shake(firstError);
    return;
  }

  // ✅ Success
  success.style.display = 'block';
  success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Reset form fields (but keep success visible)
  nameEl.value  = '';
  emailEl.value = '';
  document.getElementById('demo-org').value = '';
}

// Shake micro-animation for invalid fields
function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => (el.style.animation = ''), { once: true });
}

// Inject shake keyframes dynamically
(function injectShakeKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-8px); }
      40%      { transform: translateX(8px); }
      60%      { transform: translateX(-5px); }
      80%      { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(style);
})();

// Clear error styling on input
['demo-name', 'demo-email'].forEach(id => {
  document.getElementById(id).addEventListener('input', function () {
    this.classList.remove('error');
    document.getElementById('err-' + id.replace('demo-', '')).classList.remove('visible');
  });
});
