// ============================================================
// anpi-register.js — 安否登録画面（助けが必要 / 無事）
// ============================================================

checkAuth();
setHeaderUser();

document.getElementById('needHelpBtn').addEventListener('click', () => {
  window.location.href = 'need-help.html';
});

document.getElementById('safeBtn').addEventListener('click', () => {
  // ============================================================
  // TEST MODE: sessionStorageに保存して完了画面へ
  // ============================================================
  sessionStorage.setItem('anpiResult', JSON.stringify({
    status:      'safe',
    statusLabel: '無事（I\'m Safe）',
    registeredAt: new Date().toLocaleString('ja-JP')
  }));
  window.location.href = 'anpi-complete.html';

  // ============================================================
  // 本番用コード（Backendができたらコメントを外す・TEST MODEを削除）
  // ============================================================
  // apiFetch('/api/anpi', {
  //   method: 'POST',
  //   body: JSON.stringify({ status: 'safe', comment: '' })
  // })
  // .then(res => { if (res && res.ok) window.location.href = 'anpi-complete.html'; })
  // .catch(() => alert('エラーが発生しました'));
});
