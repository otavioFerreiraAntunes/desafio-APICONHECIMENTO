const questaoModel = require('../models/questoesModel');

async function listarTodos(req, res) {
  try {
    const questoes = await questaoModel.listarTodos();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao listar', erro: erro.message });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    const questao = await questaoModel.buscarPorId(id);
    if (questao) res.json(questao);
    else res.status(404).json({ mensagem: 'Não encontrada' });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar', erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const nova = await questaoModel.criar(req.body);
    res.status(201).json(nova);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao criar', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const atualizada = await questaoModel.atualizar(id, req.body);
    if (atualizada) res.json(atualizada);
    else res.status(404).json({ mensagem: 'Não encontrada' });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao atualizar', erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const deletado = await questaoModel.deletar(id);
    if (deletado) res.json({ mensagem: 'Removida com sucesso' });
    else res.status(404).json({ mensagem: 'Não encontrada' });
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao deletar', erro: erro.message });
  }
}

// Função para buscar por ID de Tópico
async function listarPorTopico(req, res) {
  try {
    const topid = parseInt(req.params.topid);
    const dados = await questaoModel.buscarPorTopico(topid);
    res.json(dados);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar tópico', erro: erro.message });
  }
}

// Função para buscar por qualquer termo
async function listarPorTermo(req, res) {
  try {
    const { termo } = req.params;
    const dados = await questaoModel.buscarPorTermo(termo);
    res.json(dados);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar termo', erro: erro.message });
  }
}

// Função para a VIEW
async function listarDetalhesView(req, res) {
  try {
    const detalhes = await questaoModel.listarDetalhesView();
    res.json(detalhes);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro na VIEW', erro: erro.message });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  listarPorTopico,
  listarPorTermo,
  listarDetalhesView
};
