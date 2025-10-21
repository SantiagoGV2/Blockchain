// Importar la librería mongoose
require('dotenv').config();
const mongoose = require('mongoose');

// URL de conexión a MongoDB (puede ser local o en la nube como Atlas)
const uri = 'mongodb+srv://Santi:bpyGY2V3D5hcnf7n@clusterblockchain.byxxwqz.mongodb.net/blockchain?retryWrites=true&w=majority&appName=ClusterBlockchain';

// Conectar a la base de datos
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conexión exitosa a MongoDB Atlas'))
  .catch((err) => console.error('Error al conectar a MongoDB Atlas:', err));

// Ejemplo de esquema y modelo
const blocksSchema = new mongoose.Schema({
  hash: String,
  height: Number,
  body: String,
  time: Date,
  previousBlockHash: String
});

// Crear el modelo
const Blocks = mongoose.model('blocks', blocksSchema);

// Insertar un documento de ejemplo
async function crearBloque() {
  const nuevoBloque = new Blocks({
    hash: '0000abcd1234efgh5678ijkl9012mnop3456qrst7890uvwx',
    height: 5,
    body: 'Datos del bloque 5, insertado desde la API Javascript',
    time: new Date(),
    previousBlockHash: '0000wxyz9876vuts5432rqpo1098nmlk7654jihg3210fedc'
  });

  await nuevoBloque.save();
  console.log('🧾 Bloque guardado en la base de datos');
}

// Ejecutar función
crearBloque();
