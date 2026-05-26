// =====================
// CONTROLE DE LIMITES
// =====================
let contagemRoteiros = 0;
let contagemPosts = 0;
let contagemImagens = 0;
const LIMITE_ROTEIROS = 3;
const LIMITE_POSTS = 5;
const LIMITE_IMAGENS = 2;

let historicoGeral = [];
const sugestoesUsadas = {};
const corOpcaoAtual = { posts: 'aleatorio', imagens: 'aleatorio', roteiros: 'aleatorio' };

// =====================
// LOADING ROTATIVO
// =====================
const mensagensLoading = {
  posts: [
    'Analisando seu negócio... ✨',
    'Criando variações criativas... 🎯',
    'Ajustando o tom de voz... 🎭',
    'Finalizando seus posts... 🚀'
  ],
  imagens: [
    'Criando seus prompts... ✨',
    'Pensando na composição visual... 🎨',
    'Adicionando detalhes técnicos... 🖼️',
    'Quase pronto... 🚀'
  ],
  roteiros: [
    'Desenvolvendo seu roteiro... ✨',
    'Criando o gancho perfeito... 🎯',
    'Estruturando o conteúdo... 🎬',
    'Finalizando o roteiro... 🚀'
  ]
};

function iniciarLoadingRotativo(aba) {
  const el = document.getElementById(`loading-texto-${aba}`);
  if (!el) return;
  let i = 0;
  el.textContent = mensagensLoading[aba][0];
  const interval = setInterval(() => {
    i = (i + 1) % mensagensLoading[aba].length;
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = mensagensLoading[aba][i];
      el.style.opacity = '1';
    }, 300);
  }, 1500);
  el.dataset.interval = interval;
}

function pararLoadingRotativo(aba) {
  const el = document.getElementById(`loading-texto-${aba}`);
  if (el && el.dataset.interval) clearInterval(el.dataset.interval);
}

// =====================
// FEED AO VIVO + IDEIAS
// =====================
const atividadesFeed = [
  'João criou um post para a <strong>Barbearia Estilo</strong> sobre promoção de verão no Instagram no formato carrossel.',
  'Ana gerou um roteiro de <strong>30 segundos</strong> para divulgar curso de confeitaria no TikTok.',
  'Pedro criou prompts de imagem para sua <strong>loja de roupas</strong> com estilo cinematográfico.',
  'Mariana gerou 3 posts inspiracionais para sua <strong>clínica de estética</strong> no LinkedIn.',
  'Carlos criou um roteiro completo para lançamento do seu <strong>e-book de finanças</strong>.',
  'Fernanda gerou posts de oferta relâmpago para sua <strong>loja virtual</strong> no WhatsApp.',
  'Ricardo criou prompts minimalistas para seu <strong>escritório de arquitetura</strong>.',
  'Juliana gerou um carrossel educativo sobre <strong>cuidados com a pele</strong> para o Instagram.',
  'Bruno criou posts urgentes para promoção de fim de semana da sua <strong>pizzaria</strong>.',
  'Camila gerou roteiro de 60 segundos mostrando <strong>antes e depois</strong> do seu salão.',
];

const ideiasParaVoce = [
  '💡 Que tal um carrossel mostrando os bastidores do seu negócio? Humaniza sua marca.',
  '💡 Posts com perguntas geram até 3x mais comentários. Tente "Você sabia que...?"',
  '💡 Oferta relâmpago de 24h cria senso de urgência e aumenta vendas rapidamente.',
  '💡 Storytelling sobre como seu negócio começou conecta emocionalmente com clientes.',
  '💡 Dicas rápidas em formato de lista são os posts mais salvos no Instagram.',
  '💡 Depoimento de cliente em vídeo curto é o conteúdo com maior taxa de conversão.',
  '💡 Posts no LinkedIn com dados e estatísticas geram 2x mais alcance orgânico.',
  '💡 Reels com transformação antes/depois têm altíssimo potencial viral.',
  '💡 Prompts de imagem com fundo neutro destacam melhor produtos físicos.',
  '💡 Um roteiro com gancho em forma de pergunta prende a atenção nos primeiros 3 segundos.',
  '💡 Use cores da sua marca no prompt de imagem para manter consistência visual.',
  '💡 Posts educativos salvos pelo público aumentam seu alcance orgânico gradualmente.',
];

let feedAtividadeIndex = 0;
let feedIdeiasIndex = 0;

function iniciarFeeds() {
  const ids = [
    'atividade-lateral',
    'atividade-lateral-imagens',
    'atividade-lateral-roteiros'
  ];
  const idsIdeias = [
    'ideias-lateral',
    'ideias-lateral-imagens',
    'ideias-lateral-roteiros'
  ];

  function trocarAtividade() {
    feedAtividadeIndex = (feedAtividadeIndex + 1) % atividadesFeed.length;
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.opacity = '0';
        setTimeout(() => {
          el.innerHTML = atividadesFeed[feedAtividadeIndex];
          el.style.opacity = '1';
        }, 400);
      }
    });
  }

  function trocarIdeias() {
    feedIdeiasIndex = (feedIdeiasIndex + 1) % ideiasParaVoce.length;
    idsIdeias.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.opacity = '0';
        setTimeout(() => {
          el.innerHTML = ideiasParaVoce[feedIdeiasIndex];
          el.style.opacity = '1';
        }, 400);
      }
    });
  }

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = atividadesFeed[0];
  });
  idsIdeias.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = ideiasParaVoce[0];
  });

  setInterval(trocarAtividade, 4000);
  setInterval(trocarIdeias, 6000);
}

