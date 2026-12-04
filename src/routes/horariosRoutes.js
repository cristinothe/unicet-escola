const express = require('express');
const router = express.Router();
const HorariosController = require('../controllers/HorariosController');

router.get('/horarios', HorariosController.listarTodos);
router.get('/horarios/:id', HorariosController.listarPorId);
router.post('/horarios', HorariosController.salvar);
router.put('/horarios/:id', HorariosController.editar);
router.delete('/horarios/:id', HorariosController.deletar);

module.exports = router;