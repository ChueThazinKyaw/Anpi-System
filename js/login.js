// ============================================================
// login.js — ユーザーログイン画面のロジック
// ============================================================

setupTogglePassword('password', 'togglePw');

// リアルタイムバリデーション
document.getElementById('employeeId').addEventListener('input', () => clearFieldError('employeeId'));
document.getElementById('password').addEventListener('input',   () => clearFieldError('password'));

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('loginError').style.display = 'none';

  const eId = document.getElementById('employeeId').value.trim();
  const pw  = document.getElementById('password').value;
  let valid = true;

  if (!eId) {
    showFieldError('employeeId', '社員IDを入力してください');
    valid = false;
  } else { clearFieldError('employeeId'); }

  if (!pw) {
    showFieldError('password', 'パスワードを入力してください');
    valid = false;
  } else if (!validatePassword(pw)) {
    showFieldError('password', '8文字以上、英字と数字を含めてください');
    valid = false;
  } else { clearFieldError('password'); }

  if (!valid) return;

  // ローディング
  document.getElementById('submitBtn').disabled      = true;
  document.getElementById('btnText').style.display   = 'none';
  document.getElementById('btnLoader').style.display = 'inline';

  // ============================================================
  // TEST MODE
  // ============================================================
  setTimeout(() => {
    const user = TEST_USERS.find(u => u.employeeId === eId && u.password === pw);
    if (user) {
      localStorage.setItem('token',        'test-token');
      localStorage.setItem('role',         user.role);
      localStorage.setItem('employeeName', user.employeeName);
      localStorage.setItem('employeeId',   user.id);
      window.location.href = user.role === 'ADMIN'
        ? 'pages/admin-dashboard.html'
        : 'pages/anpi-register.html';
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
  //   body: JSON.stringify({ employeeId: eId, password: pw })
  // })
  // .then(res => res.json())
  // .then(data => {
  //   if (data.token) {
  //     localStorage.setItem('token',        data.token);
  //     localStorage.setItem('role',         data.role);
  //     localStorage.setItem('employeeName', data.employeeName);
  //     localStorage.setItem('employeeId',   data.employeeId);
  //     window.location.href = data.role === 'ADMIN'
  //       ? 'pages/admin-dashboard.html'
  //       : 'pages/anpi-register.html';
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

// パスワードリセット
document.getElementById('forgotLink').addEventListener('click', () => {
  document.getElementById('resetPopup').classList.toggle('show');
});

document.getElementById('sendResetBtn').addEventListener('click', () => {
  const email = document.getElementById('resetEmail').value.trim();
  if (!email) return;
  document.getElementById('sendResetBtn').style.display = 'none';
  document.getElementById('sentMsg').classList.add('show');
  // 本番: POST /api/password-reset { email }
});
