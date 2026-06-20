'use strict';

/* ============================================================
   CONFIG DO QUIZ — edite os textos/opções/emojis aqui
   tipo: 'unica' (lista) | 'texto'
   layout: 'grid' -> 2 colunas com emoji grande (default = lista)
   opção pode ter { label, valor, emoji, sub }  (sub = sublegenda)
   ============================================================ */

// --- BLOCO 1: 5 perguntas (antes do Vídeo 1) ---
const BLOCO1 = [
  {id:'rejuv', tipo:'unica', titulo:'Quantos anos você gostaria de rejuvenescer com a vitamina oculta?',
   opcoes:[{label:'Até 5 anos',valor:'ate-5',emoji:'🎯'},{label:'5 a 10 anos',valor:'5-10',emoji:'✨'},
           {label:'10 a 15 anos',valor:'10-15',emoji:'🔥'},{label:'15 a 20 anos',valor:'15-20',emoji:'⚡'},
           {label:'Mais de 20 anos',valor:'mais-20',emoji:'💎'}]},
  {id:'idade', tipo:'unica', titulo:'Qual é a sua idade?',
   opcoes:[{label:'Menos de 25',valor:'menos-25',emoji:'👧'},{label:'25 a 34',valor:'25-34',emoji:'👩'},
           {label:'35 a 44',valor:'35-44',emoji:'💁‍♀️'},{label:'45 a 54',valor:'45-54',emoji:'🧖‍♀️'},
           {label:'55 ou mais',valor:'55+',emoji:'👵'}]},
  {id:'classificacao', tipo:'unica', layout:'foto', cols:3, titulo:'Como você classificaria a sua pele hoje?',
   opcoes:[{label:'Inicial',sub:'Primeiros sinais',valor:'inicial',img:'images/pele-saudavel.png'},
           {label:'Avançado',sub:'Rugas e flacidez',valor:'avancado',img:'images/pele-primeiros.png'},
           {label:'Acentuado',sub:'Envelhecimento visível',valor:'acentuado',img:'images/pele-visiveis.png'}]},
  {id:'area', tipo:'unica', layout:'foto', cols:2, titulo:'Em qual área você gostaria de rejuvenescer mais?',
   opcoes:[{label:'Rosto',sub:'rugas e linhas finas',valor:'rosto',img:'images/area-rosto.png'},
           {label:'Olhos',sub:'pés de galinha e olheiras',valor:'olhos',img:'images/area-olhos.png'},
           {label:'Pescoço/colo',sub:'flacidez',valor:'pescoco-colo',img:'images/area-colo.png'},
           {label:'Mãos',sub:'manchas e pele fina',valor:'maos',img:'images/area-maos.png'}]},
];

