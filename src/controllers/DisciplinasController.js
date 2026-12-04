const db = require('../database/db');

class DisciplinasController {
 
  static listarTodos(req, res) {
     // #swagger.tags = ['DISCIPLINAS']
  // #swagger.summary = 'Listar todas as disciplinas cadastrados'
    db.all("SELECT * FROM disciplinas", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }


  static listarPorId(req, res) {
      // #swagger.tags = ['DISCIPLINAS']
  // #swagger.summary = 'Listar disciplinas por Id'
    const { id } = req.params;
    db.get("SELECT * FROM disciplinas WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Disciplina não encontrada." });
      return res.status(200).json(row);
    });
  }

  
  static salvar(req, res) {
    // #swagger.tags = ['DISCIPLINAS']
  // #swagger.summary = 'Salvar disciplina cadastrada'
    const { nome, codigo, cargaHoraria, curso_id } = req.body;
    if (!nome || !codigo) {
      return res.status(400).json({ erro: "Nome e codigo são obrigatórios." });
    }

    const sql = `INSERT INTO disciplinas (nome, codigo, cargaHoraria, curso_id) VALUES (?, ?, ?, ?)`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        cargaHoraria,
        turno
      });
    });
  }

  
  static editar(req, res) {
    // #swagger.tags = ['DISCIPLINAS']
  // #swagger.summary = 'Editar disciplina'
    const { id } = req.params;
    const { nome, codigo, cargaHoraria, curso_id} = req.body;

    const sql = `UPDATE disciplinas SET nome = ?, codigo = ?, cargaHoraria = ?, curso_id = ? WHERE id = ?`;
    db.run(sql, [nome, codigo, cargaHoraria, curso_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrada." });
      return res.status(200).json({ id, nome, cargaHoraria, turno });
    });
  }

  
  static deletar(req, res) {
    // #swagger.tags = ['DISCIPLINAS']
  // #swagger.summary = 'Deletar disciplina'
    const { id } = req.params;
    db.run("DELETE FROM disciplinas WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Disciplina não encontrada." });
      return res.status(200).json({ mensagem: "Disciplina removida com sucesso!" });
    });
  }
}
module.exports = DisciplinasController;
