/* ============================================
   DevConnect — Auth Pages JavaScript
   Task 2 — ApexPlanet Internship
   Covers: Form Validation, Password Match,
   Show/Hide Password, AJAX-style checks
   ============================================ */

// ===== HELPERS =====
function showError(inputEl, errEl, message) {
  inputEl.classList.add('is-invalid');
  inputEl.classList.remove('is-valid');
  errEl.textContent = message;
  errEl.classList.add('show');
}

function clearError(inputEl, errEl) {
  inputEl.classList.remove('is-invalid');
  errEl.classList.remove('show');
  errEl.textContent = '';
}

function markValid(inputEl, errEl) {
  inputEl.classList.remove('is-invalid');
  inputEl.classList.add('is-valid');
  errEl.classList.remove('show');
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ===== PASSWORD TOGGLE (Show/Hide) =====
function setupPasswordToggle(toggleId, inputId, iconId) {
  const toggle = document.getElementById(toggleId);
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    icon.classList.toggle('bi-eye', !isPassword);
    icon.classList.toggle('bi-eye-slash', isPassword);
  });
}

setupPasswordToggle('toggleLoginPw', 'loginPassword', 'loginPwIcon');
setupPasswordToggle('toggleRegPw', 'regPassword', 'regPwIcon');
setupPasswordToggle('toggleConfirmPw', 'confirmPassword', 'confirmPwIcon');

// =========================================================
//  LOGIN FORM VALIDATION
// =========================================================
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const loginEmailErr = document.getElementById('loginEmailErr');
  const loginPasswordErr = document.getElementById('loginPasswordErr');

  loginEmail.addEventListener('input', () => clearError(loginEmail, loginEmailErr));
  loginPassword.addEventListener('input', () => clearError(loginPassword, loginPasswordErr));

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const emailVal = loginEmail.value.trim();
    const passVal = loginPassword.value;

    if (!emailVal) {
      showError(loginEmail, loginEmailErr, 'Email address is required.');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      showError(loginEmail, loginEmailErr, 'Enter a valid email address.');
      valid = false;
    } else {
      markValid(loginEmail, loginEmailErr);
    }

    if (!passVal) {
      showError(loginPassword, loginPasswordErr, 'Password is required.');
      valid = false;
    } else if (passVal.length < 6) {
      showError(loginPassword, loginPasswordErr, 'Password must be at least 6 characters.');
      valid = false;
    } else {
      markValid(loginPassword, loginPasswordErr);
    }

    if (!valid) {
      loginForm.closest('.auth-card').classList.add('shake');
      setTimeout(() => loginForm.closest('.auth-card').classList.remove('shake'), 400);
      return;
    }

    // Simulate login (AJAX-style)
    const btn = document.getElementById('loginBtn');
    btn.querySelector('.btn-text').classList.add('d-none');
    btn.querySelector('.btn-loader').classList.remove('d-none');
    btn.disabled = true;

    setTimeout(() => {
      btn.querySelector('.btn-loader').classList.add('d-none');
      btn.querySelector('.btn-text').classList.remove('d-none');
      btn.disabled = false;
      document.getElementById('loginSuccess').classList.remove('d-none');
      loginForm.reset();
      [loginEmail, loginPassword].forEach(el => el.classList.remove('is-valid', 'is-invalid'));

      setTimeout(() => {
        document.getElementById('loginSuccess').classList.add('d-none');
      }, 4000);
    }, 1300);
  });
}

// =========================================================
//  REGISTER FORM VALIDATION
// =========================================================
const registerForm = document.getElementById('registerForm');