// --- BLOCO 2: 6 perguntas (entre o Vídeo 1 e o Vídeo 2) — adaptadas do funil Sal Azul ---
const BLOCO2 = [
  {id:'idade_exata', tipo:'slider', titulo:'Qual é a sua idade exata?', min:25, max:90, default:40, unidade:'anos',
   justificativa:'Baseado nisso, ajustaremos a concentração ideal da vitamina oculta para a sua pele!', botao:'Continuar'},
  {id:'elasticidade', tipo:'slider', titulo:'Puxe levemente a pele do rosto e solte. Quantos segundos ela leva pra voltar ao normal?',
   min:0, max:10, default:2, unidade:'s',
   justificativa:'Usaremos esse tempo para medir a firmeza da sua pele e personalizar o seu protocolo da vitamina oculta.', botao:'Continuar'},
  {id:'idade_alvo', tipo:'slider', titulo:'Pra qual idade você quer rejuvenescer sua pele?', min:25, max:60, default:35, unidade:'anos',
   justificativa:'Baseado nisso, ajustamos a dosagem ideal da vitamina oculta pra te levar até lá!', botao:'Continuar'},
  {id:'impacto', tipo:'unica', titulo:'Como o envelhecimento da sua pele impacta sua vida hoje?',
   opcoes:[{label:'Evito tirar fotos por vergonha',valor:'fotos',emoji:'📷'},
           {label:'Meu parceiro não me olha mais com desejo',valor:'parceiro',emoji:'💔'},
           {label:'Me sinto menos confiante',valor:'confianca',emoji:'😔'},
           {label:'Evito encontros ou situações sociais',valor:'social',emoji:'🏠'},
           {label:'Afeta minha energia e disposição',valor:'energia',emoji:'😮‍💨'},
           {label:'Me sinto mais velha do que realmente sou',valor:'mais-velha',emoji:'🪞'},
           {label:'Nenhuma dessas',valor:'nenhuma',emoji:'✋'}]},
  {id:'satisfacao', tipo:'unica', titulo:'Você está satisfeita com a sua aparência?',
   opcoes:[{label:'Não, me incomodo com as rugas e a flacidez',valor:'nao',emoji:'😔'},
           {label:'Mais ou menos, sei que posso melhorar',valor:'mais-ou-menos',emoji:'😐'},
           {label:'Não, quero rejuvenescer e me sentir bonita de novo',valor:'rejuvenescer',emoji:'💪'}]},
  {id:'impede', tipo:'unica', titulo:'O que mais te impede de rejuvenescer hoje?',
   opcoes:[{label:'Falta de tempo / rotina corrida',valor:'tempo',emoji:'⏰'},
           {label:'Não sei qual produto realmente funciona',valor:'nao-sei',emoji:'🧴'},
           {label:'Já tentei de tudo e nada funciona',valor:'nada-funciona',emoji:'🙅‍♀️'},
           {label:'Tratamentos caros ou difíceis (Botox, procedimentos)',valor:'caros',emoji:'💸'},
           {label:'Sinto que é da minha idade / genética',valor:'genetica',emoji:'🧬'}]},
  {id:'sol', tipo:'unica', titulo:'Como está a sua exposição ao sol no dia a dia?',
   opcoes:[{label:'Muito sol, sem protetor',valor:'muito',emoji:'☀️'},
           {label:'Sol moderado, às vezes uso protetor',valor:'moderado',emoji:'🌤️'},
           {label:'Sempre uso protetor solar',valor:'protetor',emoji:'🧴'},
           {label:'Quase não me exponho ao sol',valor:'pouco',emoji:'🏠'}]},
  {id:'sono', tipo:'unica', titulo:'Quantas horas de sono você tem por noite?',
   opcoes:[{label:'Menos de 5 horas',valor:'m5',emoji:'😵'},{label:'Entre 5 e 7 horas',valor:'5-7',emoji:'😐'},
           {label:'Entre 7 e 9 horas',valor:'7-9',emoji:'😊'},{label:'Mais de 9 horas',valor:'m9',emoji:'😴'}]},
  {id:'rotina', tipo:'unica', titulo:'Como é a sua rotina hoje?',
   opcoes:[{label:'Trabalho fora e tenho uma rotina corrida',valor:'corrida',emoji:'🏃‍♀️'},
           {label:'Trabalho/estudo muito tempo em telas ou luz artificial',valor:'telas',emoji:'💻'},
           {label:'Minha rotina é estressante e irregular',valor:'estresse',emoji:'😰'},
           {label:'Cuido da casa e dos filhos no dia a dia',valor:'casa',emoji:'👩‍👧'}]},
  {id:'objetivo', tipo:'unica', titulo:'Qual é a pele que você quer conquistar?',
   opcoes:[{label:'Firme',sub:'Pele lisa e sem flacidez',valor:'firme',emoji:'✨'},
           {label:'Radiante',sub:'Viço e luminosidade de volta',valor:'radiante',emoji:'💧'},
           {label:'Rejuvenescida',sub:'Rugas suavizadas e aparência mais jovem',valor:'rejuvenescida',emoji:'🌸'}]},
  {id:'nome', tipo:'texto', titulo:'Qual é o seu nome?',
   subtitulo:'Vamos usar seu nome para montar seu protocolo da vitamina oculta personalizado para você. ✨'},
];

const PERGUNTAS = [...BLOCO1, ...BLOCO2];
const VIDEO1_APOS = BLOCO1.length; // mostra o Vídeo 1 após o bloco 1

/* ============================================================
   CONFIG DAS OFERTAS / VÍDEOS — substituir placeholders pelos reais
   Cole o embed do player Vturb (vertical) em cada vídeo.
   O player pode liberar o botão chamando window.liberarVideo1() / window.liberarReceita().
   ============================================================ */
