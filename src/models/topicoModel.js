// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// ============================================================
async function listarTodos() {
  const result = await pool.query(
    'SELECT * FROM topicos ORDER BY idt'
  );
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// ============================================================
async function buscarPorId(id) {
  const result = await pool.query(
    'SELECT * FROM topicos WHERE idt = $1',
    [id]
  );
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// ============================================================
async function criar(dados) {
  const { nomet, disciplina, professor } = dados;
  
  const sql = `
    INSERT INTO topicos (nomet, disciplina, professor)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomet, disciplina, professor]);
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// ============================================================
async function atualizar(id, dados) {
  const { nomet, disciplina, professor } = dados;
  
  const sql = `
    UPDATE topicos
    SET nomet = $1, disciplina = $2, professor = $3
    WHERE idt = $4
    RETURNING *
  `;
  
  const result = await pool.query(sql, [nomet, disciplina, professor, id]);
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// ============================================================
async function deletar(id) {
  const result = await pool.query(
    'DELETE FROM topicos WHERE idt = $1',
    [id]
  );
  return result.rowCount > 0;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar
};