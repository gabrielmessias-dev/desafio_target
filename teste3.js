/**
 Calcula juros simples de 2.5% ao dia.
 @param {number} valorOriginal - Valor do boleto
 @param {string} dataVencimento - Data
 */
function calcularJuros(valorOriginal, dataVencimentoStr) {
    const dataVencimento = new Date(dataVencimentoStr);
    const dataHoje = new Date();

    // 1. ZERAR AS HORAS (Normalização) pra garantir que estamos comparando apenas os dias, ignorando se é 10h da manhã ou 22h.
    dataVencimento.setHours(0, 0, 0, 0);
    dataHoje.setHours(0, 0, 0, 0);

    // 2. Calcular dias de atraso - milissegundos convertidos para dias
    const umDiaEmMs = 1000 * 60 * 60 * 24;
    const diferencaMs = dataHoje - dataVencimento;
    
    // Math.floor arredonda para baixo (ex: 2.9 dias vira 2 dias completos de atraso)
    const diasAtraso = Math.floor(diferencaMs / umDiaEmMs);

    // 3. Formatação de dinheiro (R$)
    const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

    console.log(`\n--- Boleto vencido em: ${dataVencimento.toLocaleDateString('pt-BR')} ---`);

    if (diasAtraso <= 0) {
        console.log("Situação: Pagamento em dia.");
        console.log(`Total a pagar: ${formatador.format(valorOriginal)}`);
        return valorOriginal;
    }

    // 4. Cálculo da Multa (2.5% ao dia)
    const taxaDiaria = 0.025;
    const valorJuros = valorOriginal * taxaDiaria * diasAtraso;
    const total = valorOriginal + valorJuros;

    console.log(`Dias de atraso: ${diasAtraso}`);
    console.log(`Valor Original: ${formatador.format(valorOriginal)}`);
    console.log(`Juros Acumulados: ${formatador.format(valorJuros)}`);
    console.log(`TOTAL A PAGAR: ${formatador.format(total)}`);
    
    return total;
}

// Teste 1: Data passada (simula atraso)
calcularJuros(1000.00, "2023-11-20"); 

// Teste 2: Data futura (sem juros)
calcularJuros(500.00, "2028-12-25");