// login.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, senha })
  })
  .then(response => response.json())
  .then(data => {
    if (data.sucesso) {
      // Redireciona para o dashboard após login bem-sucedido
      window.location.href = 'dashboard.html';
    } else {
      alert('Usuário ou senha inválidos');
    }
  });
});

