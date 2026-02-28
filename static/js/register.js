document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('registerForm');
  var username = document.getElementById('username');
  var email = document.getElementById('email');
  var password1 = document.getElementById('password1');
  var password2 = document.getElementById('password2');
  var submitBtn = document.getElementById('submitBtn');

  // --- Toggle password ko'rinishi ---
  document.querySelectorAll('.toggle-pass').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = this.getAttribute('data-target');
      var input = document.getElementById(targetId);
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = '🙈';
      } else {
        input.type = 'password';
        this.textContent = '👁';
      }
    });
  });

  // --- Parol kuchliligi ---
  password1.addEventListener('input', function () {
    var val = this.value;
    var strengthBar = document.getElementById('strengthBar');
    var fill = document.getElementById('strengthFill');
    var label = document.getElementById('strengthLabel');

    if (val.length === 0) {
      strengthBar.classList.remove('visible');
      label.textContent = '';
      return;
    }

    strengthBar.classList.add('visible');

    var score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    var levels = [
      { pct: '20%', color: '#ef4444', text: 'Juda zaif' },
      { pct: '45%', color: '#f97316', text: 'Zaif' },
      { pct: '70%', color: '#eab308', text: "O'rtacha" },
      { pct: '100%', color: '#10b981', text: 'Kuchli 💪' },
    ];

    var level = levels[score - 1] || levels[0];
    fill.style.width = level.pct;
    fill.style.backgroundColor = level.color;
    label.textContent = level.text;
    label.style.color = level.color;

    // password2 ham tekshirish
    if (password2.value.length > 0) validatePassword2();
  });

  // --- Yordamchi funksiyalar ---
  function showError(inputEl, errorId, message) {
    inputEl.classList.add('is-invalid');
    inputEl.classList.remove('is-valid');
    document.getElementById(errorId).textContent = message;
  }

  function showValid(inputEl, errorId) {
    inputEl.classList.remove('is-invalid');
    inputEl.classList.add('is-valid');
    document.getElementById(errorId).textContent = '';
  }

  function clearState(inputEl, errorId) {
    inputEl.classList.remove('is-invalid', 'is-valid');
    document.getElementById(errorId).textContent = '';
  }

  // --- Real-time validatsiya ---
  username.addEventListener('input', function () {
    var val = this.value.trim();
    if (val.length === 0) return clearState(this, 'usernameError');
    if (val.length < 3) {
      showError(this, 'usernameError', "Kamida 3 ta belgi bo'lishi kerak");
    } else if (!/^[a-zA-Z0-9_]+$/.test(val)) {
      showError(this, 'usernameError', "Faqat harf, raqam va _ ishlatish mumkin");
    } else {
      showValid(this, 'usernameError');
    }
  });

  email.addEventListener('input', function () {
    var val = this.value.trim();
    if (val.length === 0) return clearState(this, 'emailError');
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      showError(this, 'emailError', "To'g'ri email kiriting");
    } else {
      showValid(this, 'emailError');
    }
  });

  password1.addEventListener('input', function () {
    var val = this.value;
    if (val.length === 0) return clearState(this, 'password1Error');
    if (val.length < 8) {
      showError(this, 'password1Error', "Kamida 8 ta belgi bo'lishi kerak");
    } else {
      showValid(this, 'password1Error');
    }
  });

  password2.addEventListener('input', validatePassword2);

  function validatePassword2() {
    var val = password2.value;
    if (val.length === 0) return clearState(password2, 'password2Error');
    if (val !== password1.value) {
      showError(password2, 'password2Error', "Parollar mos kelmadi");
    } else {
      showValid(password2, 'password2Error');
    }
  }

  // --- Submit validatsiya ---
  form.addEventListener('submit', function (e) {
    var valid = true;

    var uVal = username.value.trim();
    if (!uVal) {
      showError(username, 'usernameError', "Foydalanuvchi nomini kiriting");
      valid = false;
    } else if (uVal.length < 3) {
      showError(username, 'usernameError', "Kamida 3 ta belgi bo'lishi kerak");
      valid = false;
    }

    var eVal = email.value.trim();
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!eVal) {
      showError(email, 'emailError', "Emailni kiriting");
      valid = false;
    } else if (!emailRegex.test(eVal)) {
      showError(email, 'emailError', "To'g'ri email kiriting");
      valid = false;
    }

    var p1Val = password1.value;
    if (!p1Val) {
      showError(password1, 'password1Error', "Parolni kiriting");
      valid = false;
    } else if (p1Val.length < 8) {
      showError(password1, 'password1Error', "Kamida 8 ta belgi bo'lishi kerak");
      valid = false;
    }

    var p2Val = password2.value;
    if (!p2Val) {
      showError(password2, 'password2Error', "Parolni tasdiqlang");
      valid = false;
    } else if (p2Val !== p1Val) {
      showError(password2, 'password2Error', "Parollar mos kelmadi");
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
      var firstError = form.querySelector('.is-invalid');
      if (firstError) firstError.focus();
    } else {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = "Yuklanmoqda...";
      submitBtn.querySelector('.btn-icon').textContent = "⏳";
    }
  });

});