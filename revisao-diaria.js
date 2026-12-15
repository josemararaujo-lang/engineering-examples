// Exemplo didático independente. Execute com node revisao-diaria.js
const questoes = [
  { id: "A", erro: false, etapa: 30, revisao: null },
  { id: "B", erro: true, etapa: 8, revisao: 10 },
  { id: "C", erro: true, etapa: 40, revisao: 2 },
  { id: "D", erro: false, etapa: 20, revisao: 6 }
];
const recente = q => q.revisao !== null && q.revisao <= 7;
const novas = questoes.filter(q => !recente(q)).sort((a, b) =>
  Number(b.erro) - Number(a.erro) || b.etapa - a.etapa || a.id.localeCompare(b.id));
const repetidas = questoes.filter(recente).sort((a, b) =>
  b.revisao - a.revisao || a.id.localeCompare(b.id));
console.log([...novas, ...repetidas].slice(0, 3).map(q => q.id).join(", "));
