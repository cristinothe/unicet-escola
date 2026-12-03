const express = require('express');
const router = express.Router();
const TurmaController = require('../controllers/TurmaController');

router.get('/turma', TurmaController.listarTodos);
router.get('/turma/:id', TurmaController.listarPorId);
router.post('/turma', TurmaController.salvar);
router.put('/turma/:id', TurmaController.editar);
router.delete('/turma/:id', TurmaController.deletar);

module.exports = router;