// =====================
// CORES
// =====================
function selecionarCorOpcao(btn, aba, tipo) {
  const container = btn.closest('.cores-opcoes');
  container.querySelectorAll('.btn-cor-opcao').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');
  corOpcaoAtual[aba] = tipo;

  const inputArea = document.getElementById(`cor-input-${aba}`);
  if (inputArea) {
    inputArea.style.display = tipo === 'escrever' ? 'block' : 'none';
  }
}

function obterInfoCores(aba) {
  const tipo = corOpcaoAtual[aba];
  if (tipo === 'aleatorio') return null;
  const valor = document.getElementById(`cor-valor-${aba}`)?.value?.trim() || '';
  if (!valor) return null;
  return valor;
}

// =====================
// VALIDAÇÃO
// =====================
function validarCampos(campos) {
  let valido = true;
  campos.forEach(({ id, label }) => {
    const el = document.getElementById(id);
    if (!el) return;
    const valor = el.value.trim();
    el.classList.remove('campo-erro');
    const avisoExistente = el.parentElement.querySelector('.aviso-erro');
    if (avisoExistente) avisoExistente.remove();

    if (!valor) {
      valido = false;
      el.classList.add('campo-erro');
      const aviso = document.createElement('span');
      aviso.className = 'aviso-erro';
      aviso.textContent = `⚠️ ${label} é obrigatório`;
      el.parentElement.appendChild(aviso);
    }
  });
  return valido;
}

// =====================
// CONTROLE DE ABAS
// =====================
function trocarAba(aba) {
  ['posts', 'imagens', 'roteiros', 'leitura'].forEach(a => {
    const el = document.getElementById('aba-' + a);
    if (el) el.style.display = 'none';
  });

  document.querySelectorAll('.aba').forEach(btn => btn.classList.remove('aba-ativa'));
  document.getElementById('aba-' + aba).style.display = 'block';

  const botoes = document.querySelectorAll('.aba');
  const index = ['posts', 'imagens', 'roteiros', 'leitura'].indexOf(aba);
  if (botoes[index]) botoes[index].classList.add('aba-ativa');
}

