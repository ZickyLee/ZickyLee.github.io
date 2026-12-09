const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

document.querySelector('.copy-email').addEventListener('click', async () => {
  await copyText('zickylee@163.com');
  showToast('Email address copied');
});

// Each entry carries its own citation in data-cite, so adding a card never touches this file
document.querySelectorAll('.copy-citation').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await copyText(btn.dataset.cite);
    showToast('Citation copied');
  });
});
