// ============================================================
// common.js — 全ページ共通の関数
// ============================================================

// ===== 認証チェック =====
// ページ読み込み時にtokenがなければLoginへ戻す
function checkAuth() {
  if (!localStorage.getItem('token')) {
    window.location.href = getLoginPath();
  }
}

// ===== Admin権限チェック =====
function checkAdmin() {
  checkAuth();
  if (localStorage.getItem('role') !== 'ADMIN') {
    window.location.href = getBasePath() + 'pages/anpi-register.html';
  }
}

// ===== ログアウト =====
function logout() {
  localStorage.clear();
  window.location.href = getLoginPath();
}

// ===== パスの解決（index.htmlとpages/配下で異なる）=====
function getLoginPath() {
  // pages/ の中にいるか判定
  return location.pathname.includes('/pages/') ? '../index.html' : 'index.html';
}
function getBasePath() {
  return location.pathname.includes('/pages/') ? '../' : '';
}

// ===== ユーザー名をヘッダーに表示 =====
function setHeaderUser() {
  const el = document.getElementById('headerUserName') || document.getElementById('adminName');
  if (el) el.textContent = localStorage.getItem('employeeName') || '';
}

// ===== API Fetch（JWTトークン付き）=====
async function apiFetch(url, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...(options.headers || {})
    }
  });
  if (res.status === 401) { logout(); return null; }
  return res;
}

// ===== ステータスバッジ =====
function statusBadge(status) {
  const map = {
    safe:    '<span class="badge badge-safe">✅ 無事</span>',
    help:    '<span class="badge badge-help">🚨 助けが必要</span>',
    unknown: '<span class="badge badge-unknown">❓ 未回答</span>'
  };
  return map[status] || map['unknown'];
}

// ===== 緊急度バッジ =====
function urgencyBadge(urgency) {
  if (!urgency) return '—';
  const map = {
    high: '<span class="badge badge-high">高</span>',
    mid:  '<span class="badge badge-mid">中</span>',
    low:  '<span class="badge badge-low">低</span>'
  };
  return map[urgency] || '—';
}

// ===== 日時フォーマット =====
function formatDate(isoString) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleString('ja-JP', {
    year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit'
  });
}

// ===== CSV ダウンロード =====
function downloadCSV(headers, rows, filename) {
  const csv = [headers, ...rows]
    .map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const a = Object.assign(document.createElement('a'), {
    href: URL.createObjectURL(blob),
    download: filename || `export_${new Date().toISOString().slice(0,10)}.csv`
  });
  a.click();
  URL.revokeObjectURL(a.href);
}

// ===== バリデーション ヘルパー =====
function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errEl = document.getElementById(fieldId + '-error');
  if (input) input.classList.add('error');
  if (errEl) errEl.textContent = message;
}

function clearFieldError(fieldId) {
  const input = document.getElementById(fieldId);
  const errEl = document.getElementById(fieldId + '-error');
  if (input) input.classList.remove('error');
  if (errEl) errEl.textContent = '';
}

// ===== パスワードバリデーション（8文字以上・英数字混合）=====
function validatePassword(pw) {
  return /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/.test(pw);
}

// ===== パスワード表示切り替え =====
function setupTogglePassword(inputId, btnId) {
  const btn = document.getElementById(btnId);
  const pw  = document.getElementById(inputId);
  if (!btn || !pw) return;
  btn.addEventListener('click', () => {
    pw.type = pw.type === 'password' ? 'text' : 'password';
    btn.textContent = pw.type === 'password' ? '👁' : '🙈';
  });
}

// ===== TEST MODE: ユーザーデータ =====
const TEST_USERS = [
  { employeeId:'EMP001',  password:'test1234',  role:'USER',  employeeName:'山田 太郎',       id:'1'  },
  { employeeId:'ADMIN01', password:'admin1234', role:'ADMIN', employeeName:'システム管理部 admin', id:'99' }
];

// ===== TEST MODE: 安否データ =====
const MOCK_ANPI = [
  { id:1,  employeeId:'E12347', name:'田中 一郎',   dept:'総務部',         status:'help',    urgency:'high', comment:'家が倒壊しており、身動きが取れません。',  time:'2025/05/20 09:41' },
  { id:2,  employeeId:'E12346', name:'鈴木 花子',   dept:'営業部',         status:'help',    urgency:'mid',  comment:'軽傷ですが移動が困難です。',               time:'2025/05/20 09:35' },
  { id:3,  employeeId:'E12345', name:'山田 太郎',   dept:'システム開発部', status:'safe',    urgency:null,   comment:'自宅にいます。出社可能です。',             time:'2025/05/20 09:30' },
  { id:4,  employeeId:'E12344', name:'伊藤 美咲',   dept:'人事部',         status:'safe',    urgency:null,   comment:'',                                        time:'2025/05/20 09:28' },
  { id:5,  employeeId:'E12343', name:'佐藤 次郎',   dept:'営業部',         status:'safe',    urgency:null,   comment:'',                                        time:'2025/05/20 09:27' },
  { id:6,  employeeId:'E12342', name:'中村 健一',   dept:'総務部',         status:'unknown', urgency:null,   comment:'',                                        time:null               },
  { id:7,  employeeId:'E12341', name:'高橋 優子',   dept:'システム開発部', status:'safe',    urgency:null,   comment:'',                                        time:'2025/05/20 09:20' },
  { id:8,  employeeId:'E12340', name:'渡辺 翔',     dept:'営業部',         status:'safe',    urgency:null,   comment:'',                                        time:'2025/05/20 09:18' },
  { id:9,  employeeId:'E12339', name:'小林 あおい', dept:'人事部',         status:'unknown', urgency:null,   comment:'',                                        time:null               },
  { id:10, employeeId:'E12338', name:'加藤 誠',     dept:'システム開発部', status:'help',    urgency:'low',  comment:'しばらくは大丈夫ですが足をけがしました。', time:'2025/05/20 09:10' },
];

// ============================================================
// THEME TOGGLE — Dark / Light Mode
// ============================================================

// ページ読み込み時にthemeを復元
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  // toggleボタンがあれば更新
  window.addEventListener('DOMContentLoaded', updateToggleBtn);
})();

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateToggleBtn();
}

function updateToggleBtn() {
  const btn   = document.getElementById('themeToggle');
  const theme = document.documentElement.getAttribute('data-theme');
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? '☀️ Light Mode'
    : '🌙 Dark Mode';
}
