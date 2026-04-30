async function login() {
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;
  let btn = document.getElementById("btnLogin");

  if (!email || !senha) {
    showToast("Preencha todos os campos!", "error");
    return;
  }
  
  if (!validateEmail(email)) {
    showToast("E-mail inválido!", "error");
    return;
  }

  btn.classList.add("btn-loading");
  btn.disabled = true;

  try {
    let user = JSON.parse(localStorage.getItem(email));
    
    if (!user) {
      showToast("❌ E-mail não encontrado!", "error");
      return;
    }
    
    let senhaValida;
    if (user.senha && user.senha.length === 64) {
      const hash = await hashPassword(senha);
      senhaValida = user.senha === hash;
    } else {
      senhaValida = user.senha === senha;
      if (senhaValida) {
        user.senha = await hashPassword(senha);
        localStorage.setItem(email, JSON.stringify(user));
      }
    }

    if (senhaValida) {
      localStorage.setItem("logado", email);
      showToast(`✅ Bem-vindo, ${email}!`, "success");
      
      setTimeout(() => {
        if (email === "admin@colmeia.com") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "index.html";
        }
      }, 500);
    } else {
      showToast("❌ Senha incorreta!", "error");
    }
  } finally {
    btn.classList.remove("btn-loading");
    btn.disabled = false;
  }
}

async function cadastrar() {
  let email = document.getElementById("novoEmail").value;
  let senha = document.getElementById("novaSenha").value;
  let btn = document.getElementById("btnCadastrar");

  if (!email || !senha) {
    showToast("Preencha todos os campos!", "error");
    return;
  }
  
  if (!validateEmail(email)) {
    showToast("E-mail inválido!", "error");
    return;
  }
  
  if (senha.length < 6) {
    showToast("A senha deve ter no mínimo 6 caracteres!", "error");
    return;
  }

  if (localStorage.getItem(email)) {
    showToast("E-mail já cadastrado!", "error");
    return;
  }

  btn.classList.add("btn-loading");
  btn.disabled = true;

  try {
    const hashedPassword = await hashPassword(senha);
    const userData = { senha: hashedPassword, pontos: 0, dataCadastro: new Date().toISOString() };
    localStorage.setItem(email, JSON.stringify(userData));
    showToast("✅ Cadastro realizado com sucesso!", "success");
    setTimeout(() => window.location.href = "login.html", 500);
  } finally {
    btn.classList.remove("btn-loading");
    btn.disabled = false;
  }
}

function logout() {
  showConfirmModal("Deseja realmente sair?", () => {
    localStorage.removeItem("logado");
    showToast("👋 Até logo!", "success");
    setTimeout(() => window.location.href = "login.html", 500);
  });
}

function checkAuth() {
  const logado = localStorage.getItem("logado");
  const publicPages = ['login.html', 'cadastro.html'];
  const currentPage = window.location.pathname.split('/').pop();
  if (!logado && !publicPages.includes(currentPage)) {
    window.location.href = "login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  checkAuth();
});