// ========== PRODUTOS ==========
let produtos = [
  { nome: "Trio Colmeia Kids", preco: 25.90, desc: "Carne 90g, queijo-cheddar. Acompanha batata frita", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071241_3Q51_iblob.webp", estoque: 20 },
  { nome: "Cheese Burger", preco: 24.00, desc: "Carne 120g, queijo mussarela, maionese da casa, alface, tomate", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071324_K825_iblob.webp", estoque: 15 },
  { nome: "Croc Chicken", preco: 25.00, desc: "Frango Empanado 120g, alface e maionese da casa", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071343_OFBV_iblob.webp", estoque: 18 },
  { nome: "Chicken", preco: 26.00, desc: "Frango 120g, queijo mussarela, bacon, cebola roxa, alface, tomate e maionese da casa", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/-1752290687487blob.webp", estoque: 12 },
  { nome: "Ultimate", preco: 27.90, desc: "Hambúrguer de 120g, queijo mussarela, bacon, cebola na manteiga, alface americana, tomate e maionese da casa.", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071345_MQHK_iblob.webp", estoque: 10 },
  { nome: "Italian Burger", preco: 29.00, desc: "Hambúrguer de 120g, queijo mussarela, bacon, cebola roxa, rúcula, pesto de manjericão, tomate e maionese da casa.", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071347_I354_iblob.webp", estoque: 8 },
  { nome: "Colméia Favorito", preco: 30.00, desc: "Hambúrguer de 160g, fusão cremosa de queijo cheddar e pedaços de bacon, cebola caramelizada no mel.", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071350_G8Y7_iblob.webp", estoque: 7 },
  { nome: "Classic Burger", preco: 29.90, desc: "Hambúrguer de 120g, queijo mussarela, bacon, picles, alface americana, tomate, ovo e molho barbecue.", categoria: "Hamburgueres", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071348_7Q43_iblob.webp", estoque: 9 },
  { nome: "Água sem gás", preco: 3.90, desc: "Água sem gás", categoria: "bebida", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071459_MEDY_iblob.webp", estoque: 50 },
  { nome: "Refrigerante lata 310ml", preco: 5.90, desc: "Coca-Cola, Fanta, Guaraná", categoria: "bebida", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071445_P31B_iblob_600.webp", estoque: 40 },
  { nome: "Milk Shake 300ml", preco: 17.90, desc: "Brownie, Ovomaltine, Paçoca, Sensação", categoria: "sobremesa", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071437_BMB1_iblob_600.webp", estoque: 10 },
  { nome: "Brownie Tradicional", preco: 5.90, desc: "Brownie", categoria: "sobremesa", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/-1755991565381blob.webp", estoque: 20 },
  { nome: "Batata frita cheddar e bacon 240g", preco: 17.90, desc: "crocância das batatas fritas douradas e o intenso sabor do queijo cheddar", categoria: "porções", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071430_T0BK_iblob.webp", estoque: 22 },
  { nome: "Anéis de Cebola Empanados", preco: 18.90, desc: "15 unidades de anéis de cebola empanados", categoria: "porções", img: "https://client-assets.anota.ai/produtos/681ce7516407e900124c1f3b/202505071428_20QI_iblob.webp", estoque: 15 }
];

let carrinho = [];
let desconto = 0;
let categoriaAtiva = "todos";
let termoBusca = "";
let cupomAplicado = null;
let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

const VALOR_MINIMO_PEDIDO = 25;
const FRETE = 5;

const CUPONS_VALIDOS = {
  "DESCONTO10": { tipo: "FIXO", valor: 10, desc: "R$10 de desconto" },
  "BEMVINDO5": { tipo: "FIXO", valor: 5, desc: "R$5 de desconto" },
  "COLMEIA15": { tipo: "PORCENTAGEM", valor: 15, desc: "15% de desconto" },
  "FRETEGRATIS": { tipo: "FRETE", valor: FRETE, desc: "Frete grátis" }
};

function carregarEstoque() {
  const estoqueSalvo = localStorage.getItem("estoque_produtos");
  if (estoqueSalvo) {
    const estoqueObj = JSON.parse(estoqueSalvo);
    produtos.forEach(produto => {
      if (estoqueObj[produto.nome] !== undefined) {
        produto.estoque = estoqueObj[produto.nome];
      }
    });
  }
}

function salvarEstoque() {
  const estoqueObj = {};
  produtos.forEach(produto => {
    estoqueObj[produto.nome] = produto.estoque;
  });
  localStorage.setItem("estoque_produtos", JSON.stringify(estoqueObj));
}

function verificarHorarioFuncionamento() {
  const now = new Date();
  const hora = now.getHours();
  const dia = now.getDay();
  
  let aberto = false;
  let mensagem = "";
  
  if (dia === 0) {
    aberto = hora >= 18 && hora < 23;
    mensagem = aberto ? "🟢 Aberto agora!" : "🔴 Fechado - Domingo 18h às 23h";
  } else if (dia === 6) {
    aberto = hora >= 18 && hora < 24;
    mensagem = aberto ? "🟢 Aberto agora!" : "🔴 Fechado - Sábado 18h às 00h";
  } else {
    aberto = hora >= 18 && hora < 23;
    mensagem = aberto ? "🟢 Aberto agora!" : "🔴 Fechado - Seg-Sex 18h às 23h";
  }
  
  const statusIndicator = document.getElementById("statusIndicator");
  const statusText = document.getElementById("statusText");
  
  if (statusIndicator) {
    statusIndicator.className = `status-indicator ${aberto ? "open" : "closed"}`;
  }
  if (statusText) {
    statusText.textContent = mensagem;
  }
  
  return aberto;
}

function render() {
  let lista = document.getElementById("lista-produtos");
  if (!lista) return;

  lista.innerHTML = "";
  let produtosFiltrados = [...produtos];

  if (categoriaAtiva === "favoritos") {
    produtosFiltrados = produtosFiltrados.filter(p => favoritos.includes(p.nome));
  } else if (categoriaAtiva !== "todos") {
    if (categoriaAtiva === "Hamburgueres") {
      produtosFiltrados = produtosFiltrados.filter(p => p.categoria === "Hamburgueres");
    } else {
      produtosFiltrados = produtosFiltrados.filter(p => p.categoria === categoriaAtiva);
    }
  }

  if (termoBusca) {
    produtosFiltrados = produtosFiltrados.filter(p => 
      p.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
      (p.desc && p.desc.toLowerCase().includes(termoBusca.toLowerCase()))
    );
  }

  if (produtosFiltrados.length === 0) {
    lista.innerHTML = '<div style="text-align: center; padding: 40px; color: #aaa;">🔍 Nenhum produto encontrado</div>';
    return;
  }

  produtosFiltrados.forEach((p, idx) => {
    let globalIndex = produtos.findIndex(prod => prod.nome === p.nome);
    lista.innerHTML += card(p, globalIndex);
  });
}

function card(p, i) {
  const isHamburger = p.categoria === "Hamburgueres";
  const estoqueClass = p.estoque <= 0 ? 'out' : (p.estoque <= 5 ? 'low' : '');
  const estoqueText = p.estoque <= 0 ? '❌ Esgotado' : (p.estoque <= 5 ? `⚠️ Últimos ${p.estoque}` : `📦 ${p.estoque} und`);
  const isFavorito = favoritos.includes(p.nome);
  
  if (!isHamburger) {
    return `
      <div class="card">
        <div class="card-img">
          <img src="${p.img}" alt="${p.nome}" onerror="this.src='https://placehold.co/120x120?text=${p.nome.charAt(0)}'">
        </div>
        <div class="card-content">
          <div class="card-header">
            <h3>${p.nome}</h3>
            <button class="favorite-btn ${isFavorito ? 'active' : ''}" onclick="toggleFavorito('${p.nome.replace(/'/g, "\\'")}', event)">${isFavorito ? '⭐' : '☆'}</button>
          </div>
          <p class="card-desc">${p.desc || ''}</p>
          <div class="card-price">${formatMoney(p.preco)}</div>
          <div class="stock-badge ${estoqueClass}">${estoqueText}</div>
          <button class="add-btn" onclick="addItem(${i})" ${p.estoque <= 0 ? 'disabled' : ''}>
            ${p.estoque <= 0 ? '❌ Indisponível' : '➕ Adicionar'}
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.nome}" onerror="this.src='https://placehold.co/120x120?text=${p.nome.charAt(0)}'">
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${p.nome}</h3>
          <button class="favorite-btn ${isFavorito ? 'active' : ''}" onclick="toggleFavorito('${p.nome.replace(/'/g, "\\'")}', event)">${isFavorito ? '⭐' : '☆'}</button>
        </div>
        <p class="card-desc">${p.desc || ''}</p>
        <div class="card-price">${formatMoney(p.preco)}</div>
        <div class="stock-badge ${estoqueClass}">${estoqueText}</div>
        <div class="opcoes-produto">
          <div>
            <label>🍯 Maionese:</label>
            <select id="maionese-${i}">
              <option value="Alho">🧄 Alho</option>
              <option value="Bacon">🥓 Bacon</option>
              <option value="Tradicional" selected>🍯 Tradicional</option>
              <option value="Verde">🌿 Verde</option>
              <option value="Sem maionese">🚫 Sem</option>
            </select>
          </div>
          <div>
            <label>📝 Obs:</label>
            <textarea id="obs-${i}" rows="1" placeholder="Ex.: Sem cebola"></textarea>
          </div>
        </div>
        <button class="add-btn" onclick="addComOpcoes(${i})" ${p.estoque <= 0 ? 'disabled' : ''}>
          ${p.estoque <= 0 ? '❌ Indisponível' : '➕ Adicionar'}
        </button>
      </div>
    </div>
  `;
}

function toggleFavorito(nomeProduto, event) {
  if (event) event.stopPropagation();
  
  const index = favoritos.indexOf(nomeProduto);
  if (index === -1) {
    favoritos.push(nomeProduto);
    showToast(`⭐ ${nomeProduto} adicionado aos favoritos!`, "success");
  } else {
    favoritos.splice(index, 1);
    showToast(`☆ ${nomeProduto} removido dos favoritos`, "info");
  }
  
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  render();
}

function addItem(indexProduto) {
  let produto = produtos[indexProduto];
  if (produto.estoque <= 0) {
    showToast("❌ Produto esgotado!", "error");
    return;
  }
  if (!verificarHorarioFuncionamento()) {
    showToast("🔴 Loja fechada! Horário: 18h às 23:30h", "error");
    return;
  }
  produto.estoque--;
  salvarEstoque();
  carrinho.push({ ...produto, maionese: null, observacao: null, itemId: generateUniqueId() });
  salvarCarrinho();
  atualizar();
  render();
  showToast(`✅ ${produto.nome} adicionado!`, "success");
}

function addComOpcoes(indexProduto) {
  let produto = produtos[indexProduto];
  if (produto.estoque <= 0) {
    showToast("❌ Produto esgotado!", "error");
    return;
  }
  if (!verificarHorarioFuncionamento()) {
    showToast("🔴 Loja fechada! Horário: 18h às 23:30h", "error");
    return;
  }
  let maionese = document.getElementById(`maionese-${indexProduto}`)?.value || "Tradicional";
  let observacao = document.getElementById(`obs-${indexProduto}`)?.value || "";
  produto.estoque--;
  salvarEstoque();
  carrinho.push({ ...produto, maionese: maionese, observacao: observacao, itemId: generateUniqueId() });
  salvarCarrinho();
  atualizar();
  render();
  showToast(`✅ ${produto.nome} adicionado!`, "success");
}

function removerItem(index) {
  let itemRemovido = carrinho[index];
  let produtoOriginal = produtos.find(p => p.nome === itemRemovido.nome);
  if (produtoOriginal) {
    produtoOriginal.estoque++;
    salvarEstoque();
  }
  carrinho.splice(index, 1);
  salvarCarrinho();
  atualizar();
  render();
  showToast(`🗑️ ${itemRemovido.nome} removido`, "info");
}

function limparCarrinho() {
  if (carrinho.length === 0) {
    showToast("Carrinho já está vazio!", "info");
    return;
  }
  
  showConfirmModal("Tem certeza que deseja remover todos os itens?", () => {
    carrinho.forEach(item => {
      let produtoOriginal = produtos.find(p => p.nome === item.nome);
      if (produtoOriginal) produtoOriginal.estoque++;
    });
    salvarEstoque();
    carrinho = [];
    desconto = 0;
    cupomAplicado = null;
    salvarCarrinho();
    atualizar();
    render();
    showToast("🛒 Carrinho limpo!", "success");
  });
}

function atualizar() {
  let itensDiv = document.getElementById("itens");
  let totalDiv = document.getElementById("total");
  let carrinhoCount = document.getElementById("carrinho-count");

  if (!itensDiv) return;

  let subtotal = carrinho.reduce((acc, item) => acc + item.preco, 0);
  itensDiv.innerHTML = "";

  if (carrinho.length === 0) {
    itensDiv.innerHTML = `
      <div style="text-align: center; color: #aaa; padding: 20px;">
        <div>🛒 Carrinho vazio</div>
        <div class="empty-cart-suggestions">
          <h4>🍔 Que tal experimentar?</h4>
          <div class="suggestion-item" onclick="addSuggestion('Colméia Favorito')">🔥 Colméia Favorito - R$ 30,00</div>
          <div class="suggestion-item" onclick="addSuggestion('Batata frita cheddar e bacon 240g')">🍟 Batata cheddar e bacon - R$ 17,90</div>
          <div class="suggestion-item" onclick="addSuggestion('Milk Shake 300ml')">🥤 Milk Shake - R$ 17,90</div>
        </div>
      </div>
    `;
  }

  carrinho.forEach((item, i) => {
    itensDiv.innerHTML += `
      <div class="item-carrinho">
        <div class="item-nome">${item.nome}</div>
        ${item.maionese ? `<div class="item-detalhe">🍯 Maionese: ${item.maionese}</div>` : ''}
        ${item.observacao ? `<div class="item-detalhe">📝 Obs: ${item.observacao}</div>` : ''}
        <div class="item-preco">
          ${formatMoney(item.preco)}
          <button class="btn-remover" onclick="removerItem(${i})">Remover</button>
        </div>
      </div>
    `;
  });

  let total = subtotal - (cupomAplicado && cupomAplicado.tipo === 'FRETE' ? 0 : desconto);
  let freteCalculado = (cupomAplicado && cupomAplicado.tipo === 'FRETE') ? 0 : FRETE;
  let totalFinal = total + freteCalculado;
  
  if (total < 0) total = 0;

  totalDiv.innerHTML = `
    <div class="cart-subtotal">Subtotal: ${formatMoney(subtotal)}</div>
    ${desconto > 0 ? `<div class="cart-subtotal">Desconto: -${formatMoney(desconto)}</div>` : ''}
    <div class="cart-subtotal">🚚 Frete: ${formatMoney(freteCalculado)}</div>
    <div class="cart-total"><strong>Total: ${formatMoney(totalFinal)}</strong></div>
    ${subtotal < VALOR_MINIMO_PEDIDO ? `<div style="color: #ff9800; font-size: 11px; margin-top: 5px;">⚠️ Mínimo: ${formatMoney(VALOR_MINIMO_PEDIDO)}</div>` : ''}
  `;

  if (carrinhoCount) carrinhoCount.innerText = carrinho.length;
  
  const btnFinalizar = document.getElementById("btnFinalizar");
  if (btnFinalizar) {
    btnFinalizar.disabled = subtotal < VALOR_MINIMO_PEDIDO || carrinho.length === 0;
  }
}

function addSuggestion(nomeProduto) {
  const produto = produtos.find(p => p.nome === nomeProduto);
  if (produto && produto.estoque > 0) {
    produto.estoque--;
    salvarEstoque();
    carrinho.push({ ...produto, maionese: null, observacao: null, itemId: generateUniqueId() });
    salvarCarrinho();
    atualizar();
    render();
    showToast(`✅ ${nomeProduto} adicionado!`, "success");
  } else {
    showToast("❌ Produto esgotado!", "error");
  }
}

function aplicarCupom() {
  let cupomInput = document.getElementById("cupom");
  if (!cupomInput) return;
  let codigo = cupomInput.value.trim().toUpperCase();
  
  if (!codigo) {
    showToast("Digite um código!", "error");
    return;
  }
  
  let cupom = CUPONS_VALIDOS[codigo];
  
  if (!cupom) {
    showToast("❌ Cupom inválido!", "error");
    return;
  }
  
  let subtotal = carrinho.reduce((acc, item) => acc + item.preco, 0);
  
  if (cupom.tipo === "FIXO") {
    desconto = Math.min(cupom.valor, subtotal);
  } else if (cupom.tipo === "PORCENTAGEM") {
    desconto = subtotal * (cupom.valor / 100);
  } else if (cupom.tipo === "FRETE") {
    desconto = 0;
    cupomAplicado = cupom;
  }
  
  cupomAplicado = cupom;
  showToast(`✅ Cupom ${codigo} aplicado!`, "success");
  cupomInput.value = "";
  salvarCarrinho();
  atualizar();
}

function abrirCarrinho() {
  let carrinhoDiv = document.getElementById("carrinho");
  if (carrinhoDiv) carrinhoDiv.classList.add("ativo");
  atualizar();
}

function fecharCarrinho() {
  let carrinhoDiv = document.getElementById("carrinho");
  if (carrinhoDiv) carrinhoDiv.classList.remove("ativo");
}

// Tela de pagamento
function abrirPagamento(totalFinal) {
  const modal = document.createElement('div');
  modal.className = 'payment-modal';
  modal.innerHTML = `
    <div class="payment-content">
      <h2>💰 Pagamento</h2>
      <p style="color: #666; margin-bottom: 15px;">Total: ${formatMoney(totalFinal)}</p>
      
      <h3 style="font-size: 0.9rem;">Selecione a forma de pagamento</h3>
      <div class="payment-methods">
        <button class="payment-method-btn active" data-method="pix">📱 PIX</button>
        <button class="payment-method-btn" data-method="card">💳 Cartão</button>
        <button class="payment-method-btn" data-method="cash">💵 Dinheiro</button>
      </div>
      
      <div id="paymentDetails" class="payment-details">
        <div id="pixArea" class="pix-area">
          <p>Escaneie o QR Code ou copie o código:</p>
          <div class="pix-qr" style="background: white; padding: 15px; border-radius: 16px;">
            <div style="font-size: 40px;">📱</div>
            <div class="pix-code">00020126360014BR.GOV.BCB.PIX0114colmeia@burger.com5204000053039865404${totalFinal.toFixed(2)}5802BR5925Colmeia Burger6009SAO PAULO62070503***6304</div>
            <button class="copy-btn" onclick="copiarPix()">📋 Copiar código</button>
          </div>
          <p style="font-size: 11px; color: #666; margin-top: 10px;">Após o pagamento, seu pedido será confirmado</p>
        </div>
        <div id="cardArea" style="display: none;">
          <div class="card-form">
            <input type="text" placeholder="Número do cartão" id="cardNumber" maxlength="19">
            <input type="text" placeholder="Nome no cartão" id="cardName">
            <div class="card-row">
              <input type="text" placeholder="Validade (MM/AA)" id="cardExpiry" maxlength="5">
              <input type="text" placeholder="CVV" id="cardCvv" maxlength="4">
            </div>
            <input type="text" placeholder="CPF do titular" id="cardCpf" maxlength="14">
            <select id="cardInstallments">
              <option value="1">1x de ${formatMoney(totalFinal)}</option>
              <option value="2">2x de ${formatMoney(totalFinal/2)}</option>
              <option value="3">3x de ${formatMoney(totalFinal/3)}</option>
            </select>
          </div>
        </div>
        <div id="cashArea" style="display: none;">
          <p>💰 Pagamento em dinheiro na entrega</p>
          <p style="margin-top: 10px;">Troco para: <input type="number" id="cashAmount" placeholder="Valor pago" step="0.01" style="padding: 8px; border-radius: 8px; border: 1px solid #ddd; width: 100%;"></p>
          <p id="cashChange" style="margin-top: 8px; color: #4caf50;"></p>
        </div>
      </div>
      
      <div class="order-summary">
        <p><strong>Resumo do pedido</strong></p>
        <p>Itens: ${carrinho.length}</p>
        <p>Subtotal: ${formatMoney(carrinho.reduce((acc, item) => acc + item.preco, 0))}</p>
        ${desconto > 0 ? `<p>Desconto: -${formatMoney(desconto)}</p>` : ''}
        <p><strong>Total: ${formatMoney(totalFinal)}</strong></p>
      </div>
      
      <div class="payment-actions">
        <button class="btn-cancel-payment" onclick="this.closest('.payment-modal').remove()">Cancelar</button>
        <button class="btn-confirm" onclick="confirmarPagamento(${totalFinal})">Confirmar Pagamento</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const methodBtns = modal.querySelectorAll('.payment-method-btn');
  methodBtns.forEach(btn => {
    btn.onclick = () => {
      methodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const method = btn.dataset.method;
      modal.querySelector('#pixArea').style.display = method === 'pix' ? 'block' : 'none';
      modal.querySelector('#cardArea').style.display = method === 'card' ? 'block' : 'none';
      modal.querySelector('#cashArea').style.display = method === 'cash' ? 'block' : 'none';
    };
  });
  
  const cashInput = modal.querySelector('#cashAmount');
  if (cashInput) {
    cashInput.oninput = () => {
      const valorPago = parseFloat(cashInput.value) || 0;
      const troco = valorPago - totalFinal;
      const changeSpan = modal.querySelector('#cashChange');
      if (troco >= 0) {
        changeSpan.innerHTML = `Troco: ${formatMoney(troco)}`;
        changeSpan.style.color = '#4caf50';
      } else if (valorPago > 0) {
        changeSpan.innerHTML = `Faltam: ${formatMoney(Math.abs(troco))}`;
        changeSpan.style.color = '#f44336';
      }
    };
  }
}

window.copiarPix = function() {
  const pixCode = document.querySelector('.pix-code')?.innerText;
  if (pixCode) {
    navigator.clipboard.writeText(pixCode);
    showToast("✅ Código PIX copiado!", "success");
  }
};

window.confirmarPagamento = function(totalFinal) {
  const modal = document.querySelector('.payment-modal');
  const metodoAtivo = modal.querySelector('.payment-method-btn.active')?.dataset.method;
  
  showToast(`✅ Pedido confirmado! Pagamento: ${metodoAtivo === 'pix' ? 'PIX' : metodoAtivo === 'card' ? 'Cartão' : 'Dinheiro'}`, "success");
  
  let subtotal = carrinho.reduce((acc, item) => acc + item.preco, 0);
  let total = subtotal - (cupomAplicado && cupomAplicado.tipo === 'FRETE' ? 0 : desconto);
  let freteCalculado = (cupomAplicado && cupomAplicado.tipo === 'FRETE') ? 0 : FRETE;
  let totalFinalPedido = total + freteCalculado;

  let cliente = localStorage.getItem("logado") || "Cliente";
  
  let pedido = {
    id: Date.now(),
    cliente: cliente,
    data: new Date().toLocaleString(),
    itens: carrinho.map(item => ({ ...item })),
    subtotal: subtotal,
    desconto: desconto,
    frete: freteCalculado,
    total: totalFinalPedido,
    status: "pendente",
    pagamento: metodoAtivo,
    timestamp: Date.now()
  };

  let pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
  pedidos.unshift(pedido);
  saveWithTimestamp("pedidos", pedidos);
  
  localStorage.setItem("novoPedido", JSON.stringify({ id: pedido.id, timestamp: Date.now() }));

  modal.remove();
  
  carrinho = [];
  desconto = 0;
  cupomAplicado = null;
  salvarCarrinho();
  atualizar();
  fecharCarrinho();
  render();
  
  showToast("✅ Pedido finalizado com sucesso!", "success");
  showToast("⏱️ Seu pedido chegará em 30-45 minutos!", "success");
};

function finalizar() {
  if (carrinho.length === 0) {
    showToast("Seu carrinho está vazio!", "error");
    return;
  }

  let subtotal = carrinho.reduce((acc, item) => acc + item.preco, 0);
  
  if (subtotal < VALOR_MINIMO_PEDIDO) {
    showToast(`❌ Pedido mínimo de ${formatMoney(VALOR_MINIMO_PEDIDO)}!`, "error");
    return;
  }
  
  if (!verificarHorarioFuncionamento()) {
    showToast("🔴 Loja fechada! Faça seu pedido entre 18h e 23:30h", "error");
    return;
  }

  let total = subtotal - (cupomAplicado && cupomAplicado.tipo === 'FRETE' ? 0 : desconto);
  let freteCalculado = (cupomAplicado && cupomAplicado.tipo === 'FRETE') ? 0 : FRETE;
  let totalFinal = total + freteCalculado;
  
  abrirPagamento(totalFinal);
}

function salvarCarrinho() {
  const carrinhoData = {
    itens: carrinho,
    desconto: desconto,
    cupomAplicado: cupomAplicado,
    timestamp: Date.now()
  };
  saveWithTimestamp("carrinho_salvo", carrinhoData);
}

function carregarCarrinhoSalvo() {
  const carrinhoSalvo = loadWithTimestamp("carrinho_salvo", 86400000);
  if (carrinhoSalvo && carrinhoSalvo.itens && carrinhoSalvo.itens.length > 0) {
    showConfirmModal(`🛒 Carrinho salvo de ${new Date(carrinhoSalvo.timestamp).toLocaleTimeString()}. Restaurar?`, () => {
      carrinho = carrinhoSalvo.itens;
      desconto = carrinhoSalvo.desconto || 0;
      cupomAplicado = carrinhoSalvo.cupomAplicado || null;
      atualizar();
      showToast("🛒 Carrinho restaurado!", "success");
      render();
    });
  }
}

function setupSearch() {
  const searchInput = document.getElementById("search-produto");
  if (searchInput) {
    const debouncedSearch = debounce((e) => {
      termoBusca = e.target.value;
      render();
    }, 300);
    searchInput.addEventListener("input", debouncedSearch);
  }
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      document.getElementById("search-produto")?.focus();
    }
    if (e.key === 'Escape') {
      fecharCarrinho();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  carregarEstoque();
  verificarHorarioFuncionamento();
  setInterval(verificarHorarioFuncionamento, 60000);
  render();
  carregarCarrinhoSalvo();
  setupSearch();
  setupKeyboardShortcuts();
  
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaAtiva = btn.dataset.categoria;
      render();
    });
  });
});