const OFERTA = {
  video1Embed: '', video1Segundos: 4, travarVideo1: true,    // Vídeo 1 (meio do funil) — botão "Continuar" libera após o delay/pitch
  video2Embed: '', video2Segundos: 4, travarVideo2: true,    // Vídeo 2 (VSL final) — receita aparece sozinha após o delay/pitch
  // Fotos antes/depois que passam no topo da tela de análise (ex.: ['images/ad-1.jpg','images/ad-2.jpg'])
  transformacoes: [],
  produtoImg: 'images/produto.png', // mockup do frasco Derma Bloom (placeholder se não existir)
  pacotes: [
    {frascos:'1 Frasco', tag:'1 mês', img:'images/produto.png',
     precoFrascoDe:'', total:'R$ 197,00', totalDe:'R$ 459', frete:'+ R$ 15,00 frete',
     cta:'COMPRE AGORA', link:'#'},
    {frascos:'3 Frascos', tag:'3 meses', desconto:'-75%', selo:'MAIS ESCOLHIDO', destaque:true,
     promo:'Compre 2 e ganhe 1 grátis!', img:'images/produto-3.jpg',
     parcela:'R$ 28,65', parcelaLabel:'em 8x', precoFrascoDe:'R$ 199,00/frasco',
     frete:'Frete GRÁTIS!', total:'R$ 197,00', totalDe:'R$ 783',
     social:'Mais de 16.847 pessoas escolheram esse pacote', cta:'COMPRE AGORA', link:'#'},
    {frascos:'5 Frascos', tag:'5 meses', sub:'Protocolo completo', img:'images/produto-5.jpg',
     parcela:'R$ 49,75', parcelaLabel:'em 12x', precoFrascoDe:'R$ 199,00/frasco',
     aVista:'ou R$ 597 à vista', frete:'Frete GRÁTIS!', total:'R$ 597,00', totalDe:'R$ 1.369',
     cta:'INDISPONÍVEL', indisponivel:true, link:'#'},
  ],
  depoimentos: [
    {nome:'Ana', resultado:'Pele renovada', tempo:'em 3 meses', antes:'', depois:''},
    {nome:'Beatriz', resultado:'−8 anos na pele', tempo:'em 4 meses', antes:'', depois:''},
    {nome:'Celeste', resultado:'Manchas reduzidas', tempo:'em 5 meses', antes:'', depois:''},
    {nome:'Marcia', resultado:'Mais firmeza e viço', tempo:'em 3 meses', antes:'', depois:''},
    {nome:'Fernanda', resultado:'Rugas suavizadas', tempo:'em 4 meses', antes:'', depois:''},
    {nome:'Patrícia', resultado:'Pele iluminada', tempo:'em 2 meses', antes:'', depois:''},
  ],
  faq: [
    {q:'O que é o Derma Bloom?', a:'É um suplemento natural em pó da FlyLabs que age de dentro pra fora, ajudando no rejuvenescimento e na renovação da pele.'},
    {q:'Em quanto tempo verei resultados?', a:'A maioria percebe a pele mais viçosa e hidratada nas primeiras semanas, com resultados mais visíveis a partir de 30 dias de uso contínuo.'},
    {q:'É seguro?', a:'Sim. Produzido em instalação registrada na Anvisa e certificada por Boas Práticas de Fabricação (BPF). 100% natural, sem estimulantes ou substâncias sintéticas.'},
    {q:'Quantos frascos devo comprar?', a:'Para um resultado completo de rejuvenescimento, recomendamos o protocolo de 3 a 5 frascos, com uso contínuo por alguns meses.'},
    {q:'E se não funcionar para mim?', a:'Você está protegida pela garantia de 90 dias: devolva os frascos (mesmo vazios) e receba 100% do valor de volta.'},
    {q:'Posso tomar junto com outros suplementos ou medicamentos?', a:'O produto é natural, mas se você faz uso de medicamentos prescritos, consulte seu médico antes de iniciar.'},
    {q:'Em quanto tempo receberei meu pedido?', a:'Pedidos são processados em até 24 horas. Entrega em 3 a 7 dias úteis em todo o Brasil.'},
    {q:'Como devo usar?', a:'Basta dissolver a dose indicada em água e tomar uma vez ao dia, de preferência sempre no mesmo horário.'},
    {q:'O pagamento é único?', a:'Sim. Pagamento único, sem assinaturas ou cobranças recorrentes.'},
    {q:'O que devo fazer agora?', a:'Escolha seu protocolo acima e clique em comprar para garantir sua oferta com frete grátis.'},
  ],
};

/* ============================================================
   ESTADO + PERSISTÊNCIA
   ============================================================ */
let respostas = {};
let etapaAtual = 0;

function salvar(){
  localStorage.setItem('dermabloom_respostas', JSON.stringify(respostas));
  localStorage.setItem('dermabloom_etapa', String(etapaAtual));
}

function atualizarProgresso(){
  const pct = Math.round(((etapaAtual+1) / PERGUNTAS.length) * 100);
  document.getElementById('barra-progresso-fill').style.width = pct + '%';
  document.getElementById('etapa-label').textContent = `Etapa ${etapaAtual+1} de ${PERGUNTAS.length}`;
  document.getElementById('etapa-pct').textContent = pct + '%';
  document.getElementById('progress-info').hidden = false;
  document.getElementById('barra-progresso').hidden = false;
}

