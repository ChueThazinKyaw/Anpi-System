// ============================================================
// admin-anpi-list.js — 社員安否一覧のロジック
// ============================================================

checkAdmin();
setHeaderUser();

function logout() {
  localStorage.clear();
  window.location.href = '../index.html';
}

const PAGE_SIZE = 8;
let currentPage  = 1;
let filteredData = [...MOCK_ANPI];

// ===== テーブル描画 =====
function renderTable() {
  const start = (currentPage - 1) * PAGE_SIZE;
  const page  = filteredData.slice(start, start + PAGE_SIZE);
  const tbody = document.getElementById('anpiTableBody');

  if (!page.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:#6B7280;">データがありません</td></tr>';
    renderPagination();
    return;
  }

  tbody.innerHTML = page.map(r => `
    <tr>
      <td>${r.employeeId}</td>
      <td style="font-weight:600;">${r.name}</td>
      <td>${r.dept}</td>
      <td>${statusBadge(r.status)}</td>
      <td style="color:#6B7280; font-size:0.82rem;">${r.time || '—'}</td>
      <td><a class="detail-arrow" href="admin-help-detail.html">›</a></td>
    </tr>
  `).join('');

  renderPagination();
}

// ===== ページネーション =====
function renderPagination() {
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const container  = document.getElementById('pageBtns');
  document.getElementById('pageInfo').textContent = `${filteredData.length}件中 ${PAGE_SIZE}件 / ページ`;
  container.innerHTML = '';

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className   = 'page-btn' + (i === currentPage ? ' active' : '');
    btn.textContent = i;
    btn.addEventListener('click', () => { currentPage = i; renderTable(); });
    container.appendChild(btn);
  }
}

// ===== フィルター =====
function applyFilter() {
  const dept       = document.getElementById('filterDept').value;
  const status     = document.getElementById('filterStatus').value;
  const urgency    = document.getElementById('filterUrgency').value;
  const keyword    = document.getElementById('filterKeyword').value.trim().toLowerCase();
  const onlyUnknown = document.getElementById('showUnknown').checked;

  filteredData = MOCK_ANPI.filter(r => {
    if (dept        && r.dept    !== dept)    return false;
    if (status      && r.status  !== status)  return false;
    if (urgency     && r.urgency !== urgency) return false;
    if (onlyUnknown && r.status  !== 'unknown') return false;
    if (keyword && !r.name.includes(keyword) && !r.employeeId.toLowerCase().includes(keyword)) return false;
    return true;
  });

  currentPage = 1;
  renderTable();

  // ============================================================
  // 本番用コード（Backendができたらコメントを外す・MOCK_ANPIを削除）
  // ============================================================
  // const params = new URLSearchParams({ dept, status, urgency, keyword });
  // apiFetch(`/api/anpi/list?${params}`)
  //   .then(res => res.json())
  //   .then(data => { filteredData = data; currentPage = 1; renderTable(); });
}

function resetFilter() {
  document.getElementById('filterDept').value    = '';
  document.getElementById('filterStatus').value  = '';
  document.getElementById('filterUrgency').value = '';
  document.getElementById('filterKeyword').value = '';
  document.getElementById('showUnknown').checked = false;
  filteredData = [...MOCK_ANPI];
  currentPage  = 1;
  renderTable();
}

// ===== CSV出力 =====
function exportCSV() {
  const headers = ['社員ID', '名前', '部署', '安否状況', '緊急度', '登録時間', 'コメント'];
  const rows    = filteredData.map(r => [
    r.employeeId, r.name, r.dept,
    r.status, r.urgency || '', r.time || '', r.comment || ''
  ]);
  downloadCSV(headers, rows, `安否一覧_${new Date().toISOString().slice(0,10)}.csv`);
}

// ===== 初期表示 =====
renderTable();
