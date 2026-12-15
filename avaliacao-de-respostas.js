// Exemplo didático independente. Execute com node avaliacao-de-respostas.js
const exige = [/\b(sete|7) dias\b/i];
const proibe = [/vitalício/i];
function avaliar(texto) {
  return Boolean(texto.trim()) && exige.every(r => r.test(texto))
    && !proibe.some(r => r.test(texto));
}
for (const texto of ["7 dias", "7 dias e acesso vitalício", "", "Não são sete dias"]) {
  console.log(JSON.stringify(texto), avaliar(texto));
}
