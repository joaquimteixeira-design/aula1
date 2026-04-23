const cardapio = {
  1: 13.99, 2: 13.99, 3: 13.99, 4: 13.99, 5: 13.99,
  6: 25.99, 7: 25.99, 8: 25.99, 9: 25.99, 10: 25.99
};

let pedidos = [];

function adicionarPedido() {
  const numero = parseInt(document.getElementById("numeroPedido").value);
  if (cardapio[numero]) {
    pedidos.push(numero);
    atualizarLista();
    
    if (!adicionarMais) {
      alert("Quando quiser, clique em 'Finalizar Pedido'.");
    }
  } else {
    alert("Número inválido. Digite um número de 1 a 10.");
  }
  document.getElementById("numeroPedido").value = "";
}

function recarregarAPagina(){
    window.location.reload();
} 

function atualizarLista() {
  const lista = document.getElementById("listaPedidos");
  lista.innerHTML = `<p>Itens adicionados: ${pedidos.join(", ")}</p>`;
}

function finalizarPedido() {
  let total = 0;
  pedidos.forEach(num => {
    total += cardapio[num];
  });

  // Esconde o cardápio e mostra o formulário
  document.getElementById("cardapio-container").style.display = "none";
  document.getElementById("formulario-container").style.display = "block";

  // Mostra o total no formulário
  document.getElementById("valorTotal").innerText = "Total: R$ " + total.toFixed(2);
}


