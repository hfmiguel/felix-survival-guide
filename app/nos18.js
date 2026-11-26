/* Migração dos tópicos antigos (formato {id, nome, desc, html}) para fichas com página própria.
   Cada tópico antigo mantém a sua página (#id), com um cartão que leva à ficha (#no-mig-id).
   O texto original passa para a ficha sem alterações. As ligações «Ver também» ligam
   a dois tópicos seguintes da mesma categoria. Chama-se a partir do script principal, depois de CATS estar montado. */

function migraTopicos() {
  var feitos = 0;
  CATS.forEach(function (cat) {
    var migrar = cat.subs.filter(function (s) { return s.html && !s.itens && !NOS['mig-' + s.id]; });
    migrar.forEach(function (sub, i) {
      var vizinhos = [];
      for (var k = 1; k <= 2; k++) {
        var v = migrar[(i + k) % migrar.length];
        if (v && v !== sub && vizinhos.indexOf(v) < 0) vizinhos.push(v);
      }
      var secoes = [['Como fazer', sub.html]];
      if (vizinhos.length) {
        secoes.push(['Ver também', '<p>' + vizinhos.map(function (v) {
          return '{{mig-' + v.id + '|' + v.nome + '}}';
        }).join(' · ') + '</p>']);
      }
      NOS['mig-' + sub.id] = { nome: sub.nome, cat: cat.nome, resumo: sub.desc || sub.nome, secoes: secoes };
      sub.itens = ['mig-' + sub.id];
      sub.html = '<p>' + (sub.desc || '') + '</p>';
      feitos++;
    });
  });
  return feitos;
}
