const db = require('../database/db');

class FrequenciaController {
  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Listar todas as frequências cadastradas'
  static listarTodos(req, res) {
    db.all('SELECT * FROM frequencias ORDER BY id DESC', [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Listar frequência por ID'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get('SELECT * FROM frequencias WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: 'Frequência não encontrada.' });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Listar histórico de frequência por matrícula'
  static listarPorMatricula(req, res) {
    const { matricula_id } = req.params;

    const sql = `
      SELECT
        f.id,
        f.matricula_id,
        f.turma_id,
        a.nome AS nome_estudante,
        t.codigo AS codigo_turma,
        f.dataAula,
        f.presente,
        CASE f.presente
          WHEN 1 THEN 'Presente'
          WHEN 0 THEN 'Falta'
          ELSE 'Indefinido'
        END AS status_presenca
      FROM frequencias f
      LEFT JOIN matriculas m ON m.id = f.matricula_id
      LEFT JOIN alunos a ON a.id = m.aluno_id
      LEFT JOIN turmas t ON t.id = f.turma_id
      WHERE f.matricula_id = ?
      ORDER BY f.dataAula DESC, f.id DESC
    `;

    db.all(sql, [matricula_id], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Salvar nova frequência'
  static salvar(req, res) {
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (!matricula_id || !turma_id || !dataAula) {
      return res.status(400).json({
        erro: 'matricula_id, turma_id e dataAula são obrigatórios.'
      });
    }

    if (presente !== 0 && presente !== 1) {
      return res.status(400).json({
        erro: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
      });
    }

    const sql = `
      INSERT INTO frequencias (matricula_id, turma_id, dataAula, presente)
      VALUES (?, ?, ?, ?)
    `;

    db.run(sql, [matricula_id, turma_id, dataAula, presente], function (err) {
      if (err) return res.status(500).json({ erro: err.message });

      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        turma_id,
        dataAula,
        presente
      });
      
    });
  }

  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Editar frequência'
  static editar(req, res) {
    const { id } = req.params;
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (presente !== undefined && presente !== 0 && presente !== 1) {
      return res.status(400).json({
        erro: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
      });
    }

    const sql = `
      UPDATE frequencias
      SET matricula_id = ?, turma_id = ?, dataAula = ?, presente = ?
      WHERE id = ?
    `;

    db.run(sql, [matricula_id, turma_id, dataAula, presente, id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) {
        return res.status(404).json({ erro: 'Frequência não encontrada.' });
      }

      return res.status(201).json({
        id: this.lastID,
        matricula_id,
        turma_id,
        dataAula,
        presente
      });

     
    });
  }

  // #swagger.tags = ['FREQUENCIA']
  // #swagger.summary = 'Deletar frequência'
  static deletar(req, res) {
    const { id } = req.params;

    db.run('DELETE FROM frequencias WHERE id = ?', [id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) {
        return res.status(404).json({ erro: 'Frequência não encontrada.' });
      }
      return res.status(200).json({ mensagem: 'Frequência removida com sucesso!' });
    });
  }
}

module.exports = FrequenciaController;