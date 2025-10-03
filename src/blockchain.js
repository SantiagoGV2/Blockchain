const Block = require('./block.js');         // Importamos la clase Block
const SHA256 = require('crypto-js/sha256');  // Hashing

// Clase que representa la Blockchain
class BlockChain {
    constructor() {
        this.chain = [];    // Array que almacena todos los bloques
        this.height = -1;   // Altura actual de la cadena. -1 indica que está vacía

        this.initializeChain(); // Se inicia automáticamente al crear una instancia
    }

    /**
     * Inicializa la cadena con el bloque génesis (el primero)
     */
    async initializeChain() {
        if(this.height === -1) { // Solo se crea si la cadena está vacía
            const block = new Block({ data: 'Genesis Block' }); // Creamos el bloque génesis
            await this.addBlock(block); // Lo añadimos a la cadena
        }
    }

    /**
     * Método para añadir un nuevo bloque a la cadena
     */
    addBlock( ){
        let self = this;
        return new Promise(async (resolve, reject) => {
            block.height = self.chain.length; // Asignamos la posición del bloque
            block.time = new Date().getTime().toString(); // Timestamp actual

            // Si ya existe al menos un bloque, asignamos el hash del bloque anterior
            if(self.chain.length > 0){
                block.previousBlockHash = self.chain[self.chain.length - 1].hash;
            }

            // Validamos toda la cadena antes de agregar un nuevo bloque
            let errors = await self.validateChain();
            if(errors.length > 0){
                reject(new Error('The chain is not valid: ', errors)); // Si hay errores, rechazamos la promesa
            }

            // Generamos el hash del bloque y lo añadimos a la cadena
            block.hash = SHA256(JSON.stringify(block)).toString();
            self.chain.push(block);
            resolve(block);
        });
    }

    /**
     * Método para validar toda la cadena
     * Recorre cada bloque y usa su método validate
     */
    validateChain(){
        let self = this;
        const errors = [];

        return new Promise(async (resolve, reject) => {
            self.chain.map(async (block) => {
                try {
                    const isValid = await block.validate();
                    if(!isValid){
                        errors.push(new Error(`The block ${block.height} is not valid`));
                    }
                } catch (error) {
                    errors.push(error);
                }
            });

            resolve(errors); // Devuelve un arreglo con errores (si hay)
        });
    }

    /**
     * Imprime todos los bloques de la cadena en consola
     */
    print(){
        let self = this;
        for(let block of self.chain){
            console.log(block.toString());
        }
    }
}

module.exports = BlockChain;
