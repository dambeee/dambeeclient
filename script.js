(function () {
  const toast = document.getElementById('toast');
  const copyBtn = document.getElementById('copyHashBtn');
  const downloadBtns = document.querySelectorAll('[data-download-btn]');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('visible');
    }, 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const hash = copyBtn.getAttribute('data-hash') || '';
      if (!hash) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hash).then(function () {
          showToast('SHA-256 скопирован');
        }).catch(function () {
          showToast('Не удалось скопировать');
        });
      } else {
        showToast('SHA-256: ' + hash.slice(0, 12) + '...');
      }
    });
  }

  downloadBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      showToast('Загрузка DambeeLoader.exe началась...');
    });
  });
})();
