/* Céu noturno em 3D (Three.js 0.160, offline em vendor/three).
   Cúpula com as estrelas do catálogo Hipparcos (até magnitude 6) e as 88 constelações da IAU (ceu-dados.js).
   Arrastar roda a vista; pinça ou roda do rato aproxima; tocar numa estrela ou constelação mostra a informação.
   Só desenha quando há alterações. Se o WebGL ou o Three.js falharem, mapa.js volta ao desenho 2D. */

var CEU3D = (function () {
  var THREE = null;
  var estado = 'parado';           // parado | a-carregar | pronto | falhou
  var promessa = null;
  var cena = null;                 // objetos do Three.js
  var dados = null;                // estrelas e constelações preparadas
  var R = 100;                     // raio da cúpula das estrelas
  var vista = { yaw: 0, pitch: 12, fov: 70 };   // graus: azimute e altitude para onde se olha, e campo de visão
  var lugar = null, data = null;
  var sel = { cons: -1, estrela: -1 };
  var precisaRender = false;
  var ponteiros = {}, toque = null, pinca = null;

  /* Dicas de identificação (texto próprio), por código IAU */
  var DICAS = {
    UMa: 'O Carro. Prolongue a linha das duas estrelas da frente (Dubhe e Merak) cerca de cinco vezes para chegar à Estrela Polar.',
    Cas: 'Um W ou M, do lado oposto da Polar em relação à Ursa Maior.',
    Ori: 'Três estrelas alinhadas (o cinturão). Betelgeuse é avermelhada e Rigel é branca-azulada.',
    Cyg: 'A Cruz do Norte, com Deneb na cauda. Está na Via Láctea.',
    Lyr: 'Vega, muito brilhante, quase no zénite no verão.',
    Aql: 'Altair, a estrela central do Triângulo de Verão (com Vega e Deneb).',
    Gem: 'Castor e Pollux, duas estrelas quase iguais lado a lado.',
    Leo: 'Regulus na base de uma foice em forma de interrogação.',
    Sco: 'Antares, avermelhada, com a cauda curva. Visível sobretudo no verão, a sul.',
    Aur: 'Capella, muito brilhante, a norte, perto da Ursa Maior.',
    Boo: 'Arcturus, laranja. Siga a curva da cauda da Ursa Maior para a encontrar.',
    CMa: 'Sírius, a estrela mais brilhante do céu noturno.',
    UMi: 'A Polar está na ponta da cauda. O caneco é pequeno e fraco.',
    Cep: 'Forma de casa, perto da Polar, a norte, ao lado de Cassiopeia.',
    Cru: 'Quatro estrelas formam uma cruz pequena e inclinada. Prolongue o eixo maior cerca de quatro vezes e meia para sul para chegar ao polo sul celeste. Ao lado estão as duas estrelas Rigil Kentaurus e Hadar (Centauro), que servem de ponteiros.',
    Sgr: 'O bule: quatro estrelas formam um bule com a tampa virada para o centro da Via Láctea. Visível no verão, a sul.',
    Tau: 'Aldebarã, avermelhada, na ponta de um V. As Plêiades estão perto: um pequeno aglomerado de estrelas.',
    Peg: 'O Grande Quadrado: quatro estrelas formam um quadrado grande, no outono. Andrómeda liga-se a ele.',
    And: 'Liga-se ao Grande Quadrado. Com céu escuro, a galáxia de Andrómeda (M31) aparece como uma mancha fraca.',
    Per: 'Perto de Cassiopeia. Com binóculos vê-se o duplo aglomerado entre as estrelas.',
    Vir: 'Espiga (Spica) é a estrela mais brilhante. Siga a cauda da Ursa Maior até Arcturo e continue até Spica: é o «arco da primavera».'
  };

  /* Cor aproximada a partir do índice B-V */
  function corBv(bv) {
    if (bv == null) return [1, 1, 1];
    if (bv < -0.1) return [0.67, 0.75, 1];
    if (bv < 0.2) return [0.8, 0.84, 1];
    if (bv < 0.5) return [0.97, 0.97, 1];
    if (bv < 0.8) return [1, 0.96, 0.92];
    if (bv < 1.2) return [1, 0.9, 0.7];
    return [1, 0.8, 0.44];
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v, casas) { var c = casas || 0; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toLocaleString('pt-PT', { minimumFractionDigits: c, maximumFractionDigits: c }); }

  function prepararDados() {
    var estrelas = CEU_ESTRELAS.map(function (r) {
      var des = r[6] || '';
      var partes = des.split(' ');
      return { hip: r[0], ra: r[1], dec: r[2], mag: r[3], bv: r[4], nome: r[5] || '', desig: des,
        cons: partes.length > 1 ? partes[partes.length - 1] : '',
        cor: corBv(r[4]), tamanho: Math.max(1.2, 6.2 - 1.1 * (r[3] + 1.5)), alt: -90, az: 0 };
    });
    var constelacoes = CEU_CONSTELACOES.map(function (c, i) {
      var vert = 0, sx = 0, sy = 0, sz = 0, n = 0;
      c.linhas.forEach(function (seg) {
        for (var j = 0; j < seg.length - 1; j++) vert += 2;
        seg.forEach(function (p) {
          var a = p[0] * Math.PI / 180, d = p[1] * Math.PI / 180;
          sx += Math.cos(d) * Math.cos(a); sy += Math.cos(d) * Math.sin(a); sz += Math.sin(d); n++;
        });
      });
      var ra0 = Math.atan2(sy, sx) * 180 / Math.PI, dec0 = Math.atan2(sz, Math.hypot(sx, sy)) * 180 / Math.PI;
      if (ra0 < 0) ra0 += 360;
      return { id: c.id, nome: c.nome, segs: c.linhas, vertices: vert, ra0: ra0, dec0: dec0,
        vi0: 0, vi1: 0, alt: -90, az: 0, tela: null, index: i };
    });
    var total = 0;
    constelacoes.forEach(function (c) { total += c.vertices; });
    return { estrelas: estrelas, constelacoes: constelacoes, vertices: total };
  }

  function altAzDe(ra, dec) { return mapaHorizontal(ra / 15, dec, lugar.lat, lugar.lon, data); }

  /* Direção no céu (x = leste, y = cima, z = -norte, como a câmara olha por defeito para o norte) */
  function vetor(alt, az) {
    var a = alt * MAPA_RAD, z = az * MAPA_RAD;
    return [R * Math.cos(a) * Math.sin(z), R * Math.sin(a), -R * Math.cos(a) * Math.cos(z)];
  }

  function indicePorId(id) {
    for (var i = 0; i < dados.constelacoes.length; i++) if (dados.constelacoes[i].id === id) return i;
    return -1;
  }

  /* Melhor hora nas próximas 24 h: altitude máxima de uma constelação */
  function melhorHora(c) {
    var melhor = { alt: -90, t: null, az: 0 };
    for (var m = 0; m <= 24 * 60; m += 10) {
      var t = new Date(data.getTime() + m * 60000);
      var h = mapaHorizontal(c.ra0 / 15, c.dec0, lugar.lat, lugar.lon, t);
      if (h.alt > melhor.alt) melhor = { alt: h.alt, t: t, az: h.az };
    }
    return melhor;
  }

  function descreveDirecao(alt, az) {
    if (alt <= 0) return 'abaixo do horizonte';
    return 'a ' + mapaCardeal(az) + ', com altitude de ~' + num(alt, 0) + '° (azimute ~' + num(az, 0) + '°)';
  }

  function atualizarEstrelas() {
    var pos = cena.posEstrelas, tam = cena.tamEstrelas;
    dados.estrelas.forEach(function (e, i) {
      var h = altAzDe(e.ra, e.dec);
      e.alt = h.alt; e.az = h.az;
      var v = vetor(h.alt, h.az);
      pos[3 * i] = v[0]; pos[3 * i + 1] = v[1]; pos[3 * i + 2] = v[2];
      tam[i] = h.alt > 0 ? e.tamanho : 0;
    });
    cena.geomEstrelas.attributes.position.needsUpdate = true;
    cena.geomEstrelas.attributes.aTamanho.needsUpdate = true;
  }

  function atualizarLinhas() {
    var pos = cena.posLinhas, k = 0;
    dados.constelacoes.forEach(function (c) {
      c.vi0 = k;
      c.segs.forEach(function (seg) {
        for (var j = 0; j < seg.length - 1; j++) {
          [seg[j], seg[j + 1]].forEach(function (p) {
            var h = altAzDe(p[0], p[1]);
            var v = vetor(h.alt, h.az);
            pos[3 * k] = v[0]; pos[3 * k + 1] = v[1]; pos[3 * k + 2] = v[2];
            k++;
          });
        }
      });
      c.vi1 = k;
      var h0 = altAzDe(c.ra0, c.dec0);
      c.alt = h0.alt; c.az = h0.az;
    });
    cena.geomLinhas.attributes.position.needsUpdate = true;
    pintarLinhas();
  }

  /* Cor das linhas: normal, destacada se selecionada, e as que estão abaixo do horizonte ficam escuras */
  function pintarLinhas() {
    if (!cena) return;
    var cor = cena.corLinhas;
    dados.constelacoes.forEach(function (c, ci) {
      var r = 0.36, g = 0.54, b = 0.76;
      if (ci === sel.cons) { r = 1; g = 0.82; b = 0.4; }
      for (var k = c.vi0; k < c.vi1; k++) { cor[3 * k] = r; cor[3 * k + 1] = g; cor[3 * k + 2] = b; }
    });
    cena.geomLinhas.attributes.color.needsUpdate = true;
  }

  function atualizarDetalhe() {
    var el = cena && cena.detalhe;
    if (!el) return;
    if (sel.estrela >= 0) {
      var e = dados.estrelas[sel.estrela];
      var ci = indicePorId(e.cons);
      var titulo = e.nome || e.desig || ('HIP ' + e.hip);
      var linhas = ['<h3>' + esc(titulo) + '</h3>'];
      if (e.desig) linhas.push('<p class="note">' + esc(e.desig) + ' · HIP ' + e.hip + '</p>');
      linhas.push('<p><strong>Magnitude:</strong> ' + num(e.mag, 1) + ' (quanto menor, mais brilhante).</p>');
      linhas.push('<p><strong>Onde está agora:</strong> ' + esc(descreveDirecao(e.alt, e.az)) + '.</p>');
      if (ci >= 0) linhas.push('<p><strong>Constelação:</strong> ' + esc(dados.constelacoes[ci].nome) + ' (toque nela para ver como identificar).</p>');
      el.innerHTML = linhas.join('');
      return;
    }
    if (sel.cons >= 0) {
      var c = dados.constelacoes[sel.cons];
      var melhor = melhorHora(c);
      var princ = dados.estrelas.filter(function (e) { return e.cons === c.id && e.mag <= 3; })
        .sort(function (a, b) { return a.mag - b.mag; }).slice(0, 6);
      var linhas2 = ['<h3>' + esc(c.nome) + '</h3>', '<p class="note">' + esc(c.id) + ' · constelação da IAU</p>'];
      linhas2.push('<p><strong>Como identificar:</strong> ' + esc(DICAS[c.id] || 'Sem dica própria ainda. Use as estrelas principais abaixo como referência.') + '</p>');
      linhas2.push('<p><strong>Agora:</strong> ' + esc(descreveDirecao(c.alt, c.az)) + '.</p>');
      var hora = melhor.t ? melhor.t.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }) : '–';
      linhas2.push('<p><strong>Melhor hora nas próximas 24 h:</strong> ' + esc(hora) + ', ' + esc(descreveDirecao(melhor.alt, melhor.az)) + '.</p>');
      if (princ.length) {
        linhas2.push('<p><strong>Estrelas principais:</strong></p><ul class="ceu3d-lista">' + princ.map(function (e) {
          var nome = (e.nome ? e.nome + ' ' : '') + (e.desig ? '(' + e.desig + ')' : '');
          return '<li>' + esc(nome || ('HIP ' + e.hip)) + ' · mag ' + num(e.mag, 1) + '</li>';
        }).join('') + '</ul>');
      }
      el.innerHTML = linhas2.join('');
      return;
    }
    el.innerHTML = '<p class="note">Toque numa constelação (nome a amarelo) ou numa estrela brilhante para ver a informação. Altitude 0° é o horizonte e 90° é o ponto por cima da cabeça.</p>';
  }

  function paraTela(v) {
    var p = new THREE.Vector3(v[0], v[1], v[2]).project(cena.camara);
    return { x: (p.x + 1) / 2 * cena.largura, y: (1 - p.y) / 2 * cena.altura, visivel: p.z > -1 && p.z < 1 && p.x > -1.2 && p.x < 1.2 && p.y > -1.2 && p.y < 1.2 };
  }

  function atualizarRotulos() {
    dados.constelacoes.forEach(function (c) {
      var v = vetor(c.alt, c.az);
      var t = c.alt > 0 ? paraTela(v) : null;
      c.tela = t && t.visivel ? t : null;
      c.el.style.display = c.tela ? 'block' : 'none';
      if (c.tela) { c.el.style.left = c.tela.x + 'px'; c.el.style.top = c.tela.y + 'px'; }
      c.el.classList.toggle('sel', sel.cons === c.index);
    });
    cena.rotulosEstrelas.forEach(function (r) {
      var e = dados.estrelas[r.i];
      var t = e.alt > 0 ? paraTela(vetor(e.alt, e.az)) : null;
      var mostra = t && t.visivel;
      r.el.style.display = mostra ? 'block' : 'none';
      if (mostra) { r.el.style.left = t.x + 'px'; r.el.style.top = t.y + 'px'; }
    });
    cena.pontos.forEach(function (p) {
      var t = paraTela(vetor(p.alt, p.az));
      p.el.style.display = t.visivel ? 'block' : 'none';
      if (t.visivel) { p.el.style.left = t.x + 'px'; p.el.style.top = t.y + 'px'; }
    });
  }

  function desenhar() {
    if (!cena || !precisaRender) return;
    precisaRender = false;
    var yaw = vista.yaw * MAPA_RAD, pit = vista.pitch * MAPA_RAD;
    cena.camara.fov = vista.fov;
    cena.camara.updateProjectionMatrix();
    cena.camara.lookAt(Math.cos(pit) * Math.sin(yaw), Math.sin(pit), -Math.cos(pit) * Math.cos(yaw));
    cena.camara.updateMatrixWorld();
    cena.renderer.render(cena.cena, cena.camara);
    atualizarRotulos();
  }

  function pedir() {
    if (precisaRender) return;
    precisaRender = true;
    requestAnimationFrame(desenhar);
  }

  function tocar(x, y) {
    var w = cena.largura, h = cena.altura;
    var melhor = -1, dmin = 14;
    dados.estrelas.forEach(function (e, i) {
      if (e.alt <= 0 || e.mag > 4.5) return;
      var t = paraTela(vetor(e.alt, e.az));
      if (!t.visivel) return;
      var d = Math.hypot(t.x - x, t.y - y);
      if (d < dmin) { dmin = d; melhor = i; }
    });
    if (melhor >= 0) {
      sel.estrela = melhor;
      var ci = indicePorId(dados.estrelas[melhor].cons);
      sel.cons = ci;
    } else {
      var c = -1, dc = 44;
      dados.constelacoes.forEach(function (k, ci2) {
        if (!k.tela) return;
        var d = Math.hypot(k.tela.x - x, k.tela.y - y);
        if (d < dc) { dc = d; c = ci2; }
      });
      if (c >= 0 && c === sel.cons) { sel.cons = -1; }
      else if (c >= 0) { sel.cons = c; }
      else { sel.cons = -1; }
      sel.estrela = -1;
    }
    pintarLinhas();
    atualizarDetalhe();
    pedir();
  }

  function distancia(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  function ligarEventos(el) {
    el.addEventListener('pointerdown', function (e) {
      ponteiros[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      var ids = Object.keys(ponteiros);
      if (ids.length === 1) {
        toque = { x: e.clientX, y: e.clientY, t: Date.now(), movido: 0 };
      } else if (ids.length === 2) {
        toque = null;
        var a = ponteiros[ids[0]], b = ponteiros[ids[1]];
        pinca = { d0: distancia(a, b), fov0: vista.fov };
      }
    });
    el.addEventListener('pointermove', function (e) {
      var p = ponteiros[e.pointerId];
      if (!p) return;
      var ids = Object.keys(ponteiros);
      if (ids.length === 1) {
        var dx = e.clientX - p.x, dy = e.clientY - p.y;
        var k = vista.fov / Math.max(1, el.clientHeight);
        vista.yaw -= dx * k;
        vista.pitch = Math.max(-30, Math.min(89, vista.pitch + dy * k));
        if (toque) toque.movido += Math.abs(dx) + Math.abs(dy);
      } else if (ids.length >= 2 && pinca) {
        ponteiros[e.pointerId] = { x: e.clientX, y: e.clientY };
        var a = ponteiros[ids[0]], b = ponteiros[ids[1]];
        var d = Math.max(1, distancia(a, b));
        vista.fov = Math.max(12, Math.min(90, pinca.fov0 * pinca.d0 / d));
      }
      ponteiros[e.pointerId] = { x: e.clientX, y: e.clientY };
      pedir();
    });
    function acabar(e) {
      var antes = Object.keys(ponteiros).length;
      delete ponteiros[e.pointerId];
      if (Object.keys(ponteiros).length === 0) pinca = null;
      if (toque && antes === 1 && Date.now() - toque.t < 450 && toque.movido < 10) {
        var r = el.getBoundingClientRect();
        tocar(e.clientX - r.left, e.clientY - r.top);
      }
      toque = null;
    }
    el.addEventListener('pointerup', acabar);
    el.addEventListener('pointercancel', acabar);
    el.addEventListener('wheel', function (e) {
      e.preventDefault();
      vista.fov = Math.max(12, Math.min(90, vista.fov + e.deltaY * 0.05));
      pedir();
    }, { passive: false });
  }

  var CSS = '.ceu3d{position:relative;max-width:560px;margin:8px auto}' +
    '.ceu3d-tela{position:relative;width:100%;border:1px solid #2a3c52;border-radius:6px;overflow:hidden;background:#050b16}' +
    '.ceu3d-rotulos{position:absolute;inset:0;pointer-events:none;overflow:hidden}' +
    '.ceu3d-rotulo{position:absolute;left:0;top:0;white-space:nowrap;font-size:12px;font-weight:700;color:#ffd166;text-shadow:0 0 3px #000,0 0 3px #000;transform:translate(-50%,-130%);display:none}' +
    '.ceu3d-rotulo.estrela{color:#cfe2ff;font-weight:400;font-size:11px}' +
    '.ceu3d-rotulo.sel{color:#fff;font-size:14px}' +
    '.ceu3d-cardeal{position:absolute;left:0;top:0;color:#9fc3ff;font-size:13px;font-weight:700;transform:translate(-50%,-50%);text-shadow:0 0 3px #000}' +
    '.ceu3d-detalhe{margin-top:10px;min-height:60px}' +
    '.ceu3d-lista{margin:4px 0 0 18px;padding:0}' +
    '.ceu3d-ajuda{margin-top:6px}';

  function montarCena(caixa) {
    if (!document.getElementById('ceu3d-estilo')) {
      var st = document.createElement('style');
      st.id = 'ceu3d-estilo';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var wrap = document.createElement('div');
    wrap.className = 'ceu3d';
    wrap.innerHTML = '<div class="ceu3d-tela"><div class="ceu3d-rotulos"></div></div>' +
      '<p class="note ceu3d-ajuda">Arraste para girar · pinça ou roda do rato para aproximar · toque numa constelação ou estrela.</p>' +
      '<div class="ceu3d-detalhe"></div>';
    caixa.innerHTML = '';
    caixa.appendChild(wrap);
    var tela = wrap.querySelector('.ceu3d-tela');
    var rot = wrap.querySelector('.ceu3d-rotulos');
    var renderer = new THREE.WebGLRenderer({ antialias: true });
    var px = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(px);
    renderer.setClearColor(0x050b16, 1);
    tela.insertBefore(renderer.domElement, rot);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    var cenaT = new THREE.Scene();
    var camara = new THREE.PerspectiveCamera(vista.fov, 1, 0.1, 1000);
    var n = dados.estrelas.length;
    var posEstrelas = new Float32Array(n * 3), tamEstrelas = new Float32Array(n), corEstrelas = new Float32Array(n * 3);
    dados.estrelas.forEach(function (e, i) { corEstrelas[3 * i] = e.cor[0]; corEstrelas[3 * i + 1] = e.cor[1]; corEstrelas[3 * i + 2] = e.cor[2]; });
    var geomEstrelas = new THREE.BufferGeometry();
    geomEstrelas.setAttribute('position', new THREE.BufferAttribute(posEstrelas, 3));
    geomEstrelas.setAttribute('aTamanho', new THREE.BufferAttribute(tamEstrelas, 1));
    geomEstrelas.setAttribute('aCor', new THREE.BufferAttribute(corEstrelas, 3));
    var matEstrelas = new THREE.ShaderMaterial({
      uniforms: { uPx: { value: px } },
      vertexShader: 'attribute float aTamanho; attribute vec3 aCor; uniform float uPx; varying vec3 vCor;\n' +
        'void main() { vCor = aCor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aTamanho * uPx; }',
      fragmentShader: 'varying vec3 vCor;\n' +
        'void main() { float d = length(gl_PointCoord - vec2(0.5)); float a = smoothstep(0.5, 0.1, d); if (a <= 0.0) discard; gl_FragColor = vec4(vCor, a); }',
      transparent: true, depthWrite: false
    });
    cenaT.add(new THREE.Points(geomEstrelas, matEstrelas));

    var posLinhas = new Float32Array(dados.vertices * 3), corLinhas = new Float32Array(dados.vertices * 3);
    var geomLinhas = new THREE.BufferGeometry();
    geomLinhas.setAttribute('position', new THREE.BufferAttribute(posLinhas, 3));
    geomLinhas.setAttribute('color', new THREE.BufferAttribute(corLinhas, 3));
    cenaT.add(new THREE.LineSegments(geomLinhas, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9 })));

    function anel(alt, cor, opac) {
      var pts = [];
      for (var a = 0; a <= 360; a += 3) {
        var v = vetor(alt, a);
        pts.push(new THREE.Vector3(v[0], v[1], v[2]));
      }
      var g = new THREE.BufferGeometry().setFromPoints(pts);
      cenaT.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: opac })));
    }
    anel(0, 0x3b6ea5, 0.7);
    anel(30, 0x1f3a5a, 0.5);
    anel(60, 0x1f3a5a, 0.5);

    /* Chão: hemisfério inferior escuro, para esconder o que está abaixo do horizonte */
    var chao = new THREE.Mesh(new THREE.SphereGeometry(R - 3, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x060b12, side: THREE.BackSide }));
    cenaT.add(chao);

    var rotulosEstrelas = [];
    var pontos = [];
    dados.constelacoes.forEach(function (c) {
      var el = document.createElement('div');
      el.className = 'ceu3d-rotulo';
      el.textContent = c.nome;
      rot.appendChild(el);
      c.el = el;
    });
    dados.estrelas.forEach(function (e, i) {
      if (e.mag > 2 || !e.nome) return;
      var el = document.createElement('div');
      el.className = 'ceu3d-rotulo estrela';
      el.textContent = e.nome;
      rot.appendChild(el);
      rotulosEstrelas.push({ i: i, el: el });
    });
    [['N', 0], ['E', 90], ['S', 180], ['O', 270]].forEach(function (l) {
      var el = document.createElement('div');
      el.className = 'ceu3d-cardeal';
      el.textContent = l[0];
      rot.appendChild(el);
      pontos.push({ alt: 0, az: l[1], el: el });
    });

    cena = {
      renderer: renderer, cena: cenaT, camara: camara, largura: 1, altura: 1, detalhe: wrap.querySelector('.ceu3d-detalhe'),
      geomEstrelas: geomEstrelas, geomLinhas: geomLinhas, posEstrelas: posEstrelas, tamEstrelas: tamEstrelas,
      posLinhas: posLinhas, corLinhas: corLinhas, rotulosEstrelas: rotulosEstrelas, pontos: pontos, tela: tela
    };
    ligarEventos(renderer.domElement);
    function medir() {
      var w = Math.max(200, tela.clientWidth);
      var h = Math.round(Math.min(w, 520));
      renderer.setSize(w, h, false);
      renderer.domElement.style.height = h + 'px';
      camara.aspect = w / h;
      camara.updateProjectionMatrix();
      cena.largura = w; cena.altura = h;
      pedir();
    }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(medir).observe(tela);
    window.addEventListener('resize', medir);
    medir();
    return true;
  }

  function carregarTHREE() {
    if (THREE) return Promise.resolve(THREE);
    return import('./vendor/three/three.module.min.js').then(function (m) { THREE = m; return m; });
  }

  return {
    /* Prepara e mostra a cena na caixa dada. Resolve true se o 3D está pronto, false se deve usar o 2D. */
    montar: function (caixa) {
      if (estado === 'falhou') return Promise.resolve(false);
      if (estado === 'pronto') {
        if (!caixa.contains(cena.tela)) montarCena(caixa);
        return Promise.resolve(true);
      }
      if (!promessa) {
        estado = 'a-carregar';
        promessa = carregarTHREE().then(function () {
          if (!window.WebGLRenderingContext) throw new Error('sem WebGL');
          if (!dados) dados = prepararDados();
          montarCena(caixa);
          estado = 'pronto';
          return true;
        }).catch(function (err) {
          console.warn('Céu 3D indisponível:', err);
          estado = 'falhou';
          return false;
        });
      }
      return promessa;
    },
    atualizar: function (lugarNovo, dataNova, rumo) {
      if (estado !== 'pronto' || !cena) return;
      if (rumo != null) vista.yaw = rumo;
      /* Recalcula só quando muda o local, o minuto ou a hora escolhida; o sensor da bússola chama muitas vezes */
      var chave = lugarNovo.lat.toFixed(3) + ',' + lugarNovo.lon.toFixed(3) + ',' + Math.floor(dataNova.getTime() / 60000);
      if (chave !== cena.chave) {
        cena.chave = chave;
        lugar = lugarNovo; data = dataNova;
        atualizarEstrelas();
        atualizarLinhas();
        atualizarDetalhe();
      }
      pedir();
    },
    ativo: function () { return estado === 'pronto'; }
  };
})();
