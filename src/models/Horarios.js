class Horarios{
    constructor(id, turma_id, disciplina_id, professor_id, diaSemana, horaInicio, horaFim, sala){
        this.id = id;
        this.turma_id = turma_id;
        this.disciplina_id = disciplina_id;
        this.professor_id = professor_id;
        this.diaSemana = diaSemana;
        this.horaInicio = horaInicio;
        this.horaFim = horaFim;
        this.sala = sala;
    }
}
module.exports = Horarios;



