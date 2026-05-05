// ============================================================
// admin-dashboard.js — 管理者ダッシュボード
// ============================================================

checkAdmin();
setHeaderUser();

function logout() {
  localStorage.clear();
  window.location.href = '../index.html';
}

// ============================================================
// TEST MODE: MOCK_ANPIからStats計算して表示
// ============================================================
(function loadDashboard() {
  const total   = MOCK_ANPI.length;
  const safe    = MOCK_ANPI.filter(r => r.status === 'safe').length;
  const unknown = MOCK_ANPI.filter(r => r.status === 'unknown').length;
  const help    = MOCK_ANPI.filter(r => r.status === 'help').length;
  const high    = MOCK_ANPI.filter(r => r.urgency === 'high').length;

  document.getElementById('statTotal').textContent   = total;
  document.getElementById('statSafe').textContent    = safe;
  document.getElementById('statUnknown').textContent = unknown;
  document.getElementById('statHelp').textContent    = help;
  document.getElementById('statHigh').textContent    = high;
  document.getElementById('statSafePct').textContent = `(${Math.round(safe/total*100)}%)`;

  if (document.getElementById('unknownBadge')) document.getElementById('unknownBadge').textContent = unknown;
  if (document.getElementById('helpBadge'))    document.getElementById('helpBadge').textContent    = help;

  // 部署別テーブル
  const depts = [...new Set(MOCK_ANPI.map(r => r.dept))];
  const tbody = document.getElementById('deptTable');
  tbody.innerHTML = depts.map(dept => {
    const rows  = MOCK_ANPI.filter(r => r.dept === dept);
    const dSafe = rows.filter(r => r.status === 'safe').length;
    const dUnk  = rows.filter(r => r.status === 'unknown').length;
    const dHelp = rows.filter(r => r.status === 'help').length;
    return `<tr>
      <td>${dept}</td>
      <td>${rows.length}</td>
      <td class="green">${dSafe}</td>
      <td class="orange">${dUnk}</td>
      <td class="red">${dHelp}</td>
    </tr>`;
  }).join('') + `<tr style="font-weight:700;background:#F8FAFC;">
    <td>合計</td><td>${total}</td><td class="green">${safe}</td><td class="orange">${unknown}</td><td class="red">${help}</td>
  </tr>`;

  // 助けが必要リスト
  const helpList = document.getElementById('helpList');
  const helpData = MOCK_ANPI.filter(r => r.status === 'help');
  helpList.innerHTML = helpData.map(r => `
    <div class="help-item">
      <div class="help-dot ${r.urgency}"></div>
      <div>
        <div class="name">${r.name}</div>
        <div class="dept">${r.dept} · ${r.employeeId}</div>
      </div>
      <div class="time">${r.time ? r.time.slice(-5) : '—'}</div>
    </div>
  `).join('');
})();

// ============================================================
// 本番用コード（Backendができたらコメントを外す・TEST MODEを削除）
// ============================================================
// async function loadDashboard() {
//   const res  = await apiFetch('/api/dashboard/stats');
//   if (!res || !res.ok) return;
//   const data = await res.json();
//   document.getElementById('statTotal').textContent   = data.total;
//   document.getElementById('statSafe').textContent    = data.safe;
//   document.getElementById('statUnknown').textContent = data.unknown;
//   document.getElementById('statHelp').textContent    = data.help;
//   document.getElementById('statHigh').textContent    = data.high;
//   document.getElementById('statSafePct').textContent = `(${Math.round(data.safe/data.total*100)}%)`;
// }
// loadDashboard();
