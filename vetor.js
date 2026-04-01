const alunos = [ 
  { id: 1, nome: "Miguel" },
  { id: 2, nome: "pedro" },
  { id: 3, nome: "Ryan" }
]

console.log(alunos); 

const aluno = alunos.find( a => a.id ===2) 
console.log(aluno);

const indice = alunos.findIndex(a => a.id ===2)
console.log(indice);


alunos.splice(indice, 1)
console.log(alunos);