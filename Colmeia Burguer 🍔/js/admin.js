let ultimoPedidoCount = 0;

function carregarPedidos() {
  let pedidosDiv = document.getElementById("pedidos");
  let totalPedidosSpan = document.getElementById("total-pedidos");
  let faturamentoHojeSpan = document.getElementById("faturamento-hoje");
  let totalPedidosHojeSpan = document.getElementById("total-pedidos-hoje");
  
  if (!pedidosDiv) return;
  
  let pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
  
  let hoje = new Date().toLocaleDateString();
  let pedidosHoje = pedidos.filter(p => new Date(p.data).toLocaleDateString() === hoje);
  let faturamentoHoje = pedidosHoje.reduce((acc, p) => acc + p.total, 0);
  
  if (totalPedidosSpan) totalPedidosSpan.innerText = pedidos.length;
  if (totalPedidosHojeSpan) totalPedidosHojeSpan.innerText = pedidosHoje.length;
  if (faturamentoHojeSpan) faturamentoHojeSpan.innerText = formatMoney(faturamentoHoje);
  
  if (pedidos.length > ultimoPedidoCount) {
    const badge = document.getElementById("novosPedidosBadge");
    if (badge) {
      badge.style.display = "inline-block";
      showToast(`🔔 ${pedidos.length - ultimoPedidoCount} novo(s) pedido(s)!`, "success");
      setTimeout(() => badge.style.display = "none", 5000);
    }
  }
  ultimoPedidoCount = pedidos.length;
  
  if (pedidos.length === 0) {
    pedidosDiv.innerHTML = '<div style="text-align: center; padding: 40px; color: #aaa;">Nenhum pedido recebido ainda 📭</div>';
    return;
  }
  
  pedidosDiv.innerHTML = "";
  
  pedidos.forEach(pedido => {
    let itensHtml = "";
    pedido.itens.forEach(item => {
      itensHtml += `
        <div style="font-size: 12px; padding: 5px 0; border-bottom: 1px solid #eee;">
          <strong>${item.nome}</strong> - ${formatMoney(item.preco)}
          ${item.maionese ? `<br><span style="color: #ff6b35;">🍯 ${item.maionese}</span>` : ''}
          ${item.observacao ? `<br><span style="color: #888;">📝 ${item.observacao}</span>` : ''}
        </div>
      `;
    });
    
    let statusText = pedido.status === 'pendente' ? '⏳ Pendente' : 
                     pedido.status === 'preparando' ? '👨‍🍳 Em preparo' : 
                     pedido.status === 'pronto' ? '✅ Pronto' : '🚚 Entregue';
    
    let stepPendente = pedido.status === 'pendente' ? 'active' : (pedido.status !== 'pendente' ? 'completed' : '');
    let stepPreparando = pedido.status === 'preparando' ? 'active' : (pedido.status === 'pronto' || pedido.status === 'entregue' ? 'completed' : '');
    let stepPronto = pedido.status === 'pronto' ? 'active' : (pedido.status === 'entregue' ? 'completed' : '');
    let stepEntregue = pedido.status === 'entregue' ? 'active completed' : '';
    
    pedidosDiv.innerHTML += `
      <div class="pedido-card">
        <div class="pedido-header">
          <strong>📦 Pedido #${pedido.id}</strong>
          <div>
            <span>🕒 ${pedido.data}</span>
            <button onclick="imprimirPedido(${pedido.id})" class="btn-imprimir">🖨️</button>
          </div>
        </div>
        <div><strong>👤 Cliente:</strong> ${pedido.cliente}</div>
        <div><strong>💳 Pagamento:</strong> ${pedido.pagamento === 'pix' ? 'PIX' : pedido.pagamento === 'card' ? 'Cartão' : 'Dinheiro'}</div>
        <div style="margin: 10px 0;">
          <strong>🛒 Itens:</strong>
          <div style="margin-top: 5px;">${itensHtml}</div>
        </div>
        
        <div class="progress-container">
          <div class="progress-steps">
            <div class="step ${stepPendente}">1</div>
            <div class="step ${stepPreparando}">2</div>
            <div class="step ${stepPronto}">3</div>
            <div class="step ${stepEntregue}">4</div>
          </div>
          <div class="progress-labels">
            <span>Recebido</span>
            <span>Preparando</span>
            <span>Pronto</span>
            <span>Entregue</span>
          </div>
        </div>
        
        <div><strong>💰 Subtotal:</strong> ${formatMoney(pedido.subtotal)}</div>
        ${pedido.desconto > 0 ? `<div><strong>🎁 Desconto:</strong> -${formatMoney(pedido.desconto)}</div>` : ''}
        <div><strong>🚚 Frete:</strong> ${formatMoney(pedido.frete)}</div>
        <div><strong>💰 Total:</strong> ${formatMoney(pedido.total)}</div>
        <div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
          <button onclick="atualizarStatus(${pedido.id}, 'preparando')" style="background: #ffd700; color: #000; border: none; padding: 5px 12px; border-radius: 20px; cursor: pointer;">👨‍🍳 Preparando</button>
          <button onclick="atualizarStatus(${pedido.id}, 'pronto')" style="background: #4caf50; color: #fff; border: none; padding: 5px 12px; border-radius: 20px; cursor: pointer;">✅ Pronto</button>
          <button onclick="atualizarStatus(${pedido.id}, 'entregue')" style="background: #2196f3; color: #fff; border: none; padding: 5px 12px; border-radius: 20px; cursor: pointer;">🚚 Entregue</button>
        </div>
        <div style="margin-top: 8px; font-size: 11px; color: #ff6b35;">
          Status: ${statusText}
        </div>
      </div>
    `;
  });
}

