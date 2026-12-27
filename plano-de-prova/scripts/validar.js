// uso: node validar.js caminho/dados.js  — confere a estrutura, não o conteúdo
const fs = require('fs'), vm = require('vm');
const c = { window: {}, String }; vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), c);
const P = c.window.PLANO, e = [], ok = (v, m) => { if (!v) e.push(m); };
for (const k of ['id', 'titulo', 'intro', 'mapaIntro', 'planoIntro', 'baseIntro', 'jogoTitulo', 'jogoIntro', 'simIntro']) ok(typeof P[k] == 'string' && P[k], 'falta ' + k);
ok(!/^exemplo/.test(P.id), 'id ainda é o do exemplo');
P.mapa.linhas.forEach((l, i) => ok(l.length == P.mapa.colunas.length, `mapa linha ${i + 1}: número de colunas`));
const refs = new Set(); let ant = '';
P.dias.forEach(d => {
  ok(/^\d{4}-\d\d-\d\d$/.test(d.data) && d.data > ant, `data fora de ordem: ${d.data}`); ant = d.data;
  ok(d.titulo && d.meta && d.blocos?.length && d.ideia?.length, `dia ${d.data} incompleto`);
  (d.x || []).forEach(x => { ok(x.length == 4 && x.every(Boolean), `exercício ${x[0]}: precisa de ref, enunciado, dica, resposta`); ok(!refs.has(x[0]) && !/["<>]/.test(x[0]), `referência repetida ou inválida: ${x[0]}`); refs.add(x[0]); });
});
ok(P.dias.some(d => d.simulado), 'nenhum dia com simulado: true');
P.base.forEach((b, i) => ok(b.length == 3, `base ${i + 1}`));
P.jogo.itens.forEach((g, i) => ok(g.length == 3 && P.jogo.opcoes[g[1]] !== undefined, `jogo ${i + 1}: índice da opção`));
P.simulados.forEach(s => ok(s.length == 3 && s[2].every(q => q.length == 3), `simulado ${s[0]}`));
const cif = t => typeof t == 'string' ? ok((t.replace(/`[^`]*`/g, '').match(/\$/g) || []).length % 2 == 0, 'cifrão sem par: ' + t.slice(0, 60)) : t && typeof t == 'object' && Object.values(t).forEach(cif); cif(P);
console.log(e.length ? 'ERROS:\n' + e.join('\n') : `OK: ${P.dias.length} dias, ${refs.size} exercícios, ${P.base.length} de base, ${P.jogo.itens.length} no jogo, ${P.simulados.length} simulados`);
process.exit(e.length ? 1 : 0);
