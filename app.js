"use strict";
/* Karaokê do Sam - app público (Vercel + Supabase, com modo local) */

const CATEGORIAS = {
  "🎤 Sertanejo": [
    ["Evidências", "Chitãozinho e Xororó"], ["Infiel", "Marília Mendonça"],
    ["Leão", "Marília Mendonça"], ["Cuida Bem Dela", "Henrique e Juliano"],
    ["Te Esperando", "Luan Santana"], ["Apelido Carinhoso", "Gusttavo Lima"],
    ["Vidinha de Balada", "Henrique e Juliano"], ["Boate Azul", "Bruno e Marrone"]
  ],
  "🥁 Pagode": [
    ["Caraca Muleque", "Thiaguinho"], ["Falta Você", "Thiaguinho"],
    ["Deixa Acontecer", "Grupo Revelação"], ["Tá Vendo Aquela Lua", "Exaltasamba"],
    ["Me Apaixonei Pela Pessoa Errada", "Exaltasamba"], ["Telegrama", "Zeca Pagodinho"]
  ],
  "🪗 Forró": [
    ["Camarote", "Wesley Safadão"], ["Ar Condicionado no 15", "Wesley Safadão"],
    ["Xote das Meninas", "Luiz Gonzaga"], ["Asa Branca", "Luiz Gonzaga"],
    ["Esperando na Janela", "Gilberto Gil"], ["Dengo", "João Gomes"]
  ],
  "🙏 Gospel": [
    ["Deus de Promessas", "Davi Sacer"], ["Ninguém Explica Deus", "Preto no Branco"],
    ["Oceanos", "Hillsong em Português"], ["Meu Alvo", "Kleber Lucas"],
    ["Faz Chover", "Fernandinho"], ["Quão Grande És", "Soraya Moraes"]
  ],
  "📼 Anos 90": [
    ["Garota Nacional", "Skank"], ["Anna Júlia", "Los Hermanos"],
    ["Pro Dia Nascer Feliz", "Barão Vermelho"], ["Exagerado", "Cazuza"],
    ["Epitáfio", "Titãs"], ["Pais e Filhos", "Legião Urbana"]
  ],
  "💛 Românticas": [
    ["Ainda Bem", "Marisa Monte"], ["Meu Abrigo", "Melim"],
    ["Como Eu Quero", "Kid Abelha"], ["Detalhes", "Roberto Carlos"],
    ["Sozinho", "Caetano Veloso"], ["Se Eu Não Te Amasse Tanto Assim", "Ivete Sangalo"]
  ]
};
const AVATARES = ["🦖", "🎤", "😎", "🤠", "👑", "🌟", "🦁", "🐱", "🚀", "⚽"];
const ELOGIOS = [
  [95, "PERFEITO! Você nasceu pra ser estrela! 🌟"],
  [85, "Show de bola! A plateia foi ao delírio! 👏"],
  [70, "Muito bom! Cantou com o coração! 💛"],
  [55, "Boa! Com um pouquinho de treino vira astro! 🎤"],
  [0, "Valeu a coragem! O importante é se divertir! 😂"]
];

/* ---------- camada de dados: Supabase ou local ---------- */
const cfg = window.KARAOKE_CONFIG || {};
const usaSupabase = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("COLE_") &&
                    cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("COLE_");
let sb = null;
if (usaSupabase && window.supabase) sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

const local = {
  ler(chave, padrao) { try { return JSON.parse(localStorage.getItem("karaoke_" + chave)) ?? padrao; } catch { return padrao; } },
  gravar(chave, valor) { localStorage.setItem("karaoke_" + chave, JSON.stringify(valor)); }
};
const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : "id" + Date.now() + Math.random());