if (registerForm) {
  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const regEmail = document.getElementById('regEmail');
  const username = document.getElementById('username');
  const regPassword = document.getElementById('regPassword');
  const confirmPassword = document.getElementById('confirmPassword');
  const role = document.getElementById('role');
  const agreeTerms = document.getElementById('agreeTerms');

  const firstNameErr = document.getElementById('firstNameErr');
  const lastNameErr = document.getElementById('lastNameErr');
  const regEmailErr = document.getElementById('regEmailErr');
  const usernameErr = document.getElementById('usernameErr');
  const regPasswordErr = document.getElementById('regPasswordErr');
  const confirmPasswordErr = document.getElementById('confirmPasswordErr');
  const roleErr = document.getElementById('roleErr');
  const termsErr = document.getElementById('termsErr');

  const emailStatus = document.getElementById('emailStatus');
  const usernameStatus = document.getElementById('usernameStatus');

  // ----- AJAX-style: Check if email/username already exists (dummy) -----
  // Simulated "taken" lists — mimics a backend DB check via fetch()
  const takenEmails = ['test@example.com', 'admin@apexplanet.in'];
  const takenUsernames = ['admin', 'sameera', 'testuser'];

  function checkAvailability(value, takenList, statusEl, inputEl, errEl, label) {
    if (!value) {
      statusEl.classList.remove('show', 'valid', 'invalid');
      return;
    }
    // Simulate AJAX delay (fetch to PHP backend)
    statusEl.classList.remove('show');
    setTimeout(() => {
      const taken = takenList.includes(value.toLowerCase());
      statusEl.classList.add('show');
      if (taken) {
        statusEl.classList.add('invalid');
        statusEl.classList.remove('valid');
        statusEl.innerHTML = '<i class="bi bi-x-circle-fill"></i>';
        showError(inputEl, errEl, `This ${label} is already taken.`);
      } else {
        statusEl.classList.add('valid');
        statusEl.classList.remove('invalid');
        statusEl.innerHTML = '<i class="bi bi-check-circle-fill"></i>';
        markValid(inputEl, errEl);
      }
    }, 400);
  }

  regEmail.addEventListener('input', () => {
    clearError(regEmail, regEmailErr);
    const val = regEmail.value.trim();
    if (val && emailRegex.test(val)) {
      checkAvailability(val, takenEmails, emailStatus, regEmail, regEmailErr, 'email');
    } else {
      emailStatus.classList.remove('show');
    }
  });

  username.addEventListener('input', () => {
    clearError(username, usernameErr);
    const val = username.value.trim();
    if (val.length >= 3) {
      checkAvailability(val, takenUsernames, usernameStatus, username, usernameErr, 'username');
    } else {
      usernameStatus.classList.remove('show');
    }
  });

  // ----- Password strength meter -----
  const bars = [document.getElementById('bar1'), document.getElementById('bar2'), document.getElementById('bar3'), document.getElementById('bar4')];
  const strengthLabel = document.getElementById('strengthLabel');

  regPassword.addEventListener('input', () => {
    clearError(regPassword, regPasswordErr);
    const val = regPassword.value;
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/\d/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    bars.forEach(b => b.className = 'strength-bar');
    let label = 'Too short';
    let cls = '';

    if (val.length === 0) {
      label = 'Too short';
    } else if (score <= 1) {
      cls = 'weak'; label = 'Weak';
    } else if (score === 2) {
      cls = 'fair'; label = 'Fair';
    } else if (score === 3) {
      cls = 'good'; label = 'Good';
    } else {
      cls = 'strong'; label = 'Strong';
    }

    const fillCount = val.length === 0 ? 0 : score === 0 ? 1 : score;
    for (let i = 0; i < fillCount; i++) {
      if (bars[i]) bars[i].classList.add(cls);
    }
    strengthLabel.textContent = label;

    // Re-check confirm password match live
    if (confirmPassword.value) validateConfirmPassword();
  });

  // ----- Confirm password match check -----
  function validateConfirmPassword() {
    if (!confirmPassword.value) {
      clearError(confirmPassword, confirmPasswordErr);
      return null;
    }
    if (confirmPassword.value !== regPassword.value) {
      showError(confirmPassword, confirmPasswordErr, 'Passwords do not match.');
      return false;
    } else {
      markValid(confirmPassword, confirmPasswordErr);
      return true;
    }
  }
  confirmPassword.addEventListener('input', validateConfirmPassword);

  // Clear errors on input for simple fields
  [firstName, lastName].forEach(el => {
    el.addEventListener('input', () => {
      const errEl = el.id === 'firstName' ? firstNameErr : lastNameErr;
      if (el.value.trim().length >= 2) markValid(el, errEl);
      else clearError(el, errEl);
    });
  });
  role.addEventListener('change', () => clearError(role, roleErr));
  agreeTerms.addEventListener('change', () => {
    if (agreeTerms.checked) termsErr.classList.remove('show');
  });

  // ----- Form submit -----
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // First/Last name
    if (firstName.value.trim().length < 2) {
      showError(firstName, firstNameErr, 'Enter a valid first name.');
      valid = false;
    } else markValid(firstName, firstNameErr);

    if (lastName.value.trim().length < 2) {
      showError(lastName, lastNameErr, 'Enter a valid last name.');
      valid = false;
    } else markValid(lastName, lastNameErr);

    // Email
    const emailVal = regEmail.value.trim();
    if (!emailVal) {
      showError(regEmail, regEmailErr, 'Email address is required.');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      showError(regEmail, regEmailErr, 'Enter a valid email address.');
      valid = false;
    } else if (takenEmails.includes(emailVal.toLowerCase())) {
      showError(regEmail, regEmailErr, 'This email is already taken.');
      valid = false;
    }

    // Username
    const userVal = username.value.trim();
    if (!userVal) {
      showError(username, usernameErr, 'Username is required.');
      valid = false;
    } else if (userVal.length < 3) {
      showError(username, usernameErr, 'Username must be at least 3 characters.');
      valid = false;
    } else if (takenUsernames.includes(userVal.toLowerCase())) {
      showError(username, usernameErr, 'This username is already taken.');
      valid = false;
    }

    // Password
    const passVal = regPassword.value;
    if (!passVal) {
      showError(regPassword, regPasswordErr, 'Password is required.');
      valid = false;
    } else if (passVal.length < 8) {
      showError(regPassword, regPasswordErr, 'Password must be at least 8 characters.');
      valid = false;
    } else markValid(regPassword, regPasswordErr);

    // Confirm password
    if (!confirmPassword.value) {
      showError(confirmPassword, confirmPasswordErr, 'Please confirm your password.');
      valid = false;
    } else if (confirmPassword.value !== passVal) {
      showError(confirmPassword, confirmPasswordErr, 'Passwords do not match.');
      valid = false;
    } else markValid(confirmPassword, confirmPasswordErr);

    // Role
    if (!role.value) {
      showError(role, roleErr, 'Please select your role.');
      valid = false;
    } else clearError(role, roleErr);

    // Terms
    if (!agreeTerms.checked) {
      termsErr.textContent = 'You must agree to the terms to continue.';
      termsErr.classList.add('show');
      valid = false;
    } else {
      termsErr.classList.remove('show');
    }

    if (!valid) {
      registerForm.closest('.auth-card').classList.add('shake');
      setTimeout(() => registerForm.closest('.auth-card').classList.remove('shake'), 400);
      return;
    }

    // Simulate registration (AJAX-style POST to PHP backend)
    const btn = document.getElementById('registerBtn');
    btn.querySelector('.btn-text').classList.add('d-none');
    btn.querySelector('.btn-loader').classList.remove('d-none');
    btn.disabled = true;

    setTimeout(() => {
      btn.querySelector('.btn-loader').classList.add('d-none');
      btn.querySelector('.btn-text').classList.remove('d-none');
      btn.disabled = false;
      document.getElementById('registerSuccess').classList.remove('d-none');
      registerForm.reset();

      // Reset all visual states
      [firstName, lastName, regEmail, username, regPassword, confirmPassword, role].forEach(el => {
        el.classList.remove('is-valid', 'is-invalid');
      });
      emailStatus.classList.remove('show');
      usernameStatus.classList.remove('show');
      bars.forEach(b => b.className = 'strength-bar');
      strengthLabel.textContent = 'Too short';

      setTimeout(() => {
        document.getElementById('registerSuccess').classList.add('d-none');
      }, 4000);
    }, 1300);
  });
}
