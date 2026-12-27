---
name: plano-de-prova
description: Monta um plano de estudo para uma prova, frequência ou exame a partir do material real da disciplina (lista de exercícios, aulas, provas-modelo) e entrega uma página interativa com plano por dia, exercícios com dica e resposta conferida, check da base, jogo de reconhecimento, simulados com cronômetro e lista de revisão. Use sempre que a pessoa disser que tem prova chegando, pedir ajuda para estudar uma matéria, quiser um cronograma de estudos, mandar uma lista ou prova antiga para se preparar, ou pedir "aquele modelo de estudo", mesmo sem falar em página ou plano. Não use para resolver um exercício isolado.
---

# Plano de prova

O objetivo é a melhor nota possível no tempo que existe, com um estudo que a pessoa aguente fazer todos os dias. O que decide a qualidade é a leitura do material e a priorização. A página é só o suporte.

## 1. Entender a situação

Descubra na conversa, sem perguntar o que já foi dito: data da prova, o que entra e o que não entra, onde está o material, horas por dia, dias ocupados, o que a pessoa já domina e onde foi mal antes. Pergunte só o que faltar e mudar o plano (em geral, data e escopo). Horários ditos por ela valem mais que o plano padrão.

## 2. Ler o material de verdade

O material pode estar numa plataforma da faculdade (use o navegador que ela indicar, com a sessão dela, em aba própria), em PDFs ou em fotos. Prefira a pré-visualização: baixar arquivo pede autorização. Só leia; não envie, não marque nem altere nada na plataforma. Feche a aba no fim.

Leia nesta ordem, porque cada passo orienta o seguinte:

1. **Prova-modelo e provas anteriores.** Anote cada tipo de pergunta, duração, consulta, formulário e cotação.
2. **Modelo contra prova real**, se houver um par de outra época. Se a prova real repetiu os tipos do modelo, o modelo atual é o mapa. Se não, diga isso e distribua o peso pela lista.
3. **Lista de exercícios**, inteira na parte que entra.
4. **Aulas dessa parte.** Guarde a notação do professor e os exercícios que ele indica.

Se vir um prazo ou aviso urgente no caminho, conte à pessoa. Se o material tiver um erro que a prejudique, como uma fórmula trocada, avise com a versão certa.

Se algo não abrir, diga o que ficou sem ler. Nunca invente o conteúdo de uma aula ou de uma prova.

## 3. Priorizar

- Tipos que estão no modelo vêm primeiro e levam a maior parte do tempo. O que está só na lista entra com menos tempo, identificado assim.
- Escolha de 8 a 12 exercícios por dia, um ou dois de cada tipo, do fácil ao nível da prova. A lista inteira raramente cabe, e repetir o mesmo tipo ensina pouco.
- Tire a revisão de base dos próprios exercícios: só o pré-requisito que eles usam. Revisar um tema inteiro gasta dias.
- Um tema fechado por dia, na ordem em que um depende do outro.
- Último dia: simulados e revisão dos erros, sem matéria nova.
- Blocos de 50 minutos. O bloco 1 de cada dia é o mínimo que mantém o plano vivo num dia ruim. Alivie feriados e dias com compromisso.

## 4. Conferir as respostas

Um gabarito errado faz a pessoa desaprender o certo, então confira tudo antes de pôr na página. Contas: verifique com código (por exemplo, derivar a primitiva ou integrar numericamente com `mpmath` ou `sympy`; substituir a solução na equação diferencial). Programação: rode o código. Teoria: confira na aula e cite qual. Retire o que não conseguir confirmar. Diga que as respostas são suas quando não houver gabarito oficial.

## 5. Montar a página

Copie `assets/index.html` e `assets/dados.js` para uma pasta de trabalho.

- Em `dados.js`, troque todo o exemplo pelo conteúdo real. Os comentários explicam cada campo. Use um `id` próprio da prova, porque é a chave do progresso salvo; não o mude depois.
- Em `index.html`, troque só `TITULO DA PAGINA` e `DESCRICAO DA PAGINA`. Se quiser outra cor para a matéria, mude `--sun` e `--red`.
- O **jogo** treina reconhecer o caminho, sem resolver: qual técnica, qual estrutura de dados, qual lei, qual teorema. De 20 a 25 itens, com opções que de fato se confundem.
- O **check da base** tem de 15 a 20 perguntas curtas, em 3 a 5 temas.
- Os **simulados** são o modelo oficial, com resolução, e um inédito na mesma estrutura, identificado como criado por você.
- Escreva no idioma e no tratamento da pessoa, com os termos do professor.

Rode `node scripts/validar.js <pasta>/dados.js` e corrija o que ele apontar. Abra a página uma vez e veja se as fórmulas aparecem, se os botões respondem e se cabe no celular.

Se houver ferramenta para criar artefatos, publique os dois arquivos juntos; a página nasce privada. Sem ela, entregue a pasta.

## 6. Entregar e acompanhar

Responda curto: o link, o que a prova cobra e por que você acha isso, o plano em uma tabela, os cuidados. Avise que o progresso fica só no navegador usado. Termine oferecendo começar pelo check da base.

Durante o estudo, peça a tentativa da pessoa antes de mostrar a resolução, aponte o primeiro passo que quebrou e deixe que ela termine. Se um dia falhar, redistribua os exercícios que cobrem o modelo e corte os outros, sem empilhar dois dias num só. Se ela estiver desanimada, reduza para o bloco 1 e siga.
