const BlockChain = require('./src/blockchain'); // Importamos la Blockchain
const Block = require('./src/block');           // Importamos los bloques

/**
 * Función principal que ejecuta el flujo completo
 */
async function run() {
    const blockchain = await new BlockChain(); // Creamos una nueva instancia de la blockchain

    // Creamos nuevos bloques con datos personalizados
    const block1 = new Block({ data: 'Block #1' });
    const block2 = new Block({ data: 'Block #2' });
    const block3 = new Block({ data: 'Block #3' });

    // Agregamos los bloques a la cadena
    await blockchain.addBlock(block1);
    await blockchain.addBlock(block2);
    await blockchain.addBlock(block3);

    // Mostramos el contenido de toda la cadena
    blockchain.print();
}

// Ejecutamos la función principal
run();
