// ============================================================
// admin-login.js — 管理者ログイン画面のロジック
// ============================================================

setupTogglePassword('adminPassword', 'togglePw');

// IDを保存する（前回の値を復元）
const savedId = localStorage.getItem('savedAdminId');
if (savedId) {
  document.getElementById('adminId').value = savedId;
  document.getElementById('rememberMe').checked = true;
}

document.getElementById('adminId').addEventListener('input',       () => clearFieldError('adminId'));
document.getElementById('adminPassword').addEventListener('input', () => clearFieldError('adminPassword'));

document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('loginError').style.display = 'none';

  const id = document.getElementById('adminId').value.trim();
  const pw = document.getElementById('adminPassword').value;
  let valid = true;

  if (!id) { showFieldError('adminId', '管理者IDを入力してください'); valid = false; }
  else clearFieldError('adminId');

  if (!pw) { showFieldError('adminPassword', 'パスワードを入力してください'); valid = false; }
  else clearFieldError('adminPassword');

  if (!valid) return;

  document.getElementById('submitBtn').disabled      = true;
  document.getElementById('btnText').style.display   = 'none';
  document.getElementById('btnLoader').style.display = 'inline';

  // ============================================================
  // TEST MODE
  // ============================================================
  setTimeout(() => {
    if (id === 'ADMIN01' && pw === 'admin1234') {
      if (document.getElementById('rememberMe').checked) {
        localStorage.setItem('savedAdminId', id);
      } else {
        localStorage.removeItem('savedAdminId');
      }
      localStorage.setItem('token',        'admin-test-token');
      localStorage.setItem('role',         'ADMIN');
      localStorage.setItem('employeeName', 'システム管理部 admin');
      localStorage.setItem('employeeId',   '99');
      window.location.href = 'admin-dashboard.html';
    } else {
      document.getElementById('loginError').style.display = 'block';
      document.getElementById('submitBtn').disabled      = false;
      document.getElementById('btnText').style.display   = 'inline';
      document.getElementById('btnLoader').style.display = 'none';
    }
  }, 600);

  // ============================================================
  // 本番用コード（Backendができたらコメントを外す・TEST MODEを削除）
  // ============================================================
  // fetch('/api/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ employeeId: id, password: pw })
  // })
  // .then(res => res.json())
  // .then(data => {
  //   if (data.token && data.role === 'ADMIN') {
  //     if (document.getElementById('rememberMe').checked) {
  //       localStorage.setItem('savedAdminId', id);
  //     } else {
  //       localStorage.removeItem('savedAdminId');
  //     }
  //     localStorage.setItem('token',        data.token);
  //     localStorage.setItem('role',         data.role);
  //     localStorage.setItem('employeeName', data.employeeName);
  //     localStorage.setItem('employeeId',   data.employeeId);
  //     window.location.href = 'admin-dashboard.html';
  //   } else {
  //     document.getElementById('loginError').style.display = 'block';
  //   }
  // })
  // .catch(() => {
  //   document.getElementById('loginError').textContent = 'サーバーエラーが発生しました';
  //   document.getElementById('loginError').style.display = 'block';
  // })
  // .finally(() => {
  //   document.getElementById('submitBtn').disabled      = false;
  //   document.getElementById('btnText').style.display   = 'inline';
  //   document.getElementById('btnLoader').style.display = 'none';
  // });
});

document.getElementById('forgotLink').addEventListener('click', () => {
  alert('システム管理者にご連絡ください。');
});
