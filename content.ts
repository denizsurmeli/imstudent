function checkAndLogin(): void {
  const usernameInput = document.getElementById('rcmloginuser') as HTMLInputElement;
  const passwordInput = document.getElementById('rcmloginpwd') as HTMLInputElement;
  const loginHostSelect = document.getElementById('rcmloginhost') as HTMLSelectElement;
  const loginButton = document.getElementById('rcmloginsubmit') as HTMLButtonElement;

  if (!usernameInput || !passwordInput || !loginHostSelect || !loginButton) {
    setTimeout(checkAndLogin, 100);
    return;
  }

  if (usernameInput.value.trim() && passwordInput.value.trim()) {
    const bogaziciOption = Array.from(loginHostSelect.options).find(
      opt => opt.value.includes('std.bogazici.edu.tr')
    );

    if (bogaziciOption) {
      loginHostSelect.value = bogaziciOption.value;
    }

    loginButton.click();
    return;
  }

  setTimeout(checkAndLogin, 100);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(checkAndLogin, 500));
} else {
  setTimeout(checkAndLogin, 500);
}

window.addEventListener('load', () => setTimeout(checkAndLogin, 500));