const db = {
  async perfis() {
    if (sb) { const { data } = await sb.from("profiles").select("*").order("created_at"); return data || []; }
    return local.ler("profiles", []);
  },
  async criarPerfil(nome, foto) {
    const p = { id: novoId(), name: nome, photo_url: foto, total_points: 0, best_score: 0, created_at: new Date().toISOString() };
    if (sb) { const { data } = await sb.from("profiles").insert({ name: nome, photo_url: foto }).select().single(); return data; }
    const lista = local.ler("profiles", []); lista.push(p); local.gravar("profiles", lista); return p;
  },
  async registrarNota(perfil, musica, artista, nota) {
    if (sb) {
      await sb.from("performances").insert({ profile_id: perfil.id, song: musica, artist: artista, score: nota });
      const { data } = await sb.from("profiles").select("*").eq("id", perfil.id).single();
      const total = (data.total_points || 0) + nota;
      const melhor = Math.max(data.best_score || 0, nota);
      await sb.from("profiles").update({ total_points: total, best_score: melhor }).eq("id", perfil.id);
      return { ...data, total_points: total, best_score: melhor };
    }
    const lista = local.ler("profiles", []);
    const eu = lista.find(p => p.id === perfil.id);
    if (eu) { eu.total_points += nota; eu.best_score = Math.max(eu.best_score, nota); local.gravar("profiles", lista); return eu; }
    return perfil;
  },
  async fila() {
    if (sb) { const { data } = await sb.from("queue_items").select("*").eq("status", "aguardando").order("created_at"); return data || []; }
    return local.ler("queue", []).filter(q => q.status === "aguardando");
  },
  async entrarNaFila(perfil, musica, artista) {
    const item = { id: novoId(), profile_id: perfil.id, song: musica, artist: artista, status: "aguardando", created_at: new Date().toISOString() };
    if (sb) await sb.from("queue_items").insert({ profile_id: perfil.id, song: musica, artist: artista });
    else { const l = local.ler("queue", []); l.push(item); local.gravar("queue", l); }
  },
  async tirarDaFila(item) {
    if (sb) await sb.from("queue_items").update({ status: "cantada" }).eq("id", item.id);
    else { const l = local.ler("queue", []); const i = l.find(q => q.id === item.id); if (i) i.status = "cantada"; local.gravar("queue", l); }
  },
  async comentarios() {
    if (sb) { const { data } = await sb.from("comments").select("*").order("created_at", { ascending: false }).limit(50); return data || []; }
    return local.ler("comments", []).slice().reverse();
  },
  async comentar(perfil, texto) {
    const c = { id: novoId(), profile_id: perfil.id, text: texto, created_at: new Date().toISOString() };
    if (sb) await sb.from("comments").insert({ profile_id: perfil.id, text: texto });
    else { const l = local.ler("comments", []); l.push(c); local.gravar("comments", l); }
  },
  async reacoes() {
    if (sb) { const { data } = await sb.from("reactions").select("*"); return data || []; }
    return local.ler("reactions", []);
  },
  async reagir(perfil, comentarioId, emoji) {
    const r = { id: novoId(), comment_id: comentarioId, profile_id: perfil.id, emoji };
    if (sb) await sb.from("reactions").insert({ comment_id: comentarioId, profile_id: perfil.id, emoji });
    else { const l = local.ler("reactions", []); l.push(r); local.gravar("reactions", l); }
  },
  async favoritas(perfil) {
    if (sb) { const { data } = await sb.from("favorites").select("*").eq("profile_id", perfil.id).order("created_at"); return data || []; }
    return local.ler("favorites", []).filter(f => f.profile_id === perfil.id);
  },
  async favoritar(perfil, musica, artista) {
    const f = { id: novoId(), profile_id: perfil.id, song: musica, artist: artista };
    if (sb) await sb.from("favorites").insert({ profile_id: perfil.id, song: musica, artist: artista });
    else { const l = local.ler("favorites", []); l.push(f); local.gravar("favorites", l); }
  }
};

