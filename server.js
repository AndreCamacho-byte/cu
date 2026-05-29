require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());


const escolaRoute = require('./src/routes/escola.route.js');
const alunoRoute = require('./src/routes/aluno.route.js');
const usuarioRoute = require('./src/routes/usuario.route.js');

app.use('/usuario', usuarioRoute);
app.use('/escola', escolaRoute);
app.use('/aluno', alunoRoute);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello World!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});



