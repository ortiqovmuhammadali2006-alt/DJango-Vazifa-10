document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('loginForm');
  var username = document.getElementById('username');
  var password = document.getElementById('password');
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

  // --- Yordamchi funksiyalar ---
  function showError(inputEl, errorId, message) {
    inputEl.classList.add('is-invalid');
    document.getElementById(errorId).textContent = message;
  }

  function clearError(inputEl, errorId) {
    inputEl.classList.remove('is-invalid');
    document.getElementById(errorId).textContent = '';
  }

  // --- Yozayotganda xatoni tozalash ---
  username.addEventListener('input', function () {
    if (this.value.trim().length > 0) clearError(this, 'usernameError');
  });

  password.addEventListener('input', function () {
    if (this.value.length > 0) clearError(this, 'passwordError');
  });

  // --- Submit validatsiya ---
  form.addEventListener('submit', function (e) {
    var valid = true;

    if (!username.value.trim()) {
      showError(username, 'usernameError', "Foydalanuvchi nomini kiriting");
      valid = false;
    }

    if (!password.value) {
      showError(password, 'passwordError', "Parolni kiriting");
      valid = false;
    }

    if (!valid) {
      e.preventDefault();
      var firstError = form.querySelector('.is-invalid');
      if (firstError) firstError.focus();
    } else {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').textContent = "Tekshirilmoqda...";
      submitBtn.querySelector('.btn-icon').textContent = "⏳";
    }
  });

});