/* ---------- estado ---------- */
let eu = null;               // perfil escolhido
let perfisCache = [];
let avatarEscolhido = AVATARES[0];
let fotoBase64 = null;
let tocando = null;          // {musica, artista, perfil}
let pausado = false;
let polling = null;
let playerYT = null;         // YouTube IFrame Player
let videosResolvidos = [];   // [{id, titulo}] da música atual
let indiceVideo = 0;
let sessaoPalco = 0;         // evita corrida ao trocar de música rápido

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function fotoHtml(perfil, pequena) {
  if (!perfil) return "";
  const foto = perfil.photo_url || "";
  if (foto.startsWith("data:") || foto.startsWith("http"))
    return `<img class="${pequena ? "foto-pequena" : "foto"}" src="${esc(foto)}" alt="">`;
  return `<span class="${pequena ? "avatar-emoji-pequeno" : "avatar-emoji"}">${esc(foto || "🎤")}</span>`;
}
const perfilPorId = id => perfisCache.find(p => p.id === id);

function mostrarTela(id) {
  ["tela-perfis", "tela-principal", "tela-palco", "tela-nota"].forEach(t => $(t).hidden = t !== id);
  const foco = document.querySelector(`#${id} button, #${id} input`);
  if (foco) foco.focus();
}

/* ---------- perfis ---------- */
async function carregarPerfis() {
  perfisCache = await db.perfis();
  const lista = $("lista-perfis");
  lista.innerHTML = perfisCache.length ? "" : '<p class="vazio">Nenhum perfil ainda. Crie o seu!</p>';
  perfisCache.forEach(p => {
    const b = document.createElement("button");
    b.className = "perfil-card";
    b.innerHTML = `${fotoHtml(p)}<br>${esc(p.name)}<span class="pontos">⭐ ${p.total_points || 0} pontos</span>`;
    b.onclick = () => entrar(p);
    lista.appendChild(b);
  });
}
function entrar(perfil) {
  eu = perfil;
  $("perfil-atual").innerHTML = `${fotoHtml(eu, true)} ${esc(eu.name)} <span class="pontos">⭐ ${eu.total_points || 0}</span>`;
  mostrarTela("tela-principal");
  atualizarTudo();
  clearInterval(polling);
  polling = setInterval(atualizarAoVivo, 8000);
}

/* ---------- músicas ---------- */
function montarCategorias() {
  const area = $("categorias");
  area.innerHTML = "";
  Object.entries(CATEGORIAS).forEach(([nome, musicas]) => {
    const sec = document.createElement("section");
    sec.className = "categoria";
    sec.innerHTML = `<h3>${esc(nome)}</h3>`;
    const grade = document.createElement("div");
    grade.className = "grade-musicas";
    musicas.forEach(([musica, artista]) => grade.appendChild(cartaoMusica(musica, artista)));
    sec.appendChild(grade);
    area.appendChild(sec);
  });
}
function cartaoMusica(musica, artista) {
  const div = document.createElement("div");
  div.className = "musica";
  div.innerHTML = `<div class="titulo">${esc(musica)}</div><div class="artista">${esc(artista)}</div>`;
  const cantar = document.createElement("button"); cantar.className = "cantar"; cantar.textContent = "🎤 Cantar";
  cantar.onclick = () => cantarMusica(musica, artista, eu);
  const fila = document.createElement("button"); fila.textContent = "📋 Fila";
  fila.onclick = async () => { await db.entrarNaFila(eu, musica, artista); atualizarFila(); alert(`"${musica}" entrou na fila!`); };
  const fav = document.createElement("button"); fav.textContent = "❤️";
  fav.onclick = async () => { await db.favoritar(eu, musica, artista); atualizarFavoritas(); alert("Salva nas suas favoritas!"); };
  div.append(cantar, fila, fav);
  return div;
}

/* ---------- palco ---------- */
/* Resolução da versão karaokê sem chave de API:
   busca em instâncias públicas do Piped/Invidious (do navegador do
   usuário) e toca o vídeo real embutido via YouTube IFrame API.
   O antigo embed de busca (listType=search) foi descontinuado. */
