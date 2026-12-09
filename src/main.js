const toast = document.querySelector('.toast');
let toastTimer;

const citation = 'QIU Yubo, LI Ziqi, YUAN Chaoxuan, ZHOU Zijian, HU Wandi, HU Wei. Power Side-channel Leakage Assessment and Chosen-ciphertext Attack on the Decoding Function of Kyber[J]. Journal of Electronics & Information Technology, 2026, 48(6): 2641-2654. doi: 10.11999/JEIT251243';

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

document.querySelector('.copy-citation').addEventListener('click', async () => {
  await copyText(citation);
  showToast('Citation copied');
});
