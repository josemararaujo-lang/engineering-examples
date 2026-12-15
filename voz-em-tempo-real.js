// Exemplo didático independente. Execute com node voz-em-tempo-real.js
async function demonstrar() {
  const chegadas = [];
  const preparar = (id, ms) => new Promise(resolve => {
    setTimeout(() => { chegadas.push(id); resolve(id); }, ms);
  });
  const fila = [preparar(1, 40), preparar(2, 5)];
  const ouvidos = [];
  for (const audio of fila) ouvidos.push(await audio);
  console.log("chegada", chegadas.join(", "));
  console.log("reprodução", ouvidos.join(", "));
}
demonstrar();
