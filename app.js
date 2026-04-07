 // ============================================================
  // APP.JS - Arquivo Principal da Aplicação (Geografia API)
  // ============================================================

  // Importar o Express
  const express = require('express');
  require('dotenv').config(); // Carrega variáveis do .env (opcional, mas recomendado)

  const app = express();

  // Usar a porta do .env ou 3000 como padrão
  const PORT = process.env.PORT || 3000;

  // ============================================================
  // MIDDLEWARES
  // ============================================================

  // Middleware para processar JSON no body das requisições
  app.use(express.json());

  // ============================================================
  // IMPORTAR ROTAS
  // ============================================================

  // Importando as rotas da estrutura src/routes/
  const topicosRoutes = require('./src/routes/topicoRoute');
  const questoesRoutes = require('./src/routes/questoesRoute');

  // ============================================================
  // REGISTRAR ROTAS
  // ============================================================

  // Definindo os caminhos principais para cada conjunto de rotas
  app.use('/topicos', topicosRoutes);
  app.use('/questoes', questoesRoutes);

  // ============================================================
  // ROTA RAIZ (Status da API)
  // ============================================================

  app.get('/', (req, res) => {
    res.json({
      mensagem: 'API de Geografia com PostgreSQL - Bem-vindo!',
      versao: '1.0',
      banco: 'PostgreSQL',
      status: 'Online'
    });
  });

  // ============================================================
  // INICIAR O SERVIDOR
  // ============================================================

  app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 Servidor de Geografia Rodando!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco de Dados: PostgreSQL`);
    console.log(`🏗️  Arquitetura: MVC (Model-View-Controller)`);
    console.log('='.repeat(50));
    console.log('📋 Rotas principais disponíveis:');
    console.log(`   Tópicos:  http://localhost:${PORT}/topicos`);
    console.log(`   Questões: http://localhost:${PORT}/questoes`);
    console.log('--- Rotas Especiais ---');
    console.log(`   View:       http://localhost:${PORT}/questoes/detalhes`);
    console.log(`   Geopolítica: http://localhost:${PORT}/questoes/geopolitica`);
    console.log(`   Clima:      http://localhost:${PORT}/questoes/buscar/clima`);
    console.log('='.repeat(50));
  });

  module.exports = app;