const INSTANCIAS_PIPED = [
  "https://api.piped.private.coffee",
  "https://pipedapi.ducks.party",
  "https://pipedapi.kavin.rocks",
  "https://pipedapi.leptons.xyz"
];
const INSTANCIAS_INVIDIOUS = [
  "https://inv.nadeko.net",
  "https://invidious.nerdvpn.de",
  "https://yewtu.be"
];
async function buscarJson(url, timeoutMs = 6000) {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), timeoutMs);
  try {
    const resposta = await fetch(url, { signal: controle.signal });
    if (!resposta.ok) throw new Error("HTTP " + resposta.status);
    return await resposta.json();
  } finally { clearTimeout(timer); }
}
function pontuarResultado(titulo, duracao) {
  const t = (titulo || "").toLowerCase();
  let pontos = 0;
  if (/karaok|karaoke/.test(t)) pontos += 50;
  if (/playback|instrumental|sem voz/.test(t)) pontos += 25;
  if (/letra|lyric/.test(t)) pontos += 15;
  if (/oficial|official|clipe/.test(t)) pontos -= 20;
  if (duracao >= 60 && duracao <= 480) pontos += 20;
  else if (duracao > 0) pontos -= 30;
  return pontos;
}
function ordenarResultados(lista) {
  const vistos = new Set();
  return lista
    .filter(v => v.id && !vistos.has(v.id) && vistos.add(v.id))
    .sort((a, b) => pontuarResultado(b.titulo, b.duracao) - pontuarResultado(a.titulo, a.duracao))
    .slice(0, 8);
}
async function resolverVideos(musica, artista) {
  const chaveCache = "video_" + (artista + " " + musica).toLowerCase().trim();
  const emCache = local.ler(chaveCache, null);
  if (Array.isArray(emCache) && emCache.length) return emCache;
  const busca = encodeURIComponent(`${artista || ""} ${musica} karaokê letra`.trim());
  for (const base of INSTANCIAS_PIPED) {
    try {
      const dados = await buscarJson(`${base}/search?q=${busca}&filter=videos`);
      const lista = ordenarResultados((dados.items || [])
        .filter(i => i.type === "stream" || (i.url || "").includes("watch?v="))
        .map(i => ({
          id: (i.url || "").split("v=")[1]?.split("&")[0],
          titulo: i.title, duracao: i.duration || 0
        })));
      if (lista.length) { local.gravar(chaveCache, lista); return lista; }
    } catch { /* tenta a próxima instância */ }
  }
  for (const base of INSTANCIAS_INVIDIOUS) {
    try {
      const dados = await buscarJson(`${base}/api/v1/search?q=${busca}&type=video`);
      const lista = ordenarResultados((Array.isArray(dados) ? dados : [])
        .map(i => ({ id: i.videoId, titulo: i.title, duracao: i.lengthSeconds || 0 })));
      if (lista.length) { local.gravar(chaveCache, lista); return lista; }
    } catch { /* tenta a próxima instância */ }
  }
  return [];
}
let promessaApiYT = null;
function carregarApiYT() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (!promessaApiYT) {
    promessaApiYT = new Promise(resolve => {
      const anterior = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (anterior) anterior(); resolve(); };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    });
  }
  return promessaApiYT;
}
function pararPlayer() {
  sessaoPalco++;
  if (playerYT) { try { playerYT.destroy(); } catch { /* já destruído */ } playerYT = null; }
  $("player").innerHTML = "";
}
async function tocarVideoAtual(sessao) {
  const video = videosResolvidos[indiceVideo];
  if (!video) {
    $("player").innerHTML = '<p class="vazio">Não achei uma versão karaokê dessa música agora. 😢<br>Tente outra música ou busque pelo nome do artista junto.</p>';
    return;
  }
  await carregarApiYT();
  if (sessao !== sessaoPalco) return;
  $("player").innerHTML = '<div id="player-yt"></div>';
  playerYT = new YT.Player("player-yt", {
    videoId: video.id,
    playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 1 },
    events: {
      onReady: evento => { if (sessao === sessaoPalco) evento.target.playVideo(); },
      onError: evento => {
        // 100/101/150: vídeo removido ou incorporação bloqueada -> próximo resultado
        if (sessao !== sessaoPalco) return;
        if ([100, 101, 150].includes(evento.data) && indiceVideo < videosResolvidos.length - 1) {
          indiceVideo++;
          tocarVideoAtual(sessao);
        } else if (indiceVideo < videosResolvidos.length - 1) {
          indiceVideo++;
          tocarVideoAtual(sessao);
        } else {
          $("player").innerHTML = '<p class="vazio">Essa versão não deixou tocar dentro do app. 😢<br>Escolha outra música.</p>';
        }
      }
    }
  });
}
async function cantarMusica(musica, artista, perfil) {
  tocando = { musica, artista, perfil };
  pausado = false;
  $("palco-titulo").textContent = musica;
  $("palco-cantor").innerHTML = `🎤 ${esc(perfil.name)} ${artista ? "• " + esc(artista) : ""}`;
  pararPlayer();
  const sessao = sessaoPalco;
  $("player").innerHTML = '<p class="vazio">🔎 Procurando a versão karaokê...</p>';
  $("overlay-pausa").classList.remove("pausado");
  $("overlay-pausa").textContent = "⏸️";
  $("btn-pausar").textContent = "⏸️ Pausar";
  mostrarTela("tela-palco");
  atualizarAoVivo();
  videosResolvidos = await resolverVideos(musica, artista);
  if (sessao !== sessaoPalco) return;
  indiceVideo = 0;
  tocarVideoAtual(sessao);
}
function alternarPausa() {
  // O overlay protege o vídeo: tocar na tela pausa/continua sem abrir o YouTube.
  if (!playerYT || !playerYT.getPlayerState) return;
  const estado = playerYT.getPlayerState();
  pausado = estado === YT.PlayerState.PLAYING || estado === YT.PlayerState.BUFFERING;
  if (pausado) playerYT.pauseVideo(); else playerYT.playVideo();
  $("overlay-pausa").classList.toggle("pausado", pausado);
  $("overlay-pausa").textContent = pausado ? "▶️" : "⏸️";
  $("btn-pausar").textContent = pausado ? "▶️ Continuar" : "⏸️ Pausar";
}
async function proximaDaFila() {
  const fila = await db.fila();
  if (!fila.length) { alert("A fila está vazia. Escolha uma música!"); mostrarTela("tela-principal"); return; }
  const item = fila[0];
  await db.tirarDaFila(item);
  cantarMusica(item.song, item.artist, perfilPorId(item.profile_id) || eu);
}
async function terminarEVerNota() {
  if (!tocando) return;
  const nota = 55 + Math.floor(Math.random() * 46); // 55 a 100, diversão garantida
  const cantor = tocando.perfil;
  const atualizado = await db.registrarNota(cantor, tocando.musica, tocando.artista, nota);
  if (cantor.id === eu.id) { eu = atualizado; entrarSemTrocarTela(); }
  perfisCache = await db.perfis();
  pararPlayer();
  $("nota-cantor").innerHTML = `${fotoHtml(cantor, true)} ${esc(cantor.name)} cantou "${esc(tocando.musica)}"`;
  $("nota-estrelas").textContent = "⭐".repeat(Math.max(1, Math.round(nota / 20)));
  $("nota-elogio").textContent = (ELOGIOS.find(([min]) => nota >= min) || ELOGIOS.at(-1))[1];
  mostrarTela("tela-nota");
  animarNota(nota);
  soltarConfetes();
}
function entrarSemTrocarTela() {
  $("perfil-atual").innerHTML = `${fotoHtml(eu, true)} ${esc(eu.name)} <span class="pontos">⭐ ${eu.total_points || 0}</span>`;
}
function animarNota(nota) {
  const el = $("nota-numero"); let atual = 0;
  const timer = setInterval(() => {
    atual += 2; if (atual >= nota) { atual = nota; clearInterval(timer); }
    el.textContent = atual;
  }, 30);
}
function soltarConfetes() {
  const area = $("confetes"); area.innerHTML = "";
  const cores = ["#ff2e88", "#ffd60a", "#00c2ff", "#8b3dff", "#2eff8b"];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement("div");
    c.className = "confete";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = cores[i % cores.length];
    c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    area.appendChild(c);
  }
  setTimeout(() => area.innerHTML = "", 6000);
}