/* ============================================================
   RENDER DO QUIZ
   ============================================================ */
function renderEtapa(i){
  const p = PERGUNTAS[i];
  const tela = document.getElementById('tela-quiz');
  let html = `<div class="etapa-anim">`;
  html += `<h2 class="q-titulo">${p.titulo}</h2>`;
  if(p.subtitulo) html += `<p class="q-sub">${p.subtitulo}</p>`;

  if(p.tipo === 'unica' && p.layout === 'foto'){
    html += `<div class="q-foto" style="grid-template-columns:repeat(${p.cols||2},1fr)">`;
    for(const o of p.opcoes){
      html += `<button class="quiz-foto" data-valor="${o.valor}">
        <span class="foto-img${o.img?'':' sem-img'}">${o.img?`<img src="${o.img}" alt="" onerror="this.parentElement.classList.add('sem-img')">`:''}<span class="foto-ph">📷 Foto</span></span>
        <span class="foto-label">${o.label}</span>
        ${o.sub?`<span class="foto-sub">${o.sub}</span>`:''}</button>`;
    }
    html += '</div>';
  } else if(p.tipo === 'unica' && p.layout === 'grid'){
    html += '<div class="q-grid">';
    for(const o of p.opcoes){
      html += `<button class="quiz-card" data-valor="${o.valor}">
        <span class="card-ico">${o.emoji||'🌸'}</span>
        <span class="card-label">${o.label}</span></button>`;
    }
    html += '</div>';
  } else if(p.tipo === 'unica'){
    html += '<div class="q-opcoes">';
    for(const o of p.opcoes){
      html += `<button class="quiz-option" data-valor="${o.valor}">
        <span class="opt-ico">${o.emoji||'•'}</span>
        <span class="opt-textos"><span class="opt-label">${o.label}</span>${o.sub?`<span class="opt-sub">${o.sub}</span>`:''}</span>
        <span class="opt-radio" aria-hidden="true"></span></button>`;
    }
    html += '</div>';
  } else if(p.tipo === 'texto'){
    html += `<input id="q-input" class="q-input" type="text" placeholder="Digite seu nome" autocomplete="off">
             <button id="q-continuar" class="q-continuar">Continuar ➡️</button>`;
  } else if(p.tipo === 'slider'){
    const min = p.min ?? 25, max = p.max ?? 75, def = respostas[p.id] ?? p.default ?? Math.round((min+max)/2);
    html += `<div class="q-slider-val"><span id="slider-num">${def}</span> <small>${p.unidade||''}</small></div>
      <input id="q-slider" class="q-slider" type="range" min="${min}" max="${max}" value="${def}">
      <div class="q-slider-ends"><span>${min}</span><span>${max}</span></div>
      ${p.justificativa?`<p class="q-sub q-justif">${p.justificativa}</p>`:''}
      <button id="q-continuar" class="q-continuar">${p.botao||'Continuar'} ➡️</button>`;
  }
  html += `</div>`;
  tela.innerHTML = html;
  atualizarProgresso();

  if(p.tipo === 'unica'){
    tela.querySelectorAll('[data-valor]').forEach(btn =>
      btn.addEventListener('click', () => {
        btn.classList.add('sel');
        setTimeout(() => responder(p.id, btn.dataset.valor), 260);
      }));
  } else if(p.tipo === 'slider'){
    const sl = tela.querySelector('#q-slider');
    const num = tela.querySelector('#slider-num');
    pintaSlider(sl);
    sl.addEventListener('input', () => { num.textContent = sl.value; pintaSlider(sl); });
    tela.querySelector('#q-continuar').addEventListener('click', () => responder(p.id, sl.value));
  } else if(p.tipo === 'texto'){
    const input = tela.querySelector('#q-input');
    if(respostas[p.id]) input.value = respostas[p.id];
    const avancar = () => {
      const v = input.value.trim();
      if(!v){ input.focus(); return; }
      responder(p.id, v);
    };
    tela.querySelector('#q-continuar').addEventListener('click', avancar);
    input.addEventListener('keydown', e => { if(e.key === 'Enter') avancar(); });
  }
}

function pintaSlider(sl){
  const pct = ((sl.value - sl.min) / (sl.max - sl.min)) * 100;
  sl.style.background = `linear-gradient(90deg, hsl(var(--primary)) ${pct}%, hsl(var(--muted)) ${pct}%)`;
}

