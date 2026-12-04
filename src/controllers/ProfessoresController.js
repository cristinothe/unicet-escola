const db = require('../database/db');

class ProfessoresController {
  
  static listarTodos(req, res) {
    // #swagger.tags = ['Professores']
  // #swagger.summary = 'Listar todos os professores cadastrados'
    db.all("SELECT * FROM professores", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  
  static listarPorId(req, res) {
    // #swagger.tags = ['Professores']
  // #swagger.summary = 'Listar professor por Id'
    const { id } = req.params;
    db.get("SELECT * FROM professores WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Professor não encontrado." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['Professores']
  // #swagger.summary = 'Salvar professor'
    const { nome, email, titulacao, telefone } = req.body;
    if (!nome || !email) {
      return res.status(400).json({ erro: "Nome e email são obrigatórios." });
    }

    const sql = `INSERT INTO professores (nome, email, titulacao, telefone) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, email, titulacao, telefone], function(err) {
      if (err) {
                  if (err.code === 'SQLITE_CONSTRAINT') {
                     return res.status(409).json({ erro: "Já existe um professor cadastrado com este e-mail." });
                    }
               }
               return res.status(500).json({erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome, 
        email, 
        titulacao, 
        telefone
      });
    });
  }


  static editar(req, res) {
      // #swagger.tags = ['Professores']
  // #swagger.summary = 'Editar professor'
    const { id } = req.params;
    const { nome, email, titulacao, telefone } = req.body;

    const sql = `UPDATE professores SET nome = ?, email = ?, titulacao = ?,telefone = ? WHERE id = ?`;
    db.run(sql, [nome, email, titulaçao, telefone], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Professor não encontrado." });
      return res.status(200).json({ nome, email, titulacao, telefone });
    });
  }

 
  static deletar(req, res) {
     // #swagger.tags = ['Professores']
  // #swagger.summary = 'Deletar professor'
    const { id } = req.params;
    db.run("DELETE FROM professores WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Professor não encontrado." });
      return res.status(200).json({ mensagem: "Professor removido com sucesso!" });
    });
  }
}
module.exports = ProfessoresController;
