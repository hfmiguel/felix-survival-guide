/* Renderiza blocos de texto (vindos dos JSON da BD) no mesmo HTML que as fichas usavam.
   Os blocos só contêm texto. **negrito** vira <strong>. Os links {{id|texto}} ficam como estão e são resolvidos por nosResolver. */
function bdInline(t) {
  return String(t).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function bdKcal(v, nota) {
  var pct = Math.min(100, Math.round(v / 900 * 100));
  return '<div class="alim-kcal"><p><strong>' + v + ' kcal por 100 g</strong></p>' +
    '<span style="display:block;height:10px;border:1.5px solid var(--ink);margin:4px 0 6px"><span style="display:block;height:100%;width:' + pct + '%;background:var(--ink)"></span></span>' +
    (nota ? '<p class="note">' + bdInline(nota) + '</p>' : '') + '</div>';
}
function bdBlocos(blocos) {
  return (blocos || []).map(function (b) {
    switch (b.tipo) {
      case 'kcal': return bdKcal(b.valor, b.nota);
      case 'p': return '<p>' + bdInline(b.texto) + '</p>';
      case 'nota': return '<p class="note">' + bdInline(b.texto) + '</p>';
      case 'alerta': return '<p class="warn">' + bdInline(b.texto) + '</p>';
      case 'lista': return '<ul>' + b.itens.map(function (i) { return '<li>' + bdInline(i) + '</li>'; }).join('') + '</ul>';
      case 'passos': return '<ol class="steps">' + b.itens.map(function (i) { return '<li><div>' + bdInline(i) + '</div></li>'; }).join('') + '</ol>';
      case 'tabela':
        var est = 'border:1px solid #000;padding:4px;height:28px';
        return '<table style="width:100%;border-collapse:collapse"><thead><tr>' +
          b.colunas.map(function (c) { return '<th style="' + est + ';text-align:left">' + c + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          new Array(b.linhas + 1).join('<tr>' + b.colunas.map(function () { return '<td style="' + est + '">&nbsp;</td>'; }).join('') + '</tr>') +
          '</tbody></table>';
      default: return '';
    }
  }).join('');
}
