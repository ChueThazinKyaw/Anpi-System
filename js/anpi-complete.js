// ============================================================
// anpi-complete.js — 登録完了画面
// ============================================================

checkAuth();

// sessionStorageから結果を取得して表示
const result = JSON.parse(sessionStorage.getItem('anpiResult') || '{}');

document.getElementById('summaryStatus').textContent = result.statusLabel || '—';
document.getElementById('summaryTime').textContent   = result.registeredAt || '—';

// 助けが必要の場合：緊急度とコメントを表示
if (result.urgency) {
  document.getElementById('successCircle').style.background = '#DC2626';
  document.getElementById('urgencyRow').style.display       = 'flex';
  document.getElementById('summaryUrgency').textContent     = result.urgencyLabel || '—';
}

if (result.comment) {
  document.getElementById('commentRow').style.display   = 'flex';
  document.getElementById('summaryComment').textContent = result.comment;
}

document.getElementById('backBtn').addEventListener('click', () => {
  window.location.href = 'anpi-register.html';
});
