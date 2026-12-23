require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.get('/', (req, res) => {
  res.json({ mensagem: 'API StayTech no ar' });
});

app.get('/produtos', async (req, res) => {
  const { categoria } = req.query;

  try {
    const resultado = categoria
      ? await pool.query(
          'SELECT id, nome, preco::float AS preco, imagem, link, tipo, categoria FROM produtos WHERE categoria = $1 ORDER BY id',
          [categoria]
        )
      : await pool.query(
          'SELECT id, nome, preco::float AS preco, imagem, link, tipo, categoria FROM produtos ORDER BY id'
        );

    res.json(resultado.rows);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar produtos' });
  }
});

app.get('/produtos/:id', async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT id, nome, preco::float AS preco, imagem, link, tipo, categoria FROM produtos WHERE id = $1',
      [req.params.id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    res.json(resultado.rows[0]);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar produto' });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});