// =====================
// ABA POSTS
// =====================
async function gerarPosts() {
  const botao = document.getElementById('botao-gerar-posts');

  if (contagemPosts >= LIMITE_POSTS) {
    document.getElementById('limite-posts').style.display = 'block';
    abrirModal();
    return;
  }

  const valido = validarCampos([
    { id: 'negocio', label: 'Nome do negócio' },
    { id: 'produto', label: 'Produto ou serviço' }
  ]);
  if (!valido) return;

  const negocio = document.getElementById('negocio').value;
  const produto = document.getElementById('produto').value;
  const conteMais = document.getElementById('conte-mais-posts').value;
  const tom = document.getElementById('tom').value;
  const rede = document.getElementById('rede').value;
  const objetivo = document.getElementById('objetivo').value;
  const tipoPost = document.getElementById('tipo-post').value;
  const cores = obterInfoCores('posts');

  const loading = document.getElementById('loading-posts');
  const resultados = document.getElementById('resultados-posts');
  const emptyState = document.getElementById('empty-posts');

  botao.disabled = true;
  botao.textContent = 'Gerando...';
  loading.style.display = 'block';
  resultados.style.display = 'none';
  emptyState.style.display = 'none';
  iniciarLoadingRotativo('posts');

  try {
    const resposta = await fetch('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ negocio, produto, conteMais, tom, rede, objetivo, tipoPost, cores })
    });

    const dados = await resposta.json();
    pararLoadingRotativo('posts');
    loading.style.display = 'none';

    if (dados.sucesso) {
      contagemPosts++;

      historicoGeral.unshift({
        tipo: 'post', emoji: '✍️', negocio, rede,
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
      if (historicoGeral.length > 20) historicoGeral.pop();
      renderizarHistoricoMenu();

      renderizarPosts(dados.posts, dados.tags, negocio, rede);
      resultados.style.display = 'block';

      if (contagemPosts >= LIMITE_POSTS) {
        document.getElementById('limite-posts').style.display = 'block';
        botao.textContent = 'Gerar Posts';
      } else {
        botao.textContent = `Gerar Posts (${LIMITE_POSTS - contagemPosts} restantes)`;
      }
      botao.disabled = false;

    } else {
      alert(dados.mensagem);
      botao.disabled = false;
      botao.textContent = 'Gerar Posts';
    }

  } catch (erro) {
    pararLoadingRotativo('posts');
    loading.style.display = 'none';
    alert('Não foi possível conectar ao servidor.');
    botao.disabled = false;
    botao.textContent = 'Gerar Posts';
  }
}

const LIMITES_REDES = {
  'Instagram': 2200, 'LinkedIn': 3000, 'WhatsApp': 1000, 'Twitter/X': 280
};

function renderizarPosts(posts, tags, negocio, rede) {
  const container = document.getElementById('cards-posts');
  container.innerHTML = '';

  posts.forEach((post, index) => {
    window._posts = window._posts || [];
    window._posts[index] = post;

    const tagsHTML = (tags[index] || []).map(tag =>
      `<span class="tag-estilo">${tag}</span>`
    ).join('');

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <h3>Variação ${index + 1}</h3>
        <span class="badge-rede">${rede}</span>
      </div>
      <p class="card-texto" id="texto-post-${index}">${post}</p>
      <div class="tags-container">${tagsHTML}</div>
      <div class="card-footer">
        <span class="contador">${post.length} caracteres</span>
        <div class="card-botoes">
          <button class="btn-sugestao" onclick="toggleSugestao('post', ${index})">✏️ Sugerir alteração</button>
          <button class="btn-copiar" onclick="copiarPostPorIndice(this, ${index})">Copiar</button>
        </div>
      </div>
      <div class="sugestao-area" id="sugestao-post-${index}" style="display:none;">
        <textarea class="sugestao-input" id="input-sugestao-post-${index}" placeholder="Ex: deixe mais curto, use tom mais urgente, adicione emoji de fogo..."></textarea>
        <div class="sugestao-botoes">
          <button class="btn-aplicar" onclick="aplicarSugestao('post', ${index}, '${negocio}')">Aplicar alteração</button>
          <button class="btn-cancelar-sugestao" onclick="toggleSugestao('post', ${index})">Cancelar</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// =====================
// ABA IMAGENS
// =====================
async function gerarPromptImagem() {
  const botao = document.getElementById('botao-gerar-imagens');

  if (contagemImagens >= LIMITE_IMAGENS) {
    document.getElementById('limite-imagens').style.display = 'block';
    abrirModal();
    return;
  }

  const valido = validarCampos([
    { id: 'img-negocio', label: 'Nome do negócio' },
    { id: 'img-produto', label: 'Produto ou serviço' }
  ]);
  if (!valido) return;

  const negocio = document.getElementById('img-negocio').value;
  const produto = document.getElementById('img-produto').value;
  const conteMais = document.getElementById('conte-mais-imagens').value;
  const rede = document.getElementById('img-rede').value;
  const estilo = document.getElementById('img-estilo').value;
  const cores = obterInfoCores('imagens');

  const loading = document.getElementById('loading-imagens');
  const resultados = document.getElementById('resultados-imagens');
  const emptyState = document.getElementById('empty-imagens');

  botao.disabled = true;
  botao.textContent = 'Gerando...';
  loading.style.display = 'block';
  resultados.style.display = 'none';
  emptyState.style.display = 'none';
  iniciarLoadingRotativo('imagens');

  try {
    const resposta = await fetch('http://localhost:3000/api/generate-image-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ negocio, produto, conteMais, rede, estilo, cores })
    });

    const dados = await resposta.json();
    pararLoadingRotativo('imagens');
    loading.style.display = 'none';

    if (dados.sucesso) {
      contagemImagens++;

      historicoGeral.unshift({
        tipo: 'imagem', emoji: '🎨', negocio, rede,
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
      if (historicoGeral.length > 20) historicoGeral.pop();
      renderizarHistoricoMenu();

      renderizarPromptsImagem(dados.prompts, dados.tags, negocio);
      resultados.style.display = 'block';

      if (contagemImagens >= LIMITE_IMAGENS) {
        document.getElementById('limite-imagens').style.display = 'block';
        botao.textContent = 'Criar Prompts de Imagem';
      } else {
        botao.textContent = `Gerar Prompts (${LIMITE_IMAGENS - contagemImagens} restantes)`;
      }
      botao.disabled = false;

    } else {
      alert(dados.mensagem);
      botao.disabled = false;
      botao.textContent = 'Criar Prompts de Imagem';
    }

  } catch (erro) {
    pararLoadingRotativo('imagens');
    loading.style.display = 'none';
    alert('Não foi possível conectar ao servidor.');
    botao.disabled = false;
    botao.textContent = 'Criar Prompts de Imagem';
  }
}

function renderizarPromptsImagem(prompts, tags, negocio) {
  const container = document.getElementById('cards-imagens');
  container.innerHTML = '';

  prompts.forEach((prompt, index) => {
    const tagsHTML = (tags[index] || []).map(tag =>
      `<span class="tag-estilo">${tag}</span>`
    ).join('');

    const card = document.createElement('div');
    card.className = 'card card-prompt';
    card.innerHTML = `
      <div class="card-header">
        <h3>Prompt ${index + 1}</h3>
        <span class="badge-rede">Editável</span>
      </div>
      <textarea class="prompt-editavel" id="prompt-${index}">${prompt}</textarea>
      <div class="tags-container">${tagsHTML}</div>
      <p class="dica-prompt">💡 Substitua os {campos} com as informações do seu negócio.</p>
      <div class="card-footer">
        <div class="card-botoes">
          <button class="btn-sugestao" onclick="toggleSugestao('imagem', ${index})">✏️ Sugerir alteração</button>
          <button class="btn-copiar" onclick="copiarPrompt(this, ${index})">Copiar Prompt</button>
        </div>
      </div>
      <div class="sugestao-area" id="sugestao-imagem-${index}" style="display:none;">
        <textarea class="sugestao-input" id="input-sugestao-imagem-${index}" placeholder="Ex: adicione mais detalhes de iluminação, mude o estilo para vintage..."></textarea>
        <div class="sugestao-botoes">
          <button class="btn-aplicar" onclick="aplicarSugestao('imagem', ${index}, '${negocio}')">Aplicar alteração</button>
          <button class="btn-cancelar-sugestao" onclick="toggleSugestao('imagem', ${index})">Cancelar</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// =====================
// ABA ROTEIROS
// =====================
async function gerarRoteiro() {
  const botao = document.getElementById('botao-gerar-roteiros');

  if (contagemRoteiros >= LIMITE_ROTEIROS) {
    document.getElementById('limite-roteiros').style.display = 'block';
    abrirModal();
    return;
  }

  const valido = validarCampos([
    { id: 'rot-negocio', label: 'Nome do negócio' },
    { id: 'rot-produto', label: 'Produto ou serviço' }
  ]);
  if (!valido) return;

  const negocio = document.getElementById('rot-negocio').value;
  const produto = document.getElementById('rot-produto').value;
  const conteMais = document.getElementById('conte-mais-roteiros').value;
  const objetivo = document.getElementById('rot-objetivo').value;
  const duracao = document.getElementById('rot-duracao').value;
  const tipo = document.getElementById('rot-tipo').value;
  const cores = obterInfoCores('roteiros');

  const loading = document.getElementById('loading-roteiros');
  const resultados = document.getElementById('resultados-roteiros');
  const emptyState = document.getElementById('empty-roteiros');

  botao.disabled = true;
  botao.textContent = 'Gerando...';
  loading.style.display = 'block';
  resultados.style.display = 'none';
  emptyState.style.display = 'none';
  iniciarLoadingRotativo('roteiros');

  try {
    const resposta = await fetch('http://localhost:3000/api/generate-roteiro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ negocio, produto, conteMais, objetivo, duracao, tipo, cores })
    });

    const dados = await resposta.json();
    pararLoadingRotativo('roteiros');
    loading.style.display = 'none';

    if (dados.sucesso) {
      contagemRoteiros++;

      historicoGeral.unshift({
        tipo: 'roteiro', emoji: '🎬', negocio, rede: duracao,
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
      if (historicoGeral.length > 20) historicoGeral.pop();
      renderizarHistoricoMenu();

      renderizarRoteiro(dados.roteiro, dados.tags, tipo, negocio);
      resultados.style.display = 'block';

      if (contagemRoteiros >= LIMITE_ROTEIROS) {
        document.getElementById('limite-roteiros').style.display = 'block';
        botao.textContent = 'Criar Roteiro';
      } else {
        botao.textContent = `Criar Roteiro (${LIMITE_ROTEIROS - contagemRoteiros} restantes)`;
      }
      botao.disabled = false;

    } else {
      alert(dados.mensagem);
      botao.disabled = false;
      botao.textContent = 'Criar Roteiro';
    }

  } catch (erro) {
    pararLoadingRotativo('roteiros');
    loading.style.display = 'none';
    alert('Não foi possível conectar ao servidor.');
    botao.disabled = false;
    botao.textContent = 'Criar Roteiro';
  }
}

function renderizarRoteiro(roteiro, tags, tipo, negocio) {
  const container = document.getElementById('cards-roteiros');
  container.innerHTML = '';

  const tagsHTML = (tags || []).map(tag =>
    `<span class="tag-estilo">${tag}</span>`
  ).join('');

  const card = document.createElement('div');
  card.className = 'card card-roteiro';
  card.innerHTML = `
    <div class="card-header">
      <h3>${tipo === 'completo' ? 'Roteiro Completo' : 'Estrutura do Roteiro'}</h3>
      <span class="badge-rede">Reels</span>
    </div>
    <textarea class="prompt-editavel roteiro-editavel" id="roteiro-resultado">${roteiro}</textarea>
    <div class="tags-container">${tagsHTML}</div>
    <div class="card-footer">
      <div class="card-botoes">
        <button class="btn-sugestao" onclick="toggleSugestao('roteiro', 0)">✏️ Sugerir alteração</button>
        <button class="btn-copiar" onclick="copiarRoteiro(this)">Copiar Roteiro</button>
      </div>
    </div>
    <div class="sugestao-area" id="sugestao-roteiro-0" style="display:none;">
      <textarea class="sugestao-input" id="input-sugestao-roteiro-0" placeholder="Ex: deixe o gancho mais impactante, adicione mais emoção..."></textarea>
      <div class="sugestao-botoes">
        <button class="btn-aplicar" onclick="aplicarSugestao('roteiro', 0, '${negocio}')">Aplicar alteração</button>
        <button class="btn-cancelar-sugestao" onclick="toggleSugestao('roteiro', 0)">Cancelar</button>
      </div>
    </div>
  `;
  container.appendChild(card);
}

// =====================
// SUGESTÃO DE ALTERAÇÃO
// =====================
function toggleSugestao(tipo, index) {
  const area = document.getElementById(`sugestao-${tipo}-${index}`);
  const visivel = area.style.display !== 'none';
  area.style.display = visivel ? 'none' : 'block';
}

async function aplicarSugestao(tipo, index, negocio) {
  const chave = `${tipo}-${index}`;

  if (sugestoesUsadas[chave]) {
    abrirModal();
    return;
  }

  const inputEl = document.getElementById(`input-sugestao-${tipo}-${index}`);
  const sugestao = inputEl.value.trim();

  if (!sugestao) {
    alert('Escreva sua sugestão antes de aplicar.');
    return;
  }

  let textoAtual = '';
  if (tipo === 'post') textoAtual = document.getElementById(`texto-post-${index}`)?.textContent || '';
  if (tipo === 'imagem') textoAtual = document.getElementById(`prompt-${index}`)?.value || '';
  if (tipo === 'roteiro') textoAtual = document.getElementById('roteiro-resultado')?.value || '';

  const btnAplicar = inputEl.parentElement.querySelector('.btn-aplicar');
  if (btnAplicar) { btnAplicar.disabled = true; btnAplicar.textContent = 'Aplicando...'; }

  try {
    const resposta = await fetch('http://localhost:3000/api/sugestao', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ textoAtual, sugestao, tipo })
    });

    const dados = await resposta.json();

    if (dados.sucesso) {
      if (tipo === 'post') {
        const el = document.getElementById(`texto-post-${index}`);
        if (el) el.textContent = dados.novoTexto;
        window._posts = window._posts || [];
        window._posts[index] = dados.novoTexto;
      }
      if (tipo === 'imagem') {
        const el = document.getElementById(`prompt-${index}`);
        if (el) el.value = dados.novoTexto;
      }
      if (tipo === 'roteiro') {
        const el = document.getElementById('roteiro-resultado');
        if (el) el.value = dados.novoTexto;
      }

      sugestoesUsadas[chave] = true;
      inputEl.disabled = true;
      inputEl.placeholder = '🔒 Alteração gratuita já utilizada. Assine para mais alterações.';
      inputEl.value = '';

      if (btnAplicar) {
        btnAplicar.disabled = true;
        btnAplicar.textContent = 'Alteração aplicada ✓';
        btnAplicar.style.background = '#017365';
      }
    } else {
      alert(dados.mensagem);
      if (btnAplicar) { btnAplicar.disabled = false; btnAplicar.textContent = 'Aplicar alteração'; }
    }

  } catch (erro) {
    alert('Erro ao aplicar sugestão. Tenta de novo.');
    if (btnAplicar) { btnAplicar.disabled = false; btnAplicar.textContent = 'Aplicar alteração'; }
  }
}

// =====================
// HISTÓRICO
// =====================
function renderizarHistoricoMenu() {
  const container = document.getElementById('historico-menu');
  const containerLegado = document.getElementById('historico-lista');
  if (!container) return;
  container.innerHTML = '';

  if (historicoGeral.length === 0) {
    container.innerHTML = '<p class="historico-vazio">Nenhuma geração ainda.</p>';
    if (containerLegado) containerLegado.innerHTML = '<p class="historico-vazio">Nenhuma geração ainda.</p>';
    return;
  }

  historicoGeral.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'historico-item';
    el.innerHTML = `
      <div class="historico-linha">
        <span class="historico-emoji">${item.emoji}</span>
        <span class="historico-nome">${item.negocio}</span>
      </div>
      <span class="historico-info">${item.rede} · ${item.hora}</span>
    `;
    container.appendChild(el);
  });

  if (containerLegado) containerLegado.innerHTML = container.innerHTML;
}

function renderizarHistorico() {
  renderizarHistoricoMenu();
}

// =====================
// UTILITÁRIOS
// =====================
function copiarPrompt(botao, index) {
  const texto = document.getElementById('prompt-' + index).value;
  navigator.clipboard.writeText(texto);
  botao.textContent = 'Copiado ✓';
  botao.style.background = '#017365';
  setTimeout(() => { botao.textContent = 'Copiar Prompt'; botao.style.background = ''; }, 2000);
}

function copiarRoteiro(botao) {
  const texto = document.getElementById('roteiro-resultado').value;
  navigator.clipboard.writeText(texto);
  botao.textContent = 'Copiado ✓';
  botao.style.background = '#017365';
  setTimeout(() => { botao.textContent = 'Copiar Roteiro'; botao.style.background = ''; }, 2000);
}

function copiarPostPorIndice(botao, index) {
  const texto = window._posts[index];
  navigator.clipboard.writeText(texto);
  botao.textContent = 'Copiado ✓';
  botao.style.background = '#017365';
  setTimeout(() => { botao.textContent = 'Copiar'; botao.style.background = ''; }, 2000);
}

function limparFormulario(aba) {
  if (aba === 'posts') {
    document.getElementById('negocio').value = '';
    document.getElementById('produto').value = '';
    document.getElementById('conte-mais-posts').value = '';
    document.querySelectorAll('#formulario-posts .campo-erro').forEach(el => el.classList.remove('campo-erro'));
    document.querySelectorAll('#formulario-posts .aviso-erro').forEach(el => el.remove());
  }
  if (aba === 'imagens') {
    document.getElementById('img-negocio').value = '';
    document.getElementById('img-produto').value = '';
    document.getElementById('conte-mais-imagens').value = '';
  }
  if (aba === 'roteiros') {
    document.getElementById('rot-negocio').value = '';
    document.getElementById('rot-produto').value = '';
    document.getElementById('conte-mais-roteiros').value = '';
  }
}

// =====================
// MODAL
// =====================
function abrirModal() {
  const modal = document.getElementById('modal-upgrade');
  modal.classList.remove('modal-escondido');
  modal.style.display = 'flex';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '1000';
}

function fecharModal() {
  const modal = document.getElementById('modal-upgrade');
  modal.classList.add('modal-escondido');
  modal.style.display = 'none';
}

function assinar(plano) {
  alert(`Em breve! Integração com pagamento chegando. Plano escolhido: ${plano}`);
}

// =====================
// MENU LATERAL
// =====================
function abrirMenu() {
  document.getElementById('menu-lateral').classList.add('menu-aberto');
  document.getElementById('menu-overlay').classList.add('menu-overlay-ativo');
}

function fecharMenu() {
  document.getElementById('menu-lateral').classList.remove('menu-aberto');
  document.getElementById('menu-overlay').classList.remove('menu-overlay-ativo');
}

function trocarMenuSecao(btn, secao) {
  document.querySelectorAll('.menu-secao-conteudo').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.menu-nav-btn').forEach(b => b.classList.remove('ativo'));
  document.getElementById(`menu-secao-${secao}`).style.display = 'block';
  btn.classList.add('ativo');
}

function toggleFaq(botao) {
  const resposta = botao.nextElementSibling;
  const icone = botao.querySelector('.faq-icone');
  const aberto = resposta.classList.contains('faq-aberto');

  document.querySelectorAll('.faq-resposta').forEach(r => r.classList.remove('faq-aberto'));
  document.querySelectorAll('.faq-icone').forEach(i => i.textContent = '+');

  if (!aberto) {
    resposta.classList.add('faq-aberto');
    icone.textContent = '−';
  }
}
// =====================
// SELETOR DE CORES
// =====================
let abaCorAtual = 'posts';
let coresSelecionadas = [];
let pickerCanvas, pickerCtx, barraCanvas, barraCtx;
let corHSL = { h: 0, s: 100, l: 50 };
let brightness = 1;

function abrirModalCores(aba) {
  abaCorAtual = aba;
  const modal = document.getElementById('modal-cores');
  modal.classList.remove('modal-escondido');
  modal.style.display = 'flex';
  modal.style.position = 'fixed';
  modal.style.top = '0';
  modal.style.left = '0';
  modal.style.width = '100%';
  modal.style.height = '100%';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.zIndex = '1000';
  setTimeout(iniciarPicker, 50);
}

function fecharModalCores() {
  const modal = document.getElementById('modal-cores');
  modal.classList.add('modal-escondido');
  modal.style.display = 'none';
}

function iniciarPicker() {
  pickerCanvas = document.getElementById('color-picker-canvas');
  if (!pickerCanvas) return;
  pickerCtx = pickerCanvas.getContext('2d');
  barraCanvas = document.getElementById('color-picker-barra');
  barraCtx = barraCanvas.getContext('2d');
  desenharPicker();
  desenharBarra();

  pickerCanvas.addEventListener('click', (e) => {
    const rect = pickerCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pixel = pickerCtx.getImageData(x, y, 1, 1).data;
    atualizarPreview(pixel[0], pixel[1], pixel[2]);
  });

  barraCanvas.addEventListener('click', (e) => {
    const rect = barraCanvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    brightness = 1 - (y / barraCanvas.height);
    desenharPicker();
    const pixel = pickerCtx.getImageData(110, 90, 1, 1).data;
    atualizarPreview(pixel[0], pixel[1], pixel[2]);
  });
}

function desenharPicker() {
  if (!pickerCtx) return;
  const w = pickerCanvas.width;
  const h = pickerCanvas.height;

  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      const s = x / w;
      const l = (1 - y / h) * brightness;
      const [r, g, b] = hslToRgb(corHSL.h, s, l);
      pickerCtx.fillStyle = `rgb(${r},${g},${b})`;
      pickerCtx.fillRect(x, y, 1, 1);
    }
  }
}

function desenharBarra() {
  if (!barraCtx) return;
  const h = barraCanvas.height;
  for (let y = 0; y < h; y++) {
    const hue = (y / h) * 360;
    const [r, g, b] = hslToRgb(hue, 1, 0.5);
    barraCtx.fillStyle = `rgb(${r},${g},${b})`;
    barraCtx.fillRect(0, y, 20, 1);
  }
  barraCanvas.addEventListener('click', (e) => {
    const rect = barraCanvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    corHSL.h = (y / barraCanvas.height) * 360;
    desenharPicker();
  });
}

function hslToRgb(h, s, l) {
  h = h / 360;
  let r, g, b;
  if (s === 0) { r = g = b = l; }
  else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function atualizarPreview(r, g, b) {
  const hex = rgbToHex(r, g, b);
  document.getElementById('picker-cor-preview').style.background = hex;
  document.getElementById('picker-hex-texto').textContent = hex.toUpperCase();
  document.getElementById('picker-rgb-texto').textContent = `RGB(${r}, ${g}, ${b})`;
  window._corPickerAtual = hex;
}

function adicionarCorSelecionada() {
  const hex = window._corPickerAtual;
  if (!hex) return;
  if (coresSelecionadas.includes(hex)) return;
  coresSelecionadas.push(hex);
  renderizarCoresSelecionadas();
}

function selecionarPantone(el) {
  const hex = el.dataset.hex;
  const nome = el.dataset.nome;
  if (!coresSelecionadas.includes(hex)) {
    coresSelecionadas.push(hex);
    renderizarCoresSelecionadas();
  }
  document.querySelectorAll('.pantone-cor').forEach(p => p.classList.remove('pantone-ativo'));
  el.classList.add('pantone-ativo');
}

function renderizarCoresSelecionadas() {
  const lista = document.getElementById('cores-selecionadas-lista');
  if (coresSelecionadas.length === 0) {
    lista.innerHTML = '<p class="cores-vazio">Nenhuma cor selecionada ainda.</p>';
    return;
  }
  lista.innerHTML = coresSelecionadas.map((hex, i) => `
    <div class="cor-selecionada-item">
      <div class="cor-selecionada-quadrado" style="background:${hex}"></div>
      <span class="cor-selecionada-hex">${hex.toUpperCase()}</span>
      <button class="cor-remover" onclick="removerCor(${i})">✕</button>
    </div>
  `).join('');
}

function removerCor(index) {
  coresSelecionadas.splice(index, 1);
  renderizarCoresSelecionadas();
}

function limparCoresSelecionadas() {
  coresSelecionadas = [];
  renderizarCoresSelecionadas();
}

function confirmarCores() {
  if (coresSelecionadas.length === 0) {
    fecharModalCores();
    return;
  }
  const textoCore = coresSelecionadas.join(', ');
  const inputId = `cor-valor-${abaCorAtual}`;
  const previewId = `cor-visual-${abaCorAtual}`;

  const input = document.getElementById(inputId);
  if (input) input.value = textoCore;

  const preview = document.getElementById(previewId);
  if (preview) {
    preview.style.display = 'flex';
    preview.innerHTML = coresSelecionadas.map(hex =>
      `<div style="width:24px;height:24px;border-radius:50%;background:${hex};border:2px solid var(--border);" title="${hex}"></div>`
    ).join('');
  }

  corOpcaoAtual[abaCorAtual] = 'escrever';
  fecharModalCores();
}

// =====================
// LEITURA DE IMAGEM
// =====================
let contagemLeitura = 0;
const LIMITE_LEITURA = 3;
const mensagensLoadingLeitura = [
  'Analisando a imagem... 🔍',
  'Identificando elementos visuais... 🎨',
  'Gerando descrição detalhada... ✍️',
  'Criando template personalizável... 🚀'
];

function previewImagem(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('upload-preview');
    const placeholder = document.getElementById('upload-placeholder');
    preview.src = e.target.result;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    window._imagemBase64 = e.target.result.split(',')[1];
    window._imagemTipo = file.type;
  };
  reader.readAsDataURL(file);
}

async function analisarImagem() {
  const botao = document.getElementById('botao-analisar');

  if (contagemLeitura >= LIMITE_LEITURA) {
    document.getElementById('limite-leitura').style.display = 'block';
    abrirModal();
    return;
  }

  if (!window._imagemBase64) {
    document.getElementById('upload-area').style.border = '2px solid #ef4444';
    setTimeout(() => document.getElementById('upload-area').style.border = '', 2000);
    return;
  }

  const objetivo = document.getElementById('leitura-objetivo').value;
  const conteMais = document.getElementById('leitura-conte-mais').value;

  const loading = document.getElementById('loading-leitura');
  const resultados = document.getElementById('resultados-leitura');
  const emptyState = document.getElementById('empty-leitura');

  botao.disabled = true;
  botao.textContent = 'Analisando...';
  loading.style.display = 'block';
  resultados.style.display = 'none';
  emptyState.style.display = 'none';

  let i = 0;
  const loadingEl = document.getElementById('loading-texto-leitura');
  loadingEl.textContent = mensagensLoadingLeitura[0];
  const loadingInterval = setInterval(() => {
    i = (i + 1) % mensagensLoadingLeitura.length;
    loadingEl.style.opacity = '0';
    setTimeout(() => { loadingEl.textContent = mensagensLoadingLeitura[i]; loadingEl.style.opacity = '1'; }, 300);
  }, 1500);

  try {
    const resposta = await fetch('http://localhost:3000/api/analisar-imagem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imagemBase64: window._imagemBase64,
        imagemTipo: window._imagemTipo,
        objetivo,
        conteMais
      })
    });

    const dados = await resposta.json();
    clearInterval(loadingInterval);
    loading.style.display = 'none';

    if (dados.sucesso) {
      contagemLeitura++;

      const container = document.getElementById('cards-leitura');
      container.innerHTML = '';

      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-header">
          <h3>Análise da imagem</h3>
          <span class="badge-rede">${objetivo}</span>
        </div>
        <textarea class="prompt-editavel roteiro-editavel" id="resultado-leitura">${dados.analise}</textarea>
        <p class="dica-prompt">💡 Substitua os {campos} com as informações do seu negócio.</p>
        <div class="card-footer">
          <div class="card-botoes">
            <button class="btn-copiar" onclick="copiarLeitura(this)">Copiar</button>
          </div>
        </div>
      `;
      container.appendChild(card);
      resultados.style.display = 'block';

      if (contagemLeitura >= LIMITE_LEITURA) {
        document.getElementById('limite-leitura').style.display = 'block';
        botao.textContent = 'Analisar Imagem';
      } else {
        botao.textContent = `Analisar Imagem (${LIMITE_LEITURA - contagemLeitura} restantes)`;
      }
      botao.disabled = false;

    } else {
      alert(dados.mensagem);
      botao.disabled = false;
      botao.textContent = 'Analisar Imagem';
    }

  } catch (erro) {
    clearInterval(loadingInterval);
    loading.style.display = 'none';
    alert('Não foi possível conectar ao servidor.');
    botao.disabled = false;
    botao.textContent = 'Analisar Imagem';
  }
}

function copiarLeitura(botao) {
  const texto = document.getElementById('resultado-leitura').value;
  navigator.clipboard.writeText(texto);
  botao.textContent = 'Copiado ✓';
  botao.style.background = '#017365';
  setTimeout(() => { botao.textContent = 'Copiar'; botao.style.background = ''; }, 2000);
}

// =====================
// IDEIAS NO MENU
// =====================
const ideiasMenu = [
  { titulo: 'Post de promoção de fim de semana', tipo: 'post', descricao: 'Crie um post urgente com oferta por tempo limitado' },
  { titulo: 'Carrossel: 5 dicas do seu nicho', tipo: 'post', descricao: 'Sequência de slides educativos para engajamento' },
  { titulo: 'Storytelling: como tudo começou', tipo: 'post', descricao: 'Post emocional contando a história do negócio' },
  { titulo: 'Post de depoimento de cliente', tipo: 'post', descricao: 'Use prova social para converter seguidores' },
  { titulo: 'Oferta relâmpago 24h', tipo: 'post', descricao: 'Gera senso de urgência e aumenta vendas' },
  { titulo: 'Prompt: foto de produto minimalista', tipo: 'imagem', descricao: 'Fundo neutro com produto em destaque' },
  { titulo: 'Prompt: antes e depois visual', tipo: 'imagem', descricao: 'Composição split mostrando transformação' },
  { titulo: 'Prompt: lifestyle com produto', tipo: 'imagem', descricao: 'Pessoa usando o produto em contexto real' },
  { titulo: 'Roteiro: gancho com pergunta', tipo: 'roteiro', descricao: 'Abre com pergunta que para o scroll' },
  { titulo: 'Roteiro: transformação antes/depois', tipo: 'roteiro', descricao: 'Mostra resultado do produto em 30 segundos' },
  { titulo: 'Roteiro: 3 erros que seu cliente comete', tipo: 'roteiro', descricao: 'Conteúdo educativo de alto engajamento' },
  { titulo: 'Roteiro: bastidores do negócio', tipo: 'roteiro', descricao: 'Humaniza a marca mostrando o processo' },
];

let contagemIdeiasExecutadas = 0;
const LIMITE_IDEIAS = 3;

function iniciarIdeiasMenu() {
  const lista = document.getElementById('ideias-lista');
  if (!lista) return;
  lista.innerHTML = '';

  ideiasMenu.forEach((ideia, index) => {
    const emoji = ideia.tipo === 'post' ? '✍️' : ideia.tipo === 'imagem' ? '🎨' : '🎬';
    const el = document.createElement('div');
    el.className = 'ideia-card';
    el.innerHTML = `
      <div class="ideia-info">
        <span class="ideia-emoji">${emoji}</span>
        <div>
          <p class="ideia-titulo">${ideia.titulo}</p>
          <p class="ideia-descricao">${ideia.descricao}</p>
        </div>
      </div>
      <button class="btn-executar-ideia" id="btn-ideia-${index}" onclick="executarIdeia(${index})">
        Executar →
      </button>
    `;
    lista.appendChild(el);
  });
}

async function executarIdeia(index) {
  if (contagemIdeiasExecutadas >= LIMITE_IDEIAS) {
    document.getElementById('limite-ideias').style.display = 'block';
    abrirModal();
    return;
  }

  const ideia = ideiasMenu[index];
  const btn = document.getElementById(`btn-ideia-${index}`);
  btn.disabled = true;
  btn.textContent = 'Gerando...';

  const prompt = `
    Você é um especialista em marketing digital.
    
    Crie um template de ${ideia.tipo === 'post' ? 'post para rede social' : ideia.tipo === 'imagem' ? 'prompt de imagem para gerador de IA' : 'roteiro de vídeo curto'} baseado na seguinte ideia:
    
    "${ideia.titulo} — ${ideia.descricao}"
    
    Use {chaves} para indicar partes que o usuário deve personalizar com suas próprias informações.
    Exemplos: {nome do negócio}, {produto}, {preço}, {prazo}, {benefício principal}, {CTA}
    
    Crie um template profissional e completo com 4 a 8 variáveis entre {chaves}.
    Responda APENAS com o template, sem introdução ou explicação.
  `;

  try {
    const resposta = await fetch('http://localhost:3000/api/executar-ideia', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });

    const dados = await resposta.json();

    if (dados.sucesso) {
      contagemIdeiasExecutadas++;
      const restantes = LIMITE_IDEIAS - contagemIdeiasExecutadas;
      const el = document.getElementById('ideias-restantes');
      if (el) el.textContent = restantes;

      if (contagemIdeiasExecutadas >= LIMITE_IDEIAS) {
        document.getElementById('limite-ideias').style.display = 'block';
      }

      // Mostra resultado embaixo do card
      const cardEl = btn.closest('.ideia-card');
      const resultadoExistente = cardEl.querySelector('.ideia-resultado');
      if (resultadoExistente) resultadoExistente.remove();

      const resultado = document.createElement('div');
      resultado.className = 'ideia-resultado';
      resultado.innerHTML = `
        <textarea class="sugestao-input ideia-textarea" id="resultado-ideia-${index}">${dados.template}</textarea>
        <button class="btn-copiar" onclick="copiarIdeia(this, ${index})">Copiar template</button>
      `;
      cardEl.appendChild(resultado);

      btn.textContent = 'Gerado ✓';
      btn.style.background = '#017365';
      btn.style.color = '#fff';
    }

  } catch (erro) {
    alert('Erro ao executar ideia. Tenta de novo.');
    btn.disabled = false;
    btn.textContent = 'Executar →';
  }
}

function copiarIdeia(botao, index) {
  const texto = document.getElementById(`resultado-ideia-${index}`).value;
  navigator.clipboard.writeText(texto);
  botao.textContent = 'Copiado ✓';
  botao.style.background = '#017365';
  setTimeout(() => { botao.textContent = 'Copiar template'; botao.style.background = ''; }, 2000);
}

window.addEventListener('load', () => {
  iniciarFeeds();
  iniciarIdeiasMenu();
});