function responder(id, valor){ respostas[id] = valor; proximaEtapa(); }

function proximaEtapa(){
  etapaAtual++; salvar();
  if(etapaAtual === VIDEO1_APOS && !respostas.__v1){ mostrarAnaliseSimples(); return; }
  if(etapaAtual >= PERGUNTAS.length){ iniciarAnalise(); return; }
  renderEtapa(etapaAtual);
  window.scrollTo(0,0);
}

/* ============================================================
   VÍDEO 1 (gate no meio do funil — botão "Continuar")
   ============================================================ */
function mostrarAnaliseSimples(){
  document.getElementById('tela-quiz').hidden = true;
  document.getElementById('quiz-header').hidden = true;
  const tela = document.getElementById('tela-analise1'); tela.hidden = false;
  tela.innerHTML = `
    <div class="analise1-card etapa-anim">
      <div class="analise1-ico">📋</div>
      <h2 class="analise1-titulo">Analisando suas respostas...</h2>
      <p class="analise1-sub">Estamos analisando suas respostas e comparando com o perfil de mulheres que tiveram os melhores resultados com a vitamina oculta.</p>
      <div class="analise-barra"><span id="analise1-fill"></span></div>
      <div class="analise-pct" id="analise1-pct">0% concluído</div>
      <div class="analise1-dots"><span class="dot on"></span><span class="dot"></span><span class="dot"></span></div>
    </div>`;
  const fill = document.getElementById('analise1-fill');
  const pctEl = document.getElementById('analise1-pct');
  const dots = [...tela.querySelectorAll('.analise1-dots .dot')];
  const DUR = 3500; const t0 = performance.now();
  function frame(now){
    const p = Math.min(1, (now - t0) / DUR);
    const pct = Math.round(p * 100);
    fill.style.width = pct + '%';
    pctEl.textContent = pct + '% concluído';
    const idx = Math.min(2, Math.floor(p * 3));
    dots.forEach((d,i) => d.classList.toggle('on', i === idx));
    if(p < 1){ requestAnimationFrame(frame); }
    else { tela.hidden = true; mostrarVideo1(); }
  }
  requestAnimationFrame(frame);
}

function mostrarVideo1(){
  document.getElementById('tela-quiz').hidden = true;
  document.getElementById('quiz-header').hidden = true;
  const tela = document.getElementById('tela-video1'); tela.hidden = false;
  const travar = OFERTA.travarVideo1 !== false;
  tela.innerHTML = `
    <div class="vsl-gate etapa-anim">
      <div class="vsl-vert">${OFERTA.video1Embed || '<div class="vsl-placeholder">Vídeo 1 (Vturb)</div>'}</div>
      <p class="vsl-aviso" id="v1-aviso">${travar ? '🔒 Aguardando vídeo para continuar...' : '✓ Vídeo concluído!'}</p>
      <button id="v1-btn" class="cta-finalizar${travar ? ' cta-travado' : ''}">${travar ? '🔒 ' : ''}Finalizar análise e garantir minha vitamina grátis</button>
    </div>`;
  if(travar){
    const fallbackMs = (OFERTA.video1Segundos || 30) * 1000;
    const timer = setTimeout(liberarVideo1Btn, fallbackMs);
    window.liberarVideo1 = () => { clearTimeout(timer); liberarVideo1Btn(); };
    const v = tela.querySelector('.vsl-vert video');
    if(v){ v.addEventListener('ended', () => { clearTimeout(timer); liberarVideo1Btn(); }); }
  } else {
    window.liberarVideo1 = liberarVideo1Btn;
  }
  document.getElementById('v1-btn').addEventListener('click', () => {
    respostas.__v1 = true; salvar();
    tela.hidden = true;
    document.getElementById('tela-quiz').hidden = false;
    document.getElementById('quiz-header').hidden = false;
    renderEtapa(etapaAtual);
    window.scrollTo(0,0);
  });
  window.scrollTo(0,0);
}
function liberarVideo1Btn(){
  const b = document.getElementById('v1-btn');
  if(b){ b.classList.remove('cta-travado'); b.textContent = 'Finalizar análise e garantir minha vitamina grátis'; }
  const a = document.getElementById('v1-aviso');
  if(a){ a.textContent = '✓ Vídeo concluído!'; }
}

/* ============================================================
   ANÁLISE + "IDADE DA PELE"
   ============================================================ */
