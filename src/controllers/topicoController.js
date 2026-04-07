const topicoModel = require('../models/topicoModel');

async function listarTodos(req, res) {
  try {
    const topicos = await topicoModel.listarTodos();
    res.status(200).json(topicos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao listar tópicos', erro: erro.message });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    const topico = await topicoModel.buscarPorId(id);
    if (topico) {
      res.status(200).json(topico);
    } else {
      res.status(404).json({ mensagem: `Tópico ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar tópico', erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nomet, disciplina, professor } = req.body;
    if (!nomet || !disciplina || !professor) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    const novoTopico = await topicoModel.criar({ nomet, disciplina, professor });
    res.status(201).json(novoTopico);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao criar tópico', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomet, disciplina, professor } = req.body;
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    if (!nomet || !disciplina || !professor) {
      return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
    }
    const topicoAtualizado = await topicoModel.atualizar(id, { nomet, disciplina, professor });
    if (topicoAtualizado) {
      res.status(200).json(topicoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Tópico ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao atualizar tópico', erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ mensagem: 'ID inválido' });
    }
    const deletado = await topicoModel.deletar(id);
    if (deletado) {
      res.status(200).json({ mensagem: `Tópico ${id} removido com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Tópico ${id} não encontrado` });
    }
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao deletar tópico', erro: erro.message });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar
};