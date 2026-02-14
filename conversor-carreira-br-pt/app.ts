interface RespostaAPI {
    EURBRL: {
        bid: string;
    };
}

async function iniciarConversor() {
    try {
        const resposta = await fetch("https://economia.awesomeapi.com.br/last/EUR-BRL");

        
        const dados = await resposta.json() as RespostaAPI;

        const taxaEuro = parseFloat(dados.EURBRL.bid);

        console.log(`\n================================`);
        console.log(`=== Monitor de Câmbio: Bruno ===`);
        console.log(`Cotação atual do Euro: R$ ${taxaEuro.toFixed(2)}`);
        console.log(`================================\n`);

    } catch (erro) {
        console.log("Erro ao buscar a cotação. Verifique sua internet!");
    }
}

iniciarConversor();

process.stdin.setRawMode(true);
process.stdin.on('data', () => process.exit());
iniciarConversor();


process.stdin.setRawMode(true);
process.stdin.on('data', () => process.exit());