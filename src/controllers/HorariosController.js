const db = require('../database/db');

class HorariosController {
  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Listar todos os horários cadastrados'
  static listarTodos(req, res) {
    const sql = `SELECT * FROM horarios ORDER BY diaSemana ASC, horaInicio ASC`;
    db.all(sql, [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Listar horário por ID'
  static listarPorId(req, res) {
    const { id } = req.params;
    db.get("SELECT * FROM horarios WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Horário não encontrado." });
      return res.status(200).json(row);
    });
  }

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Listar grade semanal de uma turma'
  static listarPorTurma(req, res) {
    const { turma_id } = req.params;
    const sql = `
      SELECT * FROM horarios
      WHERE turma_id = ?
      ORDER BY diaSemana ASC, horaInicio ASC
    `;
    db.all(sql, [turma_id], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Listar agenda semanal de um professor'
  static listarPorProfessor(req, res) {
    const { professor_id } = req.params;
    const sql = `
      SELECT * FROM horarios
      WHERE professor_id = ?
      ORDER BY diaSemana ASC, horaInicio ASC
    `;
    db.all(sql, [professor_id], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Salvar novo horário na grade'
  static salvar(req, res) {
    const { turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala } = req.body;

    if (!turma_id || !disciplina_id || !professor_id || !diaSemana || !horaInicio || !horaFim) {
      return res.status(400).json({
        erro: "turma, disciplina, professor, diaSemana, horaInicio e horaFim são obrigatórios."
      });
    }

    if (horaInicio >= horaFim) {
      return res.status(400).json({
        erro: "horaInicio deve ser menor que horaFim."
      });
    }

    const insertSql = `
       INSERT INTO horarios (turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala)
       VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

      db.run(
        insertSql,
        [turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala || null],
        function (insertErr) {
          if (insertErr) return res.status(500).json({ erro: insertErr.message });

          return res.status(201).json({
            id: this.lastID,
            turma_id,
            disciplina_id,
            professor_id,
            diaSemana,
            horaInicio,
            horaFim,
            sala: sala || null
          });
        }
      );
    }
  

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Editar horário existente'
  static editar(req, res) {
    const { id } = req.params;
    const { turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala } = req.body;

    if (!turma_id || !disciplina_id || !professor_id || !diaSemana || !horaInicio || !horaFim) {
      return res.status(400).json({
        erro: "turma, disciplina, professor, diaSemana, horaInicio e horaFim são obrigatórios."
      });
    }

    if (horaInicio >= horaFim) {
      return res.status(400).json({
        erro: "horaInicio deve ser menor que horaFim."
      });
    }
 
    const updateSql = `
        UPDATE horarios
        SET turma_id = ?, disciplina_id = ?, professor_id = ?, diaSemana = ?, horaInicio = ?, horaFim = ?, sala = ?
        WHERE id = ?
    `;

      db.run(
        updateSql,
        [turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala || null, id],
        function (updateErr) {
          if (updateErr) return res.status(500).json({ erro: updateErr.message });
          if (this.changes === 0) return res.status(404).json({ erro: "Horário não encontrado." });

          return res.status(200).json({
            id: Number(id),
            turma_id,
            disciplina_id,
            professor_id,
            diaSemana,
            horaInicio,
            horaFim,
            sala: sala || null
          });
        }
      );
    }
  

  // #swagger.tags = ['HORARIOS']
  // #swagger.summary = 'Deletar horário'
  static deletar(req, res) {
    const { id } = req.params;
    db.run("DELETE FROM horarios WHERE id = ?", [id], function (err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Horário não encontrado." });
      return res.status(200).json({ mensagem: "Horário removido com sucesso!" });
    });
  }
}

module.exports = HorariosController;