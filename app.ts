async function iniciarConversor() {
    try {
        const resposta = await fetch("https://economia.awesomeapi.com.br/last/EUR-BRL");
        const dados = await resposta.json();

        // Corrigido para EURBRL (Euro para Real)
        const taxaEuro = parseFloat(dados.EURBRL.bid);

        console.log(`\n=== Monitor de Câmbio: Bruno ===`);
        console.log(`Cotação atual do Euro: R$ ${taxaEuro.toFixed(2)}`);

    } catch (erro) {
        console.log("Erro ao buscar a cotação. Verifique sua internet!");
    }
}

iniciarConversor();

// Agora o 'process' deve ficar azul/branco neste arquivo
process.stdin.setRawMode(true);
process.stdin.on('data', () => process.exit());