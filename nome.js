const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());


let produtos = [];
let proximoId = 1;

app.get("/produtos", (req, res) => {
  res.status(200).json(produtos);
});

app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  res.status(200).json(produto);
});


app.post("/produtos", (req, res) => {
  const { nome, preco, descricao } = req.body;

  if (
    typeof nome !== "string" ||
    nome.trim() === "" ||
    preco === undefined ||
    !Number.isFinite(Number(preco)) ||
    Number(preco) < 0
  ) {
    return res.status(400).json({
      mensagem: "Informe nome e preço válido (maior ou igual a zero).",
    });
  }

  const novoProduto = {
    id: proximoId++,
    nome: nome.trim(),
    preco: Number(preco),
    descricao: typeof descricao === "string" ? descricao.trim() : "",
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});


app.put("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  const { nome, preco, descricao } = req.body;

  if (
    typeof nome !== "string" ||
    nome.trim() === "" ||
    preco === undefined ||
    !Number.isFinite(Number(preco)) ||
    Number(preco) < 0
  ) {
    return res.status(400).json({
      mensagem: "Informe nome e preço válido (maior ou igual a zero).",
    });
  }

  produtos[indice] = {
    id,
    nome: nome.trim(),
    preco: Number(preco),
    descricao: typeof descricao === "string" ? descricao.trim() : "",
  };

  res.status(200).json({
    mensagem: "Produto atualizado com sucesso.",
    produto: produtos[indice],
  });
});

  
app.delete("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  const [produtoExcluido] = produtos.splice(indice, 1);

  res.status(200).json({
    mensagem: "Produto excluído com sucesso.",
    produto: produtoExcluido,
  });
});


app.listen(PORT, () => {
  console.log(`API de produtos rodando em http://localhost:${PORT}`);
});