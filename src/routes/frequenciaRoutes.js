const express = require('express');
const router = express.Router();
const FrequenciaController = require('../controllers/FrequenciaController');

router.get('/frequencia', FrequenciaController.listarTodos);
router.get('/frequencia/:id', FrequenciaController.listarPorId);
router.post('/frequencia', FrequenciaController.salvar);
router.put('/frequencia/:id', FrequenciaController.editar);
router.delete('/frequencia/:id', FrequenciaController.deletar);

module.exports = router;