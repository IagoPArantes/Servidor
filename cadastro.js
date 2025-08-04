document.getElementById('cadastroForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmarSenha').value;

  if (senha !== confirmarSenha) {
    alert('As senhas não coincidem!');
    return;
  }else {
    alert('Cadastro realizado com sucesso!')
  }

  fetch('/api/cadastro', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, senha })
  })
  .then(response => response.json())
  .then(data => {
    if (data.sucesso) {
      window.location.href = 'login.html';
    } else {
      alert(data.erro || 'Erro ao cadastrar');
    }
  });
});
