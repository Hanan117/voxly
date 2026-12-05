
    (function () {
      const pwInput = document.getElementById('reg-password');
      const pwBtn = document.getElementById('toggle-reg-pw');
      const pwIcon = document.getElementById('toggle-reg-pw-icon');
      pwBtn.addEventListener('click', function () {
        const isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        pwIcon.textContent = isPw ? 'visibility_off' : 'visibility';
        pwBtn.setAttribute('aria-label', isPw ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      });
    })();
  