function calcularIdadePele(){
  // Idade base: usa a idade exata (slider) se houver; senão, a faixa
  const base = Number(respostas.idade_exata) || {'menos-25':24,'25-34':32,'35-44':42,'45-54':52,'55+':60}[respostas.idade] || 40;
  let ajuste = 0;
  if(respostas.classificacao === 'acentuado') ajuste += 3; else if(respostas.classificacao === 'avancado') ajuste += 1; else if(respostas.classificacao === 'inicial') ajuste -= 1;
  const elast = Number(respostas.elasticidade);
  if(!isNaN(elast)){ if(elast > 5) ajuste += 2; else if(elast >= 3) ajuste += 1; else if(elast < 2) ajuste -= 1; }
  if(respostas.sol === 'muito') ajuste += 3; else if(respostas.sol === 'moderado') ajuste += 1; else if(respostas.sol === 'protetor') ajuste -= 1;
  if(respostas.sono === 'm5') ajuste += 3; else if(respostas.sono === 'm9' || respostas.sono === '7-9') ajuste -= 1;
  if(respostas.rotina === 'estresse') ajuste += 1;
  // A pele aparenta no mínimo a idade real declarada
  const min = Number(respostas.idade_exata) || {'menos-25':18,'25-34':25,'35-44':35,'45-54':45,'55+':55}[respostas.idade] || 25;
  return Math.max(min, base + ajuste);
}

function iniciarAnalise(){
  document.getElementById('tela-quiz').hidden = true;
  document.getElementById('quiz-header').hidden = true;
  const tela = document.getElementById('tela-analise'); tela.hidden = false;
  const idade = calcularIdadePele();
  const primeiroNome = respostas.nome ? respostas.nome.split(' ')[0] : '';
  const checklist = [
    'Analisando suas respostas...',
    'Cruzando idade, firmeza da pele e área de maior envelhecimento...',
    'Identificando padrões de células-tronco comuns em mulheres...',
    'Gerando seu protocolo personalizado...'
  ];
  const fotos = (OFERTA.transformacoes && OFERTA.transformacoes.length) ? OFERTA.transformacoes : null;
  const carHTML = fotos
    ? `<img class="transform-img" id="transform-img" src="${fotos[0]}" alt="Antes e depois">`
    : `<div class="transform-ph">Antes &amp; Depois</div>`;
  tela.innerHTML = `
    <div class="analise2 etapa-anim">
      <div class="transform-carousel">${carHTML}</div>
      <div class="analise-card">
        <div class="analise-head"><span>🧪</span> O sistema está analisando o seu perfil...</div>
        <div class="analise-barra"><span id="analise-fill"></span></div>
        <div class="analise-pct" id="analise-pct">0% concluído</div>
      </div>
      <ul class="analise-checklist">
        ${checklist.map((c,i)=>`<li class="check-item${i===0?' done':''}" data-i="${i}"><span class="check-mark">${i===0?'✓':''}</span><span>${c}</span></li>`).join('')}
      </ul>
      <p class="analise-footer">Preparando protocolo${primeiroNome?` para <strong>${primeiroNome}</strong>`:''}...</p>
    </div>`;
  // carrossel de antes/depois
  let ci = 0, carTimer = null;
  if(fotos && fotos.length > 1){
    carTimer = setInterval(() => { ci = (ci+1) % fotos.length; const im = document.getElementById('transform-img'); if(im) im.src = fotos[ci]; }, 1500);
  }
  const fill = document.getElementById('analise-fill');
  const pctEl = document.getElementById('analise-pct');
  const itens = [...document.querySelectorAll('.check-item')];
  const DUR = 5000; const t0 = performance.now();
  function frame(now){
    const p = Math.min(1, (now - t0) / DUR);
    const pct = Math.round(p * 100);
    fill.style.width = pct + '%';
    pctEl.textContent = pct + '% concluído';
    const doneCount = Math.min(checklist.length, Math.floor(p * checklist.length) + 1);
    itens.forEach((li,i) => {
      const done = i < doneCount;
      if(done && !li.classList.contains('done')){ li.classList.add('done'); li.querySelector('.check-mark').textContent = '✓'; }
    });
    if(p < 1){ requestAnimationFrame(frame); }
    else { if(carTimer) clearInterval(carTimer); setTimeout(() => mostrarOferta(idade), 400); }
  }
  requestAnimationFrame(frame);
}

/* ============================================================
   VÍDEO 2 (VSL final) + RECEITA (oferta)
   ============================================================ */
