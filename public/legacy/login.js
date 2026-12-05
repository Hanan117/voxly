
    (function () {
      const pwInput = document.getElementById('login-password');
      const pwBtn = document.getElementById('toggle-pw');
      const pwIcon = document.getElementById('toggle-pw-icon');
      pwBtn.addEventListener('click', function () {
        const isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        pwIcon.textContent = isPw ? 'visibility_off' : 'visibility';
        pwBtn.setAttribute('aria-label', isPw ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      });
    })();
  