/* ---------- fila, ranking, mural, favoritas ---------- */
async function atualizarFila() {
  const fila = await db.fila();
  $("fila-contador").textContent = fila.length || "";
  const html = fila.length ? fila.map((item, i) => {
    const p = perfilPorId(item.profile_id);
    return `<div class="item-lista">${fotoHtml(p, true)}<div class="cresce"><strong>${i + 1}. ${esc(item.song)}</strong>
      <div class="suave">${esc(item.artist || "")} • pedido por ${esc(p ? p.name : "alguém")}</div></div></div>`;
  }).join("") : '<p class="vazio">Fila vazia. Peça uma música na aba Músicas!</p>';
  $("lista-fila").innerHTML = html;
  $("palco-fila").innerHTML = html;
}
async function atualizarRanking() {
  perfisCache = await db.perfis();
  const ordem = [...perfisCache].sort((a, b) => (b.total_points || 0) - (a.total_points || 0));
  const medalhas = ["🥇", "🥈", "🥉"];
  $("podio").innerHTML = ordem.slice(0, 3).map((p, i) =>
    `<div class="podio-lugar ${i === 0 ? "primeiro" : ""}"><div class="medalha">${medalhas[i]}</div>
     ${fotoHtml(p)}<div><strong>${esc(p.name)}</strong></div>
     <span class="pontos">⭐ ${p.total_points || 0} pontos</span></div>`).join("") ||
    '<p class="vazio">Ninguém cantou ainda. Seja o primeiro!</p>';
  $("lista-ranking").innerHTML = ordem.map((p, i) =>
    `<div class="item-lista">${fotoHtml(p, true)}<div class="cresce"><strong>${i + 1}º ${esc(p.name)}</strong>
     <div class="suave">melhor nota: ${p.best_score || 0}</div></div><strong>⭐ ${p.total_points || 0}</strong></div>`).join("");
}
async function atualizarMural() {
  const [comentarios, reacoes] = await Promise.all([db.comentarios(), db.reacoes()]);
  const html = comentarios.length ? comentarios.map(c => {
    const p = perfilPorId(c.profile_id);
    const minhas = reacoes.filter(r => r.comment_id === c.id);
    const conta = e => minhas.filter(r => r.emoji === e).length;
    return `<div class="comentario"><div class="cabeca">${fotoHtml(p, true)} ${esc(p ? p.name : "alguém")}</div>
      <div class="texto">${esc(c.text)}</div>
      <div class="reacoes">${["👏", "❤️", "😂"].map(e =>
        `<button data-comentario="${c.id}" data-emoji="${e}">${e} ${conta(e) || ""}</button>`).join("")}</div></div>`;
  }).join("") : '<p class="vazio">Nenhum comentário ainda. Comece a festa!</p>';
  $("lista-comentarios").innerHTML = html;
  $("palco-mural").innerHTML = html;
  document.querySelectorAll(".reacoes button").forEach(b => {
    b.onclick = async () => { await db.reagir(eu, b.dataset.comentario, b.dataset.emoji); atualizarMural(); };
  });
}
async function atualizarFavoritas() {
  if (!eu) return;
  const favs = await db.favoritas(eu);
  const area = $("lista-favoritas");
  area.innerHTML = favs.length ? "" : '<p class="vazio">Nenhuma favorita ainda. Toque no ❤️ de uma música!</p>';
  const grade = document.createElement("div"); grade.className = "grade-musicas";
  favs.forEach(f => grade.appendChild(cartaoMusica(f.song, f.artist)));
  area.appendChild(grade);
}
async function atualizarAoVivo() { if (eu) { await atualizarFila(); await atualizarMural(); } }
async function atualizarTudo() {
  await atualizarFila(); await atualizarRanking(); await atualizarMural(); await atualizarFavoritas();
}

