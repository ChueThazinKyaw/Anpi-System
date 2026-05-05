// ============================================================
// need-help.js — 助けが必要フォームのロジック
// ============================================================

checkAuth();
setHeaderUser();

// ===== 緊急度ラジオ切り替え =====
const levels = ['high', 'mid', 'low'];

levels.forEach(level => {
  document.getElementById('opt-' + level).addEventListener('click', () => {
    levels.forEach(l => {
      document.getElementById('opt-' + l).classList.remove('selected');
      const dot = document.getElementById('dot-' + l);
      dot.classList.remove('selected-dot');
      dot.innerHTML = '';
    });
    document.getElementById('opt-' + level).classList.add('selected');
    const dot = document.getElementById('dot-' + level);
    dot.classList.add('selected-dot');
    clearFieldError('urgency');
  });
});

// ===== 文字数カウント =====
document.getElementById('detailComment').addEventListener('input', function () {
  document.getElementById('charCount').textContent = this.value.length;
});

// ===== 写真プレビュー =====
document.getElementById('photoArea').addEventListener('click', () => {
  document.getElementById('photoInput').click();
});

document.getElementById('photoInput').addEventListener('change', function () {
  const preview = document.getElementById('photoPreview');
  preview.innerHTML = '';
  Array.from(this.files).slice(0, 5).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.style.cssText = 'width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid #E5E7EB;';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
});

// ===== フォーム送信 =====
document.getElementById('needHelpForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const urgency = document.querySelector('input[name=urgency]:checked')?.value;
  const comment = document.getElementById('detailComment').value.trim();

  if (!urgency) {
    showFieldError('urgency', '緊急度を選択してください');
    return;
  }

  // ============================================================
  // TEST MODE
  // ============================================================
  const labelMap = { high: '緊急（高）', mid: '中', low: '低' };
  sessionStorage.setItem('anpiResult', JSON.stringify({
    status:       'help',
    urgency:      urgency,
    urgencyLabel: labelMap[urgency],
    comment:      comment,
    statusLabel:  '助けが必要（Need Help）',
    registeredAt: new Date().toLocaleString('ja-JP')
  }));
  window.location.href = 'anpi-complete.html';

  // ============================================================
  // 本番用コード（Backendができたらコメントを外す・TEST MODEを削除）
  // ============================================================
  // const formData = new FormData();
  // formData.append('status',  'help');
  // formData.append('urgency', urgency);
  // formData.append('comment', comment);
  // const photos = document.getElementById('photoInput').files;
  // Array.from(photos).slice(0, 5).forEach(f => formData.append('photos', f));
  // const token = localStorage.getItem('token');
  // fetch('/api/anpi', {
  //   method: 'POST',
  //   headers: { 'Authorization': `Bearer ${token}` },
  //   body: formData
  // })
  // .then(res => { if (res.ok) window.location.href = 'anpi-complete.html'; })
  // .catch(() => alert('エラーが発生しました'));
});
