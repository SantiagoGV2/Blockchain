const SHA256 = require('crypto-js/sha256'); // Librería para generar hashes SHA256
const hex2ascii = require('hex2ascii');     // Librería para decodificar texto hexadecimal

// Clase que representa un bloque de la blockchain
class Block {
    // Constructor: recibe datos (puede ser cualquier objeto) y los almacena codificados en hexadecimal
    constructor(data){
        this.hash = null; // Hash del bloque (se genera después)
        this.height = 0; // Altura del bloque dentro de la cadena
        this.body = Buffer(JSON.stringify(data).toString('hex')); // Datos convertidos a string, luego codificados a hexadecimal
        this.time = 0; // Timestamp de creación
        this.previousBlockHash = ''; // Hash del bloque anterior
    }

    /**
     * Método para validar la integridad del bloque.
     * Verifica si el hash almacenado es igual al hash calculado.
     */
    validate(){
        const self = this;
        return new Promise((resolve, reject) => {
            const currentHash = self.hash; // Guardamos el hash actual del bloque

            // Recalculamos el hash del bloque (ignorando el campo hash actual)
            self.hash = SHA256(JSON.stringify({ ...self, hash: null })).toString();

            // Comparamos el hash actual con el recalculado
            if(currentHash !== self.hash){
                return resolve(false); // Si no coinciden, el bloque ha sido modificado
            }

            resolve(true); // Si coinciden, el bloque es válido
        });
    }

    /**
     * Método para obtener los datos almacenados dentro del bloque.
     * Decodifica el cuerpo del bloque y lo convierte en objeto JavaScript.
     */
    getBlockData(){
        const self = this;
        return new Promise((resolve, reject) => {
            const encodedData = self.body; // Datos en hexadecimal
            const decodedData = hex2ascii(encodedData); // Convertimos de hexadecimal a texto plano
            const dataObject = JSON.parse(decodedData); // Convertimos el string a objeto

            // Si es el bloque génesis, lanzamos un error
            if(dataObject === 'Genesis Block'){
                reject(new Error('This is the Genesis Block'));
            }

            resolve(dataObject); // Retornamos los datos decodificados
        });
    }

    // Método para imprimir en consola el contenido del bloque
    toString(){
        const { hash, height, body, time, previousBlockHash } = this;
        return `Block - 
            hash: ${hash}
            height: ${height}
            body: ${body}
            time: ${time}
            previousBlockHash: ${previousBlockHash}
            ---------------------------------------`;
    }
}

module.exports = Block; // Exportamos la clase para poder usarla en otros archivos
