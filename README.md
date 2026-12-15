# Engineering examples

Eight independent JavaScript examples. Run any file with Node.js 22 or newer, for example `node revisao-diaria.js`. Run all checks with `node test.mjs`. No dependencies, API keys or network calls.

## O que observar

Cada arquivo roda sozinho. Execute `node nome-do-arquivo.js` e compare a saída antes e depois de mudar uma condição.

| Arquivo / file | Teste | What to look for |
|---|---|---|
| escolha-de-modelos.js | Remova a exceção de conversa. | The default task profile takes over. |
| avaliacao-de-respostas.js | Negue o prazo de sete dias. | A regex can miss negation. |
| fontes-e-rag.js | Cite uma fonte em duplicidade. | Only retrieved IDs can be cited. |
| privacidade-na-ia.js | Marque a conversa como restrita. | The alternate route stays closed. |
| cota-de-voz.js | Reproduza uma aula em cache com a cota esgotada. | A replay needs no new request. |
| voz-em-tempo-real.js | Inverta os atrasos. | Playback order stays the same. |
| revisao-diaria.js | Mude a última revisão de C para oito dias atrás. | C leaves the recent group. |
| pontuacao-e-conquistas.js | Repita a conclusão. | A duplicate event pays no bonus. |

Todos os cenários são fictícios. O estado é local e se perde quando o processo termina. Os exemplos isolam decisões de projeto e não incluem serviços de produção.

## License / Licença

[MIT](LICENSE) · Copyright (c) 2026 Josemar Araújo
