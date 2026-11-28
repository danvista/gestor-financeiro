const mongoose = require('mongoose');

async function conectarBanco(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI não definida. Crie o arquivo .env a partir de .env.example.');
  }
  await mongoose.connect(uri);
  console.log(`MongoDB conectado: ${mongoose.connection.host}/${mongoose.connection.name}`);
}

module.exports = conectarBanco;
