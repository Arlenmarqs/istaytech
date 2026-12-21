const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const produtos = [
  { id: 1, nome: 'Mini Air Dots Sem Fio', preco: 150, categoria: 'airpods' },
  { id: 2, nome: 'COLMI', preco: 210, categoria: 'smartwatch' },
  { id: 3, nome: 'Series 5 LTE', preco: 1349, categoria: 'applewatch' }
];

app.get('/', (req, res) => {
  res.json({ mensagem: 'API StayTech no ar' });
});

app.get('/produtos', (req, res) => {
  const { categoria } = req.query;

  if (categoria) {
    return res.json(produtos.filter(p => p.categoria === categoria));
  }

  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const produto = produtos.find(p => p.id === Number(req.params.id));

  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }

  res.json(produto);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});