function mostrarOferta(idade){
  document.getElementById('tela-analise').hidden = true;
  const tela = document.getElementById('tela-oferta'); tela.hidden = false;
  const nomeHTML = respostas.nome ? `, <span class="hl-nome">${respostas.nome.split(' ')[0]}</span>` : '';
  const alvo = Number(respostas.idade_alvo);
  const idadeMeta = (alvo && alvo < idade) ? alvo : Math.max(21, idade - 10);
  tela.innerHTML = `
    <div class="vsl-gate etapa-anim">
      <div class="vsl-badge">✓ Análise concluída com sucesso!</div>
      <h2 class="vsl-headline">Analisamos suas respostas${nomeHTML}!</h2>
      <p class="vsl-sub">Agora assista o vídeo para descobrir como usar a <strong>vitamina oculta</strong> para rejuvenescer décadas já nos próximos 90 dias de forma simples e natural...</p>
      <div class="vsl-vert">${OFERTA.video2Embed || '<div class="vsl-placeholder">Vídeo 2 (Vturb)</div>'}</div>
      <div id="gate-lock" class="lock-card">
        <div class="lock-ico">🔒</div>
        <div class="lock-titulo">Protocolo Bloqueado</div>
        <div class="lock-sub">Assista o vídeo para liberar</div>
      </div>
    </div>
    <div class="receita" id="receita" hidden>
      ${renderProtocolo(idade, idadeMeta)}
      <h3 class="oferta-h3">Escolha Seu Protocolo</h3>
      <p class="oferta-sub">Oferta exclusiva por tempo limitado</p>
      <div class="pacotes">${OFERTA.pacotes.map(renderPacote).join('')}</div>
      <div class="selos-confianca"><span>🔒 Compra 100% segura</span><span>💳 Até 12x sem juros</span><span>✅ Satisfação garantida</span></div>
      <section class="resultados">
        <h3>Resultados Reais</h3>
        <p class="resultados-sub">Veja quem já renovou a pele com Derma Bloom</p>
        ${renderDepoimentos()}
      </section>
      <div class="garantia">
        <div class="garantia-selo">90<small>DIAS</small></div>
        <h3>Garantia Total de 90 Dias ✓</h3>
        <p>Estamos tão confiantes nos resultados que oferecemos uma <strong>garantia incondicional de 90 dias</strong>. Se por qualquer motivo você não ficar satisfeita, basta entrar em contato e devolver os frascos — mesmo vazios — que reembolsamos <strong>100% do valor investido</strong>. Sem perguntas. Sem burocracia.</p>
      </div>
      <section class="faq"><h3>Perguntas Frequentes</h3>${montarFAQ()}</section>
      <a href="${(OFERTA.pacotes.find(p=>!p.indisponivel)||{}).link || '#'}" class="cta-final">QUERO COMEÇAR AGORA</a>
      <footer class="rodape">© 2026 Derma Bloom · FlyLabs · Todos os direitos reservados</footer>
    </div>`;
  montarFAQHandlers();
  configurarTravaVSL();
  window.scrollTo(0,0);
}

function renderProtocolo(idade, idadeMeta){
  const nome = respostas.nome ? respostas.nome.split(' ')[0] : 'Você';
  const agora = new Date();
  const data = agora.toLocaleDateString('pt-BR');
  const hora = agora.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  const foco = {rosto:'Rosto', olhos:'Olhos', 'pescoco-colo':'Pescoço/colo', maos:'Mãos'}[respostas.area] || 'Rejuvenescer';
  const estagio = {inicial:'Inicial', avancado:'Avançado', acentuado:'Acentuado'}[respostas.classificacao] || '—';
  const reducao = idade - idadeMeta;
  return `
    <div class="protocolo">
      <div class="proto-badge">● Protocolo calibrado</div>
      <h2 class="proto-titulo">Fórmula personalizada para <span class="hl-nome">${nome}</span></h2>
      <div class="proto-produto">
        <img src="${OFERTA.produtoImg}" alt="Derma Bloom" onerror="this.closest('.proto-produto').classList.add('sem-img')">
        <div class="proto-produto-ph">Foto do produto Derma Bloom</div>
      </div>
      <div class="proto-card">
        <div class="proto-card-tag">● PROTOCOLO PERSONALIZADO</div>
        <div class="proto-nome">${nome}</div>
        <div class="proto-data">Solicitado em ${data} às ${hora}</div>
        <div class="proto-stats">
          <div class="proto-stat"><span>Meta</span><strong>−${reducao} anos</strong></div>
          <div class="proto-stat"><span>Foco</span><strong>${foco}</strong></div>
          <div class="proto-stat"><span>Estágio</span><strong>${estagio}</strong></div>
        </div>
        <div class="proto-bar-labels"><span>Idade da pele hoje</span><span>Meta</span></div>
        <div class="proto-bar"><span></span></div>
        <div class="proto-bar-vals"><span>${idade} anos</span><span>${idadeMeta} anos</span></div>
      </div>
    </div>`;
}