/* ---------- eventos ---------- */
function ligarEventos() {
  $("btn-novo-perfil").onclick = () => { $("form-perfil").hidden = false; $("novo-nome").focus(); };
  $("cancelar-perfil").onclick = () => { $("form-perfil").hidden = true; };
  const areaAvatares = $("avatares");
  AVATARES.forEach(a => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = a;
    if (a === avatarEscolhido) b.classList.add("escolhido");
    b.onclick = () => {
      avatarEscolhido = a; fotoBase64 = null; $("nova-foto").value = "";
      areaAvatares.querySelectorAll("button").forEach(x => x.classList.toggle("escolhido", x === b));
    };
    areaAvatares.appendChild(b);
  });
  $("nova-foto").onchange = evento => {
    const arquivo = evento.target.files[0];
    if (!arquivo) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const lado = 200; canvas.width = lado; canvas.height = lado;
      const ctx = canvas.getContext("2d");
      const corte = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - corte) / 2, (img.height - corte) / 2, corte, corte, 0, 0, lado, lado);
      fotoBase64 = canvas.toDataURL("image/jpeg", 0.8);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(arquivo);
  };
  $("form-perfil").onsubmit = async evento => {
    evento.preventDefault();
    const nome = $("novo-nome").value.trim();
    if (!nome) return;
    const perfil = await db.criarPerfil(nome, fotoBase64 || avatarEscolhido);
    $("form-perfil").hidden = true; $("novo-nome").value = ""; fotoBase64 = null;
    await carregarPerfis();
    entrar(perfil);
  };
  document.querySelectorAll(".aba[data-aba]").forEach(aba => {
    aba.onclick = () => {
      document.querySelectorAll(".aba").forEach(a => a.classList.toggle("ativa", a === aba));
      ["musicas", "fila", "ranking", "mural", "favoritas"].forEach(nome =>
        $("aba-" + nome).hidden = nome !== aba.dataset.aba);
      atualizarTudo();
    };
  });
  $("btn-trocar-perfil").onclick = async () => { await carregarPerfis(); mostrarTela("tela-perfis"); };
  $("form-busca").onsubmit = evento => {
    evento.preventDefault();
    const texto = $("busca-texto").value.trim();
    if (texto) cantarMusica(texto, "", eu);
  };
  $("form-comentario").onsubmit = async evento => {
    evento.preventDefault();
    const texto = $("comentario-texto").value.trim();
    if (!texto) return;
    await db.comentar(eu, texto);
    $("comentario-texto").value = "";
    atualizarMural();
  };
  $("btn-tocar-proxima").onclick = proximaDaFila;
  $("overlay-pausa").onclick = alternarPausa;
  $("btn-pausar").onclick = alternarPausa;
  $("btn-tela-cheia").onclick = () => {
    const wrap = $("video-wrap");
    if (wrap.requestFullscreen) wrap.requestFullscreen();
  };
  $("btn-terminei").onclick = terminarEVerNota;
  $("btn-proxima").onclick = proximaDaFila;
  $("btn-voltar").onclick = () => { pararPlayer(); mostrarTela("tela-principal"); atualizarTudo(); };
  $("btn-nota-proxima").onclick = proximaDaFila;
  $("btn-nota-voltar").onclick = () => { mostrarTela("tela-principal"); atualizarTudo(); };
  // Setas do controle remoto / teclado: mover o foco entre botões
  document.addEventListener("keydown", evento => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(evento.key)) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    const focaveis = [...document.querySelectorAll("button:not([hidden]), input:not([hidden])")]
      .filter(el => el.offsetParent !== null);
    if (!focaveis.length) return;
    const atual = focaveis.indexOf(document.activeElement);
    const passo = (evento.key === "ArrowDown" || evento.key === "ArrowRight") ? 1 : -1;
    const proximo = focaveis[(atual + passo + focaveis.length) % focaveis.length];
    proximo.focus();
    evento.preventDefault();
  });
}

/* ---------- início ---------- */
(async function iniciar() {
  if (!sb) $("aviso-local").hidden = false;
  montarCategorias();
  ligarEventos();
  await carregarPerfis();
  mostrarTela("tela-perfis");
})();
