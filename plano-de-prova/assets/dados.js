// EXEMPLO: troque tudo pelo conteúdo real da prova. A forma dos campos é fixa.
// Matemática: R`$...$` (KaTeX). Código: "`...`" em string comum, com \n para quebra de linha.
const R = String.raw;
window.PLANO = {
  id: 'exemplo-prog-2027-01',            // único por prova: é a chave do progresso salvo
  titulo: 'Programação até dia 7',
  intro: 'De onde veio a prioridade deste plano, em uma ou duas frases.',
  minutos: 90,
  mapaIntro: 'Duração, consulta, número de itens, o que não se sabe.',
  mapa: {
    colunas: ['Pergunta do modelo', 'O que você precisa saber', 'Base que ela usa', 'Material'],
    linhas: [['1. Ler código', 'Prever a saída de um ciclo', 'Índices e condições', 'Aula 4; ex. 12 a 18']],
    notas: [['Está na lista, mas não no modelo', 'Entra no plano com menos tempo.']]
  },
  planoIntro: 'Cada bloco tem 50 minutos e 10 de pausa. Num dia ruim, faça só o bloco 1.',
  dias: [
    { data: '2027-01-05', titulo: 'Base', meta: 'Aquecimento, 20 minutos.', blocos: ['Check da base', 'Uma rodada do jogo'], ideia: ['O check diz o que revisar.'], x: [] },
    { data: '2027-01-06', titulo: 'Ciclos', meta: 'Garante a pergunta 1.', blocos: ['Ler a aula 4', 'Exercícios'], ideia: ['Simule o ciclo numa tabela, linha a linha.'],
      // [referência única, enunciado, dica, resposta]
      x: [['12', 'O que imprime?\n`for i in range(3):\n    print(i * 2)`', 'range(3) dá 0, 1, 2.', '`0\n2\n4`']] },
    { data: '2027-01-07', titulo: 'Simulado', meta: 'Nada de matéria nova.', blocos: ['Simulado', 'Para rever'], ideia: ['Corrija na hora.'], x: [], simulado: true }
  ],
  baseIntro: 'Só o que os exercícios pedem. Responda em voz alta, vire e seja honesto.',
  base: [['Listas', 'Último elemento de `v`?', '`v[-1]`'], ['Matemática', R`Quanto é $\log_2 8$?`, R`$3$`]],  // [tema, pergunta, resposta]
  jogoTitulo: 'Que estrutura?',
  jogoIntro: 'Não resolva: só diga por onde começar.',
  jogo: { opcoes: ['Lista', 'Dicionário'], itens: [['Contar quantas vezes cada palavra aparece', 1, 'Palavra é a chave, contagem é o valor.'], ['Guardar notas na ordem de chegada', 0, 'A ordem importa e não há chave.']] }, // [situação, índice da opção certa, porquê]
  simIntro: 'Nas condições da prova, celular longe. Resoluções só no fim.',
  simulados: [['Simulado 1', 'De onde vieram as perguntas.', [['1', 'Enunciado', 'Resolução']]]]
};