function renderPacote(p){
  const cls = `pacote${p.destaque?' pacote-destaque':''}${p.indisponivel?' pacote-indisponivel':''}`;
  const botao = p.indisponivel
    ? `<button class="cta-compra cta-indisponivel" disabled>${p.cta}</button>`
    : `<a href="${p.link}" class="cta-compra">${p.cta}</a>`;
  return `
    <div class="${cls}">
      ${p.selo?`<span class="pacote-selo">${p.selo}</span>`:''}
      <div class="pacote-tags">
        ${p.tag?`<span class="pacote-tag">${p.tag}</span>`:''}
        ${p.desconto?`<span class="pacote-desc">${p.desconto}</span>`:''}
      </div>
      <h4>${p.frascos}</h4>
      ${p.sub?`<div class="pacote-subt">${p.sub}</div>`:''}
      ${p.promo?`<div class="pacote-promo">${p.promo}</div>`:''}
      <div class="pacote-corpo">
        <div class="pacote-img">${p.img?`<img src="${p.img}" alt="" onerror="this.style.display='none'">`:''}</div>
        <div class="pacote-precos">
          ${p.precoFrascoDe?`<div class="pacote-frasco-de">${p.precoFrascoDe}</div>`:''}
          ${p.parcela?`<div class="pacote-parcela"><strong>${p.parcela}</strong>${p.parcelaLabel?` <span>${p.parcelaLabel}</span>`:''}</div>`:''}
          ${p.aVista?`<div class="pacote-avista">${p.aVista}</div>`:''}
          ${p.frete?`<div class="pacote-frete">🚚 ${p.frete}</div>`:''}
          <div class="pacote-total">TOTAL: ${p.totalDe?`<s>${p.totalDe}</s> `:''}<strong>${p.total}</strong></div>
        </div>
      </div>
      ${botao}
      ${p.social?`<div class="pacote-social">${p.social}</div>`:''}
    </div>`;
}

function renderDepoimentos(){
  return `<div class="depo-grid">${OFERTA.depoimentos.map(d => `
    <div class="depo-card">
      <div class="depo-imgs">
        <div class="depo-img depo-antes">${d.antes?`<img src="${d.antes}" alt="antes">`:'<span>ANTES</span>'}</div>
        <div class="depo-img depo-depois">${d.depois?`<img src="${d.depois}" alt="depois">`:'<span>DEPOIS</span>'}</div>
      </div>
      <div class="depo-nome">${d.nome}</div>
      <div class="depo-result">${d.resultado}</div>
      <div class="depo-tempo">${d.tempo}</div>
    </div>`).join('')}</div>`;
}

function montarFAQ(){
  return OFERTA.faq.map((f,i) => `
    <div class="faq-item">
      <button class="faq-q" data-i="${i}">${f.q}<span>+</span></button>
      <div class="faq-a" hidden>${f.a}</div>
    </div>`).join('');
}

function montarFAQHandlers(){
  document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => {
    const a = btn.nextElementSibling; a.hidden = !a.hidden;
    btn.querySelector('span').textContent = a.hidden ? '+' : '−';
  }));
}

function liberarCTA(){
  // Some o card de bloqueio e revela a receita inteira automaticamente (sem botão)
  const lock = document.getElementById('gate-lock');
  if(lock){ lock.hidden = true; }
  const r = document.getElementById('receita');
  if(r && r.hidden){ r.hidden = false; r.scrollIntoView({behavior:'smooth', block:'start'}); }
}

function configurarTravaVSL(){
  if(OFERTA.travarVideo2 === false){ liberarCTA(); window.liberarReceita = liberarCTA; return; }
  const fallbackMs = (OFERTA.video2Segundos || 30) * 1000;
  const timer = setTimeout(liberarCTA, fallbackMs);
  // O player Vturb pode liberar manualmente chamando window.liberarReceita() (ex.: no "pitch"/fim do vídeo)
  window.liberarReceita = () => { clearTimeout(timer); liberarCTA(); };
  const v = document.querySelector('#tela-oferta .vsl-vert video');
  if(v){ v.addEventListener('ended', () => { clearTimeout(timer); liberarCTA(); }); }
}

/* ============================================================
   ENTRYPOINT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Funil de vendas: sempre começa da 1ª pergunta a cada visita/refresh
  respostas = {};
  etapaAtual = 0;
  salvar();
  renderEtapa(0);
});
