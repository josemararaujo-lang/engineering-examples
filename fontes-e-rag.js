// Exemplo didático independente. Execute com node fontes-e-rag.js
const encontrados = [
  { id: 1, titulo: "Guia da aula" },
  { id: 2, titulo: "Regulamento de avaliação" },
  { id: 3, titulo: "Certificados" }
];
function fontes(ids) {
  const citados = new Set(ids);
  return encontrados.filter(d => citados.has(d.id)).map(d => d.titulo);
}
console.log(JSON.stringify(fontes([2, 2, 9])));
console.log(JSON.stringify(fontes([])));
