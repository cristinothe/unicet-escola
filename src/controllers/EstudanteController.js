const db = require('../database/db');

class EstudanteController {
  
  static listarTodos(req, res) {
    // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Listar todos os Estudantes cadastrados'
    db.all("SELECT * FROM estudantes", [], (err, rows) => {
      if (err) return res.status(500).json({ erro: err.message });
      return res.status(200).json(rows);
    });
  }

 
  static listarPorId(req, res) {
     // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Listar Estudante por Id'
    const { id } = req.params;
    db.get("SELECT * FROM estudantes WHERE id = ?", [id], (err, row) => {
      if (err) return res.status(500).json({ erro: err.message });
      if (!row) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json(row);
    });
  }


  static listarNome(req, res) {
  // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Listar Estudante por nome'
    const { nome } = req.query;
    if (!nome) {
      return res.status(400).json({ erro: "O 'nome' é obrigatório." });
    }
    if (nome) {
      const sql = "SELECT * FROM estudantes WHERE nome LIKE ?";
      return db.all(sql, [`%${nome}%`], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        return res.status(200).json(rows);
      });
    }

    }
 

  static salvar(req, res) {
      // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Salvar Estudante cadastrado'
    const { nome, dataNascimento, telefone } = req.body;
    if (!nome || !dataNascimento) {
      return res.status(400).json({ erro: "Nome e dataNascimento são obrigatórios." });
    }

    const sql = `INSERT INTO estudantes (nome, dataNascimento, telefone) VALUES (?, ?, ?)`;
    db.run(sql, [nome, dataNascimento, telefone], function(err) {
      if (err) return res.status(500).json({ erro: err.message });

      // this.lastID retorna o ID gerado pelo banco
      return res.status(201).json({
        id: this.lastID,
        nome,
        dataNascimento,
        telefone
      });
    });
  }

 
  static editar(req, res) {
     // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Editar Estudante'
    const { id } = req.params;
    const { nome, dataNascimento, telefone } = req.body;

    const sql = `UPDATE estudantes SET nome = ?, dataNascimento = ?, telefone = ? WHERE id = ?`;
    db.run(sql, [nome, dataNascimento, telefone, id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json({ id, nome, dataNascimento, telefone });
    });
  }

  
  static deletar(req, res) {
    // #swagger.tags = ['ESTUDANTES']
  // #swagger.summary = 'Deletar Estudante'
    const { id } = req.params;
    db.run("DELETE FROM estudantes WHERE id = ?", [id], function(err) {
      if (err) return res.status(500).json({ erro: err.message });
      if (this.changes === 0) return res.status(404).json({ erro: "Estudante não encontrado." });
      return res.status(200).json({ mensagem: "Estudante removido com sucesso!" });
    });
  }
}
module.exports = EstudanteController;

