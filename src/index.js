const express = require('express');
const cors = require('cors');
const server = express();

const CidadeRoutes = require('./routes/CidadeRoutes');
const PessoaRoutes = require('./routes/PessoaRoutes');

server.use(express.json());
server.use(cors());

server.use('/cidade', CidadeRoutes);
server.use('/pessoa', PessoaRoutes);

server.listen(3003, () => {
    console.log("API ONLINE");
});