function atualizarStatus(id, novoStatus) {
  let pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
  let pedido = pedidos.find(p => p.id === id);
  if (pedido) {
    pedido.status = novoStatus;
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
    carregarPedidos();
    showToast(`Status do pedido #${id} atualizado!`, "success");
  }
}

function imprimirPedido(id) {
  let pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
  let pedido = pedidos.find(p => p.id === id);
  if (!pedido) return;
  
  let itensHtml = pedido.itens.map(item => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.nome}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">${formatMoney(item.preco)}</td>
    </tr>
    ${item.maionese ? `<tr><td colspan="2" style="padding: 0 8px 8px 8px; font-size: 11px; color: #666;">🍯 ${item.maionese}</td></tr>` : ''}
    ${item.observacao ? `<tr><td colspan="2" style="padding: 0 8px 8px 8px; font-size: 11px; color: #666;">📝 ${item.observacao}</td></tr>` : ''}
  `).join('');
  
  let win = window.open();
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Pedido #${pedido.id}</title>
      <style>
        body { font-family: Arial; padding: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #ff6b35; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .total { text-align: right; margin-top: 20px; }
        .footer { text-align: center; margin-top: 50px; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">🍔🐝 Colmeia Burger</div>
      </div>
      <h3>Pedido #${pedido.id}</h3>
      <p><strong>Cliente:</strong> ${pedido.cliente}</p>
      <p><strong>Data:</strong> ${pedido.data}</p>
      <table><thead><tr><th>Item</th><th>Preço</th></tr></thead><tbody>${itensHtml}</tbody></table>
      <div class="total">
        <p>Subtotal: ${formatMoney(pedido.subtotal)}</p>
        ${pedido.desconto > 0 ? `<p>Desconto: -${formatMoney(pedido.desconto)}</p>` : ''}
        <p><strong>TOTAL: ${formatMoney(pedido.total)}</strong></p>
      </div>
      <div class="footer">Obrigado pela preferência! 🍔</div>
    </body>
    </html>
  `);
  win.document.close();
  win.print();
}

function exportarRelatorio() {
  let pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");
  let hoje = new Date().toLocaleDateString();
  let pedidosHoje = pedidos.filter(p => new Date(p.data).toLocaleDateString() === hoje);
  
  if (pedidosHoje.length === 0) {
    showToast("Nenhum pedido hoje!", "error");
    return;
  }
  
  let csvRows = [["ID", "Cliente", "Data", "Pagamento", "Itens", "Total", "Status"]];
  pedidosHoje.forEach(p => {
    csvRows.push([p.id, p.cliente, p.data, p.pagamento, p.itens.length, p.total, p.status]);
  });
  
  let csvContent = csvRows.map(row => row.join(",")).join("\n");
  let blob = new Blob([csvContent], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `pedidos_${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  showToast("📊 Relatório exportado!", "success");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let logado = localStorage.getItem("logado");
  if (logado !== "admin@colmeia.com") {
    showToast("Acesso restrito!", "error");
    setTimeout(() => window.location.href = "index.html", 1500);
    return;
  }
  carregarPedidos();
  setInterval(() => carregarPedidos(), 30000);
});