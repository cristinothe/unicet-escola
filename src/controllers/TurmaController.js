const db = require('../database/db');

class TurmaController {
  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Listar todas as Turmas cadastradas'
  static listarTodos(req, res) {
    const sql = `
      SELECT
        t.*,
        d.nome AS nomeDisciplina,
        p.nome AS nomeProfessor
      FROM turma t
      INNER JOIN disciplinas d ON t.disciplina_id = d.id
      INNER JOIN professores p ON t.professor_id = p.id
    `;

    db.all(sql, [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Listar turma por Id'
  static listarPorId(req, res) {
    const { id } = req.params;
    const sql = `
      SELECT
        t.*,
        d.nome AS nomeDisciplina,
        p.nome AS nomeProfessor
      FROM turma t
      INNER JOIN disciplinas d ON t.disciplina_id = d.id
      INNER JOIN professores p ON t.professor_id = p.id
      WHERE t.id = ?
    `;

    db.get(sql, [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Salvar Turma'
  static salvar(req, res) {
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;
    if (!codigoTurma || !semestre || !disciplina_id || !professor_id) {
      return res.status(400).json({
        erro: "codigoTurma, semestre, disciplina_id e professor_id são obrigatórios."
      });
    }

    const sql = `
      INSERT INTO turma (codigoTurma, semestre, horario, disciplina_id, professor_id)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id], function(err) {
      if (err) {
        if (err.code === 'SQLITE_CONSTRAINT') {
          return res.status(409).json({
            erro: "Conflito de restrição no banco (código duplicado ou disciplina/professor inexistente)."
          });
        }
        return res.status(500).json({ erro: err.message });
      }

      return res.status(201).json({
        id: this.lastID,
        codigoTurma,
        semestre,
        horario,
        disciplina_id,
        professor_id
      });
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Editar Turma'
  static editar(req, res) {
    const { id } = req.params;
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    const sql = `
      UPDATE turma
      SET codigoTurma = ?, semestre = ?, horario = ?, disciplina_id = ?, professor_id = ?
      WHERE id = ?
    `;

    db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json({ id, codigoTurma, semestre, horario, disciplina_id, professor_id });
    });
  }

  // #swagger.tags = ['Turma']
  // #swagger.summary = 'Deletar Turma'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM turma WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Turma não encontrada." });
      return res.status(200).json({ mensagem: "Turma removida com sucesso!" });
    });
  }
}

module.exports = TurmaController;