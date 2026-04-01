const alunoModel = require("./models/alunoModel")

alunoModel.adicionar("Miguel", 16)
alunoModel.adicionar("pedro", 21)
alunoModel.adicionar("ryan", 13 )

console.log("Alunos")
console.log(alunoModel.listar())
console.log("Deletando Aluno")
alunoModel.remover(2)
console.log(alunoModel.listar())
console.log("Atualizando")
alunoModel.update(3, "Ryan", 13)
console.log(alunoModel.listar())