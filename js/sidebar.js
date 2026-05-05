// ============================================================
// sidebar.js — 共通サイドバー HTML を生成
// activePage: 現在のページ名
// ============================================================
function renderSidebar(activePage) {
  const navItems = [
    { id: 'dashboard',    href: 'admin-dashboard.html',   label: 'ダッシュボード',         icon: '🏠', badge: null },
    { id: 'anpi-list',   href: 'admin-anpi-list.html',   label: '社員安否一覧',            icon: null, badge: 2   },
    { id: 'help-list',   href: 'admin-help-list.html',   label: '助けが必要な一覧',         icon: null, badge: 3   },
    { id: 'notify',      href: 'admin-notify.html',      label: '通知送信',               icon: null, badge: null },
    { id: 'csv',         href: 'admin-csv.html',         label: 'CSVエクスポート',          icon: null, badge: null },
    { id: 'delete',      href: 'admin-delete.html',      label: 'データ削除（クリーンアップ）', icon: null, badge: null },
    { id: 'employee',    href: 'admin-employee.html',    label: '社員管理',               icon: null, badge: null },
    { id: 'settings',    href: '#',                      label: 'システム設定',            icon: null, badge: null },
    { id: 'admin-settings', href: '#',                   label: '管理者設定',             icon: null, badge: null },
  ];

  const navHTML = navItems.map(item => {
    const isActive = item.id === activePage;
    const badge    = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
    const icon     = item.icon  ? `<span class="nav-icon">${item.icon}</span> ` : '';
    return `<a class="nav-item ${isActive ? 'active' : ''}" href="${item.href}">${icon}${item.label}${badge}</a>`;
  }).join('');

  return `
    <aside class="admin-sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">🛡️</div>
        <h2>災害安否報告システム</h2>
        <p>管理者パネル</p>
      </div>
      <nav class="sidebar-nav">${navHTML}</nav>
      <div class="sidebar-footer">
        <a class="nav-item" href="#" onclick="logout()">🚪 ログアウト</a>
      </div>
    </aside>
  `;
}
