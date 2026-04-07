const pool = require('../config/database');

// Listar todas as questões
async function listarTodos() {
  const result = await pool.query('SELECT * FROM questoes ORDER BY idq');
  return result.rows;
}

// Buscar questão por ID específico (idq)
async function buscarPorId(id) {
  const result = await pool.query('SELECT * FROM questoes WHERE idq = $1', [id]);
  return result.rows[0];
}

// Criar nova questão
async function criar(dados) {
  const { enunciado, resposta, linkbib, dt_pesq, topid } = dados;
  const sql = `
    INSERT INTO questoes (enunciado, resposta, linkbib, dt_pesq, topid)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  const result = await pool.query(sql, [enunciado, resposta, linkbib, dt_pesq, topid]);
  return result.rows[0];
}

// Atualizar questão existente
async function atualizar(id, dados) {
  const { enunciado, resposta, linkbib, dt_pesq, topid } = dados;
  const sql = `
    UPDATE questoes
    SET enunciado = $1, resposta = $2, linkbib = $3, dt_pesq = $4, topid = $5
    WHERE idq = $6
    RETURNING *
  `;
  const result = await pool.query(sql, [enunciado, resposta, linkbib, dt_pesq, topid, id]);
  return result.rows[0] || null;
}

// Deletar questão
async function deletar(id) {
  const result = await pool.query('DELETE FROM questoes WHERE idq = $1', [id]);
  return result.rowCount > 0;
}

// BUSCA DINÂMICA: Por ID de Tópico
async function buscarPorTopico(topid) {
  const result = await pool.query(
    'SELECT enunciado, resposta FROM questoes WHERE topid = $1',
    [topid]
  );
  return result.rows;
}

// BUSCA DINÂMICA: Por qualquer termo no enunciado
async function buscarPorTermo(termo) {
  const result = await pool.query(
    'SELECT enunciado, resposta FROM questoes WHERE enunciado ILIKE $1',
    [`%${termo}%`]
  );
  return result.rows;
}

// BUSCA: Dados da VIEW
async function listarDetalhesView() {
  const result = await pool.query('SELECT * FROM vw_detalhes_questoes');
  return result.rows;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorTopico,
  buscarPorTermo,
  listarDetalhesView
};