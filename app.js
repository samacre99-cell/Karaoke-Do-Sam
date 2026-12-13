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
    ["Me Apaixonei Pela Pessoa Errada", "Exaltasamba"], ["Telegrama", "Zeca Baleiro"]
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

/* ---------- PIN e senha do dono: só hash, nunca o número puro ---------- */
async function sha256Hex(texto) {
  const dados = new TextEncoder().encode(texto);
  const resumo = await crypto.subtle.digest("SHA-256", dados);
  return [...new Uint8Array(resumo)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const hashPin = (pin, perfilId) => sha256Hex(`karaoke-pin:${perfilId}:${pin}`);
const hashSenhaDono = pin => sha256Hex(`karaoke-do-sam-admin:${pin}`);
let donoAtivo = sessionStorage.getItem("karaoke_dono") === "1";

const db = {
  async perfis() {
    if (sb) { const { data } = await sb.from("profiles").select("*").order("created_at"); return data || []; }
    return local.ler("profiles", []);
  },
  async criarPerfil(nome, foto, pin) {
    const p = { id: novoId(), name: nome, photo_url: foto, total_points: 0, best_score: 0, pin_hash: null, created_at: new Date().toISOString() };
    if (sb) {
      const { data, error } = await sb.from("profiles").insert({ name: nome, photo_url: foto }).select().single();
      if (error || !data) throw new Error("Não consegui criar o perfil. Confira a internet e tente de novo.");
      if (pin) {
        // Guarda só o hash do PIN (com o id do perfil de tempero/salt)
        const hash = await hashPin(pin, data.id);
        const { error: erroPin } = await sb.from("profiles").update({ pin_hash: hash }).eq("id", data.id);
        if (erroPin) {
          // Coluna pin_hash ainda não existe no banco: perfil criado sem PIN
          return { ...data, pinNaoSalvo: true };
        }
        return { ...data, pin_hash: hash };
      }
      return data;
    }
    if (pin) p.pin_hash = await hashPin(pin, p.id);
    const lista = local.ler("profiles", []); lista.push(p); local.gravar("profiles", lista); return p;
  },
  async definirPin(perfil, pin) {
    // pin = 4 números para definir/trocar, ou null para tirar o PIN
    const hash = pin ? await hashPin(pin, perfil.id) : null;
    if (sb) {
      const { error } = await sb.from("profiles").update({ pin_hash: hash }).eq("id", perfil.id);
      if (error) throw new Error("O PIN ainda não está ativado no banco de dados. Avise o dono do Karaokê.");
    } else {
      const lista = local.ler("profiles", []);
      const euLocal = lista.find(p => p.id === perfil.id);
      if (euLocal) { euLocal.pin_hash = hash; local.gravar("profiles", lista); }
    }
    return { ...perfil, pin_hash: hash };
  },
  /* ----- modo dono ----- */
  async apagarComentario(comentarioId) {
    if (sb) {
      const { error } = await sb.from("comments").delete().eq("id", comentarioId);
      if (error) throw new Error("Não consegui apagar o comentário.");
    } else {
      local.gravar("comments", local.ler("comments", []).filter(c => c.id !== comentarioId));
      local.gravar("reactions", local.ler("reactions", []).filter(r => r.comment_id !== comentarioId));
    }
  },
  async apagarPerfil(perfilId) {
    if (sb) {
      const { error } = await sb.from("profiles").delete().eq("id", perfilId);
      if (error) throw new Error("Não consegui apagar o perfil.");
    } else {
      local.gravar("profiles", local.ler("profiles", []).filter(p => p.id !== perfilId));
    }
  },
  async removerItemFila(itemId) {
    if (sb) {
      const { error } = await sb.from("queue_items").delete().eq("id", itemId);
      if (error) throw new Error("Não consegui tirar da fila.");
    } else {
      local.gravar("queue", local.ler("queue", []).filter(q => q.id !== itemId));
    }
  },
  async zerarPontos(perfilId) {
    if (sb) {
      const { error } = await sb.from("profiles").update({ total_points: 0, best_score: 0 }).eq("id", perfilId);
      if (error) throw new Error("Não consegui zerar os pontos.");
    } else {
      const lista = local.ler("profiles", []);
      const p = lista.find(x => x.id === perfilId);
      if (p) { p.total_points = 0; p.best_score = 0; local.gravar("profiles", lista); }
    }
  },
  async registrarNota(perfil, musica, artista, nota) {
    if (sb) {
      const { error: erroNota } = await sb.from("performances").insert({ profile_id: perfil.id, song: musica, artist: artista, score: nota });
      if (erroNota) throw new Error("Não consegui salvar a nota. Confira a internet.");
      const { data, error } = await sb.from("profiles").select("*").eq("id", perfil.id).single();
      if (error || !data) throw new Error("Não consegui ler os pontos do perfil.");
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
    const existentes = await db.favoritas(perfil);
    if (existentes.some(x => x.song === musica && (x.artist || "") === (artista || ""))) return false;
    if (sb) await sb.from("favorites").insert({ profile_id: perfil.id, song: musica, artist: artista });
    else { const l = local.ler("favorites", []); l.push(f); local.gravar("favorites", l); }
    return true;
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
let maiorPosicao = 0;        // maior ponto alcançado no vídeo (segundos)
let duracaoVideo = 0;        // duração do vídeo atual (segundos)
let relogioPalco = null;     // acompanha o tempo cantado
let notaRegistrada = false;  // evita nota duplicada clicando 2x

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

function dinoFala(texto) {
  const balao = $("dino-balao");
  if (balao) balao.textContent = texto;
}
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
    b.innerHTML = `${fotoHtml(p)}<br>${esc(p.name)}<span class="pontos">⭐ ${p.total_points || 0} pontos</span>` +
      (p.pin_hash ? '<span class="cadeado">🔒 com PIN</span>' : "") +
      (donoAtivo ? `<span class="btn-admin" data-admin="apagar-perfil" data-id="${p.id}" data-nome="${esc(p.name)}">🗑️ Apagar perfil</span>` : "");
    b.onclick = () => tentarEntrar(p);
    lista.appendChild(b);
  });
  ligarBotoesAdmin();
}
function entrar(perfil) {
  eu = perfil;
  dinoFala(`Bora cantar, ${perfil.name}? 🎤`);
  $("perfil-atual").innerHTML = `${fotoHtml(eu, true)} ${esc(eu.name)} <span class="pontos">⭐ ${eu.total_points || 0}</span>`;
  mostrarTela("tela-principal");
  atualizarTudo();
  clearInterval(polling);
  polling = setInterval(atualizarAoVivo, 8000);
}
async function tentarEntrar(perfil) {
  if (!perfil.pin_hash) { entrar(perfil); return; }
  pedirPin({
    titulo: `🔒 Olá, ${perfil.name}!`,
    subtitulo: "Digite seu PIN de 4 números para entrar no seu perfil.",
    aoConfirmar: async pin => {
      if (await hashPin(pin, perfil.id) === perfil.pin_hash) { fecharPin(); entrar(perfil); }
      else mostrarErroPin("PIN errado. Tente de novo.");
    }
  });
}

/* ---------- teclado numérico do PIN ---------- */
let pinAtual = "";
let pinConfig = null;
function pedirPin(config) {
  // config: {titulo, subtitulo, tamanhoMaximo (4 ou 8), aoConfirmar,
  //          textoExtra + aoExtra (botão opcional, ex.: tirar o PIN)}
  pinConfig = { tamanhoMaximo: 4, ...config };
  pinAtual = "";
  $("pin-titulo").textContent = config.titulo;
  $("pin-subtitulo").textContent = config.subtitulo || "";
  $("pin-erro").hidden = true;
  const extra = $("pin-extra");
  extra.hidden = !config.textoExtra;
  extra.textContent = config.textoExtra || "";
  desenharPontosPin();
  $("modal-pin").hidden = false;
  const primeira = document.querySelector('.pin-teclado button[data-num="1"]');
  if (primeira) primeira.focus();
}
function desenharPontosPin() {
  const total = pinConfig && pinConfig.tamanhoMaximo === 4 ? 4 : Math.max(4, pinAtual.length);
  $("pin-pontos").textContent =
    "●".repeat(pinAtual.length) + "○".repeat(Math.max(0, total - pinAtual.length));
}
function mostrarErroPin(texto) {
  pinAtual = "";
  desenharPontosPin();
  const erro = $("pin-erro");
  erro.textContent = texto;
  erro.hidden = false;
}
function fecharPin() {
  $("modal-pin").hidden = true;
  pinAtual = "";
  pinConfig = null;
}
async function confirmarPin() {
  if (!pinConfig) return;
  if (pinConfig.tamanhoMaximo === 4 && pinAtual.length !== 4) {
    mostrarErroPin("Digite os 4 números do PIN.");
    return;
  }
  if (pinAtual.length < 4) {
    mostrarErroPin("Digite pelo menos 4 números.");
    return;
  }
  await pinConfig.aoConfirmar(pinAtual);
}
function ligarTecladoPin() {
  document.querySelectorAll(".pin-teclado button[data-num]").forEach(b => {
    b.onclick = () => {
      if (!pinConfig || pinAtual.length >= pinConfig.tamanhoMaximo) return;
      pinAtual += b.dataset.num;
      $("pin-erro").hidden = true;
      desenharPontosPin();
      if (pinConfig.tamanhoMaximo === 4 && pinAtual.length === 4) confirmarPin();
    };
  });
  $("pin-apagar").onclick = () => { pinAtual = pinAtual.slice(0, -1); desenharPontosPin(); };
  $("pin-confirmar").onclick = confirmarPin;
  $("pin-cancelar").onclick = fecharPin;
  $("pin-extra").onclick = () => { if (pinConfig && pinConfig.aoExtra) pinConfig.aoExtra(); };
  document.addEventListener("keydown", evento => {
    if ($("modal-pin").hidden) return;
    if (/^[0-9]$/.test(evento.key)) {
      const b = document.querySelector(`.pin-teclado button[data-num="${evento.key}"]`);
      if (b) b.click();
    } else if (evento.key === "Backspace") $("pin-apagar").click();
    else if (evento.key === "Enter") confirmarPin();
    else if (evento.key === "Escape") fecharPin();
  });
}

/* ---------- modo dono ---------- */
function atualizarBarraDono() {
  $("barra-dono").hidden = !donoAtivo;
  $("btn-sou-dono").hidden = donoAtivo;
}
async function redesenharComDono() {
  atualizarBarraDono();
  await carregarPerfis();
  if (eu) await atualizarTudo();
}
function ligarModoDono() {
  $("btn-sou-dono").onclick = () => {
    const hashEsperado = (cfg.ADMIN_PIN_HASH || "").trim();
    if (!hashEsperado || hashEsperado === "DEFINIR") {
      alert("O modo dono ainda não foi ativado. O Sam precisa definir a senha de dono primeiro.");
      return;
    }
    pedirPin({
      titulo: "👑 Sou o dono",
      subtitulo: "Digite a senha de dono do Karaokê e toque em ✔️.",
      tamanhoMaximo: 8,
      aoConfirmar: async pin => {
        if (await hashSenhaDono(pin) === hashEsperado) {
          fecharPin();
          donoAtivo = true;
          sessionStorage.setItem("karaoke_dono", "1");
          dinoFala("Modo dono ativo, Sam! 👑 Você pode apagar comentários, perfis e itens da fila.");
          redesenharComDono();
        } else mostrarErroPin("Senha errada. Tente de novo.");
      }
    });
  };
  $("btn-sair-dono").onclick = () => {
    donoAtivo = false;
    sessionStorage.removeItem("karaoke_dono");
    redesenharComDono();
  };
}
/* Botões de administrador dentro das listas (só com modo dono ativo) */
function ligarBotoesAdmin() {
  document.querySelectorAll("[data-admin]").forEach(b => {
    b.onclick = async evento => {
      evento.stopPropagation();
      const acao = b.dataset.admin;
      const id = b.dataset.id;
      const nome = b.dataset.nome || "";
      try {
        if (acao === "apagar-comentario") {
          if (!confirm("Apagar este comentário do mural?")) return;
          await db.apagarComentario(id);
          atualizarMural();
        } else if (acao === "remover-fila") {
          if (!confirm(`Tirar "${nome}" da fila?`)) return;
          await db.removerItemFila(id);
          atualizarFila();
        } else if (acao === "apagar-perfil") {
          if (!confirm(`Apagar o perfil de ${nome}? Isso apaga também os pontos e comentários dele. Não tem volta!`)) return;
          await db.apagarPerfil(id);
          if (eu && eu.id === id) eu = null;
          await carregarPerfis();
          if (eu) atualizarTudo();
        } else if (acao === "zerar-pontos") {
          if (!confirm(`Zerar os pontos de ${nome}?`)) return;
          await db.zerarPontos(id);
          perfisCache = await db.perfis();
          atualizarRanking();
          carregarPerfis();
        }
      } catch (erro) {
        alert(erro.message || "Não consegui fazer isso agora.");
      }
    };
  });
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
  fav.onclick = async () => { const nova = await db.favoritar(eu, musica, artista); atualizarFavoritas(); alert(nova ? "Salva nas suas favoritas!" : "Essa já está nas suas favoritas!"); };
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
const semAcento = texto => (texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/* Artistas famosos: se o título traz outro artista e NÃO traz o certo,
   provavelmente é versão de outra pessoa (ex.: Infiel da Sandy). */
const OUTROS_ARTISTAS = ["sandy", "maiara", "maraisa", "simone", "simaria", "anitta", "luisa sonza",
  "ludmilla", "pabllo vittar", "ze neto", "cristiano araujo", "jorge e mateus", "matheus e kauan",
  "henrique e juliano", "marilia mendonca", "luan santana", "gusttavo lima", "wesley safadao",
  "thiaguinho", "zeca pagodinho", "zeca baleiro", "ivete sangalo", "claudia leitte", "joao gomes",
  "ze vaqueiro", "baroes da pisadinha", "felipe amorim", "ana castela", "luan pereira", "daniel",
  "leonardo", "bruno e marrone", "chitaozinho", "xororo", "roberto carlos", "caetano veloso",
  "gilberto gil", "luiz gonzaga", "skank", "legiao urbana", "titas", "cazuza", "kid abelha",
  "marisa monte", "melim", "exaltasamba", "grupo revelacao", "davi sacer", "fernandinho"];
function pontuarResultado(resultado, musica, artista) {
  const t = semAcento(resultado.titulo);
  const canal = semAcento(resultado.canal);
  let pontos = 0;
  if (/karaok|karaoke/.test(t)) pontos += 50;
  if (/playback|instrumental|sem voz/.test(t)) pontos += 25;
  if (/letra|lyric/.test(t)) pontos += 15;
  if (/oficial|official|clipe/.test(t)) pontos -= 20;
  if (/cover/.test(t)) pontos -= 25;
  if (/sequencia|medley|playlist|so as melhores|top \d+|mix /.test(t)) pontos -= 35;
  const duracao = resultado.duracao || 0;
  if (duracao >= 60 && duracao <= 480) pontos += 20;
  else if (duracao > 0) pontos -= 30;
  // O artista certo no título/canal é o que mais importa
  const artistaNorm = semAcento(artista).trim();
  if (artistaNorm) {
    const palavras = artistaNorm.split(/\s+/).filter(p => p.length > 2 && !["e", "de", "do", "da", "em"].includes(p));
    const noTitulo = palavras.filter(p => t.includes(p)).length;
    const noCanal = palavras.filter(p => canal.includes(p)).length;
    if (t.includes(artistaNorm)) pontos += 120;
    else if (palavras.length && noTitulo === palavras.length) pontos += 100;
    else pontos += noTitulo * 30;
    if (noCanal) pontos += 30;
    const temArtistaCerto = noTitulo > 0 || noCanal > 0;
    if (!temArtistaCerto) {
      pontos -= 60;
      const outro = OUTROS_ARTISTAS.find(nome => t.includes(nome) && !artistaNorm.includes(nome));
      if (outro) pontos -= 80; // versão de outro cantor famoso
    }
  }
  // Título da música presente também ajuda
  const musicaNorm = semAcento(musica).trim();
  if (musicaNorm && t.includes(musicaNorm)) pontos += 90;
  else if (musicaNorm) pontos -= 70; // outra música do mesmo artista não serve
  return pontos;
}
function ordenarResultados(lista, musica, artista) {
  const vistos = new Set();
  return lista
    .filter(v => v.id && !vistos.has(v.id) && vistos.add(v.id))
    .sort((a, b) => pontuarResultado(b, musica, artista) - pontuarResultado(a, musica, artista))
    .slice(0, 8);
}
async function resolverVideos(musica, artista) {
  const chaveCache = "video2_" + (artista + " " + musica).toLowerCase().trim();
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
          titulo: i.title, duracao: i.duration || 0, canal: i.uploaderName || ""
        })), musica, artista);
      if (lista.length) { local.gravar(chaveCache, lista); return lista; }
    } catch { /* tenta a próxima instância */ }
  }
  for (const base of INSTANCIAS_INVIDIOUS) {
    try {
      const dados = await buscarJson(`${base}/api/v1/search?q=${busca}&type=video`);
      const lista = ordenarResultados((Array.isArray(dados) ? dados : [])
        .map(i => ({ id: i.videoId, titulo: i.title, duracao: i.lengthSeconds || 0, canal: i.author || "" })), musica, artista);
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
  clearInterval(relogioPalco); relogioPalco = null;
  if (playerYT) { try { playerYT.destroy(); } catch { /* já destruído */ } playerYT = null; }
  $("player").innerHTML = "";
}
function acompanharTempo(sessao) {
  clearInterval(relogioPalco);
  relogioPalco = setInterval(() => {
    if (sessao !== sessaoPalco || !playerYT || !playerYT.getCurrentTime) return;
    try {
      const posicao = playerYT.getCurrentTime() || 0;
      const duracao = playerYT.getDuration() || 0;
      if (duracao > 0) duracaoVideo = duracao;
      if (posicao > maiorPosicao) maiorPosicao = posicao;
    } catch { /* player ainda carregando */ }
  }, 1000);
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
      onReady: evento => {
        if (sessao !== sessaoPalco) return;
        evento.target.playVideo();
        acompanharTempo(sessao);
      },
      onStateChange: evento => {
        // Vídeo acabou = cantou até o fim, nota automática
        if (sessao === sessaoPalco && evento.data === YT.PlayerState.ENDED) terminarEVerNota();
      },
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
          // Nenhuma versão tocou: limpa o cache pra buscar de novo na próxima
          if (tocando) localStorage.removeItem("karaoke_video2_" + ((tocando.artista || "") + " " + tocando.musica).toLowerCase().trim());
          $("player").innerHTML = '<p class="vazio">Essa versão não deixou tocar dentro do app. 😢<br>Escolha outra música.</p>';
        }
      }
    }
  });
}
async function cantarMusica(musica, artista, perfil) {
  tocando = { musica, artista, perfil };
  pausado = false;
  maiorPosicao = 0; duracaoVideo = 0; notaRegistrada = false;
  dinoFala(`Solta a voz, ${perfil.name}! 🎤 Canta até o fim pra nota ser alta!`);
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
  if (!tocando || notaRegistrada) return;
  notaRegistrada = true;
  // Quanto da música foi cantado de verdade (tempo no player)
  let fracao = 0;
  try {
    if (playerYT && playerYT.getDuration) {
      const duracao = playerYT.getDuration() || duracaoVideo;
      const posicao = Math.max(maiorPosicao, playerYT.getCurrentTime() || 0);
      if (duracao > 0) fracao = Math.min(1, posicao / duracao);
    } else if (duracaoVideo > 0) {
      fracao = Math.min(1, maiorPosicao / duracaoVideo);
    }
  } catch { /* sem player, fração fica 0 */ }
  const porcentagem = Math.round(fracao * 100);
  const cantor = tocando.perfil;
  pararPlayer();
  $("nota-cantor").innerHTML = `${fotoHtml(cantor, true)} ${esc(cantor.name)} cantou "${esc(tocando.musica)}"`;
  if (fracao < 0.3) {
    // Parou cedo demais: sem pontos, sem confete
    $("nota-numero").textContent = "0";
    $("nota-estrelas").textContent = "🎤";
    $("nota-elogio").textContent = "Você parou cedo demais! 😅";
    $("nota-detalhe").textContent = `Você cantou só ${porcentagem}% da música. Cante pelo menos 30% pra valer pontos, e até o fim pra nota ser alta!`;
    dinoFala("Opa, parou no comecinho! Canta mais um pouco da próxima! 🦖");
    mostrarTela("tela-nota");
    return;
  }
  // Nota cheia só cantando até perto do fim: a base é sorteada,
  // mas multiplicada pelo quanto da música foi cantado.
  const base = 70 + Math.floor(Math.random() * 31); // 70 a 100
  const nota = Math.max(10, Math.round(base * (0.35 + 0.65 * fracao)));
  try {
    const atualizado = await db.registrarNota(cantor, tocando.musica, tocando.artista, nota);
    if (cantor.id === eu.id) { eu = atualizado; entrarSemTrocarTela(); }
  } catch (erro) {
    alert(erro.message || "Não consegui salvar a nota.");
  }
  perfisCache = await db.perfis();
  $("nota-estrelas").textContent = "⭐".repeat(Math.max(1, Math.round(nota / 20)));
  $("nota-elogio").textContent = (ELOGIOS.find(([min]) => nota >= min) || ELOGIOS.at(-1))[1];
  $("nota-detalhe").textContent = `Você cantou ${porcentagem}% da música e ganhou +${nota} pontos! 🎉`;
  dinoFala(nota >= 85 ? "Uau! Que show! 👏🦖" : "Muito bem! Bora pra próxima? 🦖");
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
      <div class="suave">${esc(item.artist || "")} • pedido por ${esc(p ? p.name : "alguém")}</div></div>` +
      (donoAtivo ? `<button class="btn-admin" data-admin="remover-fila" data-id="${item.id}" data-nome="${esc(item.song)}">🗑️ Tirar</button>` : "") +
      `</div>`;
  }).join("") : '<p class="vazio">Fila vazia. Peça uma música na aba Músicas!</p>';
  $("lista-fila").innerHTML = html;
  $("palco-fila").innerHTML = html;
  ligarBotoesAdmin();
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
     <div class="suave">melhor nota: ${p.best_score || 0}</div></div><strong>⭐ ${p.total_points || 0}</strong>` +
     (donoAtivo ? `<button class="btn-admin neutro" data-admin="zerar-pontos" data-id="${p.id}" data-nome="${esc(p.name)}">Zerar pontos</button>
     <button class="btn-admin" data-admin="apagar-perfil" data-id="${p.id}" data-nome="${esc(p.name)}">🗑️ Apagar</button>` : "") +
     `</div>`).join("");
  ligarBotoesAdmin();
}
async function atualizarMural() {
  const [comentarios, reacoes] = await Promise.all([db.comentarios(), db.reacoes()]);
  const html = comentarios.length ? comentarios.map(c => {
    const p = perfilPorId(c.profile_id);
    const minhas = reacoes.filter(r => r.comment_id === c.id);
    const conta = e => minhas.filter(r => r.emoji === e).length;
    return `<div class="comentario"><div class="cabeca">${fotoHtml(p, true)} ${esc(p ? p.name : "alguém")}` +
      (donoAtivo ? `<button class="btn-admin" data-admin="apagar-comentario" data-id="${c.id}">🗑️ Apagar</button>` : "") +
      `</div>
      <div class="texto">${esc(c.text)}</div>
      <div class="reacoes">${["👏", "❤️", "😂"].map(e =>
        `<button data-comentario="${c.id}" data-emoji="${e}">${e} ${conta(e) || ""}</button>`).join("")}</div></div>`;
  }).join("") : '<p class="vazio">Nenhum comentário ainda. Comece a festa!</p>';
  $("lista-comentarios").innerHTML = html;
  $("palco-mural").innerHTML = html;
  document.querySelectorAll(".reacoes button").forEach(b => {
    b.onclick = async () => { await db.reagir(eu, b.dataset.comentario, b.dataset.emoji); atualizarMural(); };
  });
  ligarBotoesAdmin();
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
async function atualizarAoVivo() {
  if (!eu) return;
  perfisCache = await db.perfis();
  const meuAtualizado = perfilPorId(eu.id);
  if (meuAtualizado) { eu = meuAtualizado; entrarSemTrocarTela(); }
  await atualizarFila();
  await atualizarMural();
}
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
    const pin = $("novo-pin").value.trim();
    if (pin && !/^\d{4}$/.test(pin)) {
      alert("O PIN precisa ter exatamente 4 números, ou deixe o campo vazio para ficar sem PIN.");
      $("novo-pin").focus();
      return;
    }
    try {
      const perfil = await db.criarPerfil(nome, fotoBase64 || avatarEscolhido, pin || null);
      $("form-perfil").hidden = true; $("novo-nome").value = ""; $("novo-pin").value = ""; fotoBase64 = null;
      await carregarPerfis();
      entrar(perfil);
      dinoFala(`Prazer, ${perfil.name}! Escolhe uma música e solta a voz! 🦖`);
      if (perfil.pinNaoSalvo) {
        alert("Seu perfil foi criado, mas o PIN ainda não está ativado no banco de dados. Avise o dono do Karaokê para ativar.");
      }
    } catch (erro) {
      alert(erro.message || "Não consegui criar o perfil. Tente de novo.");
    }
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
  $("btn-meu-pin").onclick = () => {
    if (!eu) return;
    const definirNovo = () => pedirPin({
      titulo: eu.pin_hash ? "🔒 Trocar meu PIN" : "🔒 Criar meu PIN",
      subtitulo: "Digite o novo PIN de 4 números. Depois, só entra no seu perfil quem souber esse PIN.",
      textoExtra: eu.pin_hash ? "Tirar o PIN" : "",
      aoExtra: async () => {
        if (!confirm("Tirar o PIN do seu perfil? Qualquer pessoa poderá entrar nele.")) return;
        try {
          eu = await db.definirPin(eu, null);
          fecharPin();
          await carregarPerfis();
          alert("PIN tirado. Seu perfil ficou aberto, sem senha.");
        } catch (erro) { alert(erro.message); }
      },
      aoConfirmar: async pin => {
        try {
          eu = await db.definirPin(eu, pin);
          fecharPin();
          await carregarPerfis();
          dinoFala("PIN guardado! 🔒 Agora seu perfil está protegido.");
          alert("PIN definido! Na próxima vez, o Karaokê vai pedir os 4 números para entrar no seu perfil.");
        } catch (erro) {
          fecharPin();
          alert(erro.message);
        }
      }
    });
    if (eu.pin_hash) {
      pedirPin({
        titulo: "🔒 Meu PIN",
        subtitulo: "Primeiro digite seu PIN atual para trocar ou tirar.",
        aoConfirmar: async pin => {
          if (await hashPin(pin, eu.id) === eu.pin_hash) definirNovo();
          else mostrarErroPin("PIN atual errado. Tente de novo.");
        }
      });
    } else definirNovo();
  };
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
    if (!$("modal-pin").hidden) return; // teclado do PIN aberto: setas ficam nele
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

/* ---------- instalar como aplicativo (PWA) ---------- */
let conviteInstalar = null;
function ligarInstalacao() {
  window.addEventListener("beforeinstallprompt", evento => {
    evento.preventDefault();
    conviteInstalar = evento;
    $("btn-instalar").hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    conviteInstalar = null;
    $("btn-instalar").hidden = true;
    dinoFala("Karaokê instalado! 🎉 Agora é só tocar no Dino na tela inicial.");
  });
  $("btn-instalar").onclick = async () => {
    if (!conviteInstalar) { $("como-instalar").hidden = false; return; }
    conviteInstalar.prompt();
    await conviteInstalar.userChoice;
    conviteInstalar = null;
    $("btn-instalar").hidden = true;
  };
  $("btn-como-instalar").onclick = () => {
    $("como-instalar").hidden = !$("como-instalar").hidden;
  };
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => { /* sem SW, site funciona igual */ });
  }
}

/* ---------- início ---------- */
(async function iniciar() {
  if (!sb) $("aviso-local").hidden = false;
  montarCategorias();
  ligarEventos();
  ligarTecladoPin();
  ligarModoDono();
  ligarInstalacao();
  atualizarBarraDono();
  await carregarPerfis();
  mostrarTela("tela-perfis");
})();
