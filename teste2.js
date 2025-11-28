const dados = {
  "estoque": [
    { "codigoProduto": 101, "descricaoProduto": "Caneta Azul", "estoque": 150 },
    { "codigoProduto": 102, "descricaoProduto": "Caderno Universitário", "estoque": 75 },
    { "codigoProduto": 103, "descricaoProduto": "Borracha Branca", "estoque": 200 },
    { "codigoProduto": 104, "descricaoProduto": "Lápis Preto HB", "estoque": 320 },
    { "codigoProduto": 105, "descricaoProduto": "Marcador de Texto Amarelo", "estoque": 90 }
  ]
};

/**
  Função para registrar entrada ou saída de mercadoria
 @param {number} codProduto 
 @param {number} quantidade
 @param {string} descricao
 */

function registrarMovimentacao(codProduto, quantidade, descricao) {
  // 1. Localiza o produto no Array
  const produto = dados.estoque.find(p => p.codigoProduto === codProduto);

  // Validação simples
  if (!produto) {
    console.error(`Erro: Produto código ${codProduto} não encontrado.`);
    return;
  }

  // 2. Gera ID único para a movimentação com time stamp + numero randomico entre 0-999
  const idMovimentacao = Date.now() + Math.floor(Math.random() * 1000);

  // 3. Atualiza o estoque
  const estoqueAnterior = produto.estoque;
  produto.estoque += quantidade;

  // 4. Cria o objeto de registro
  const registroMovimentacao = {
    id: idMovimentacao,
    descricao: descricao,
    produto: produto.descricaoProduto,
    tipo: quantidade > 0 ? "ENTRADA" : "SAÍDA",
    qtdeMovimentada: quantidade,
    estoqueAnterior: estoqueAnterior,
    estoqueAtual: produto.estoque
  };

  // 5. Resultado
  console.log("--- Movimentação Registrada ---");
  console.log(registroMovimentacao);
  
  return produto.estoque;
}


// Compra de mercadoria (Entrada)
registrarMovimentacao(101, 50, "Compra NF XXXX - Papelaria Messias"); 

// Venda de mercadoria (Saída)
registrarMovimentacao(102, -10, "Venda Balcão XXXX - Cliente Gabriel");