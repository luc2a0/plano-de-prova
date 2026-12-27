# plano-de-prova

Uma skill para o Claude que transforma o material da sua disciplina (lista de exercícios, aulas, provas antigas) em um plano de estudo até o dia da prova. O resultado é uma página interativa com exercícios, jogo e simulados.

**[Baixar plano-de-prova.skill](https://github.com/luc2a0/plano-de-prova/raw/main/plano-de-prova.skill)**

![Página-modelo com o conteúdo de exemplo](imagens/pagina-modelo.png)

*Página-modelo com o conteúdo de exemplo que vem na skill. No uso real, o Claude troca tudo pelo conteúdo da sua prova.*

## Como instalar

**No Claude (site ou aplicativo):** baixe o arquivo `.skill` acima e envie na área de skills das configurações. Em contas de organização, o envio pode depender do administrador.

**No Claude Code:**

```bash
git clone https://github.com/luc2a0/plano-de-prova.git && mkdir -p ~/.claude/skills && cp -R plano-de-prova/plano-de-prova ~/.claude/skills/
```

## Como usar

Fale normalmente. Por exemplo:

> Tenho prova de Programação dia 7. A lista e as provas antigas estão nesta pasta. Me ajuda a estudar.

Ajuda muito dizer a data, o que entra na prova, quantas horas você tem por dia e onde foi mal antes. O material pode ser PDF, foto ou uma página que o Claude consiga abrir no navegador.

## O que a skill faz

1. **Entende a situação.** Data, escopo, tempo livre e pontos fracos. Só pergunta o que faltar.
2. **Lê o material.** Começa pela prova-modelo e pelas provas anteriores, depois a lista e as aulas.
3. **Descobre o que priorizar.** Compara um modelo antigo com a prova real da mesma época. Se a prova repetiu os tipos de pergunta, o modelo atual vira o mapa do plano.
4. **Escolhe poucos exercícios.** De 8 a 12 por dia, um ou dois de cada tipo, do fácil ao nível da prova.
5. **Confere as respostas.** Contas são verificadas com código, programas são executados e a teoria é checada na aula. O que não der para confirmar fica de fora.
6. **Monta a página** e acompanha o estudo. O Claude pede a sua tentativa antes de mostrar a resolução.

## O que tem na página

| Parte | Para que serve |
|---|---|
| Mapa da prova | Cada tipo de pergunta, o que ela exige e onde está no material |
| Plano por dia | Blocos de 50 minutos, resumo da teoria e exercícios com dica e resposta |
| Check da base | Perguntas curtas só do pré-requisito que os exercícios usam; no fim, diz o que revisar primeiro |
| Jogo | Dizer por onde começar, sem resolver: qual técnica, qual estrutura, qual lei |
| Simulados | O modelo oficial e um inédito no mesmo formato, com cronômetro |
| Para rever | Junta o que você marcou como "Rever", para refazer no dia seguinte |

O gráfico do topo é uma soma de Riemann: cada retângulo é um dia e enche conforme você faz os exercícios.

## Por que funciona assim

- **Primeiro o que cai.** Com pouco tempo, fazer a lista inteira rende menos do que dominar cada tipo de pergunta.
- **Lembrar em vez de reler.** O check, o jogo e os simulados obrigam a puxar da memória.
- **Erro volta.** Refazer do zero, no dia seguinte, mostra se você aprendeu mesmo.
- **Existe um mínimo.** Num dia ruim, só o bloco 1. Se perder um dia, o plano corta o que é menos provável, sem acumular.

## Arquivos

```
plano-de-prova/
├── SKILL.md            instruções que o Claude segue
├── assets/
│   ├── index.html      a página (não precisa editar o código)
│   └── dados.js        o conteúdo: plano, exercícios, jogo, simulados
└── scripts/
    └── validar.js      confere se dados.js está completo
```

### Usar a página sem o Claude

Edite `dados.js`; os comentários explicam cada campo. Fórmulas vão entre cifrões (`$x^2$`) e código entre crases. Depois valide e abra o `index.html` no navegador:

```bash
node plano-de-prova/scripts/validar.js plano-de-prova/assets/dados.js
```

Com o exemplo original, o validador acusa que o `id` ainda é o do exemplo. É de propósito: troque por um `id` seu, que é a chave do progresso salvo.

## Limites

- As respostas são do Claude quando não há gabarito oficial. São conferidas, mas podem ter erro: na dúvida, pergunte ao professor.
- O modelo indica o que é provável, não garante o que vai cair.
- O progresso fica salvo só no navegador em que você estuda.
- A página usa internet para carregar as fontes e o KaTeX, que desenha as fórmulas.
- A skill é nova. A página foi testada com um exemplo curto de programação; o fluxo completo ainda precisa de mais uso em outras matérias.

## Privacidade e material das aulas

Este repositório não contém dados pessoais nem material de nenhuma disciplina. Se você publicar a página de uma prova sua, lembre que listas, aulas e provas pertencem a quem as escreveu.

## Licença

[MIT](LICENSE)
