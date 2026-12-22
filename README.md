# 🎤 Karaokê do Sam

Um karaokê público e moderno para cantar com a família ou sozinho, na TV, no celular ou no computador.

**O que ele tem:**
- Perfil com nome e foto para cada pessoa
- Categorias: Sertanejo, Pagode, Forró, Gospel, Anos 90 e Românticas
- Busca de qualquer música, tocando a versão karaokê **dentro do app** (sem sair para o YouTube)
- Nota animada com estrelas e confete no fim de cada música
- Ranking da família com pódio
- Fila compartilhada: cada um pede pelo celular e aparece na TV
- Mural de comentários com reações 👏❤️😂
- Músicas favoritas de cada perfil

---

## Como colocar no ar (passo a passo)

São 3 peças gratuitas: **GitHub** (guarda o código), **Supabase** (guarda perfis, pontos e comentários) e **Vercel** (deixa o site no ar para todo mundo).

### 1. Criar o banco de dados no Supabase

1. Entre em [supabase.com](https://supabase.com) e clique em **Start your project**. Entre com sua conta do GitHub.
2. Clique em **New project**, dê o nome `karaoke-do-sam`, crie uma senha para o banco (anote!) e clique em **Create new project**. Espere uns 2 minutos.
3. No menu da esquerda, clique em **SQL Editor** → **New query**.
4. Abra o arquivo `supabase-schema.sql` deste repositório, copie **todo** o texto, cole lá e clique em **Run**.
5. No menu da esquerda, clique na engrenagem **Project Settings** → **API**. Guarde dois dados:
   - **Project URL** (começa com `https://`)
   - Chave **anon public** (um código bem comprido)

### 2. Colar a URL e a chave no app

1. Neste repositório, abra o arquivo `config.js` e clique no lápis ✏️ para editar.
2. Troque `COLE_A_URL_AQUI` pela **Project URL** do Supabase.
3. Troque `COLE_A_CHAVE_AQUI` pela chave **anon public**.
4. Clique em **Commit changes** para salvar.

> Sem esse passo o Karaokê ainda funciona, mas em "modo local": salva tudo só no aparelho de quem abriu.

### 3. Publicar na Vercel

1. Entre em [vercel.com](https://vercel.com) e clique em **Sign Up**. Entre com sua conta do GitHub.
2. Clique em **Add New...** → **Project**.
3. Encontre o repositório **Karaoke-Do-Sam** e clique em **Import**.
4. Não precisa mudar nada: clique em **Deploy** e espere terminar.
5. Pronto! A Vercel mostra o endereço do seu Karaokê (algo como `karaoke-do-sam.vercel.app`). Esse é o link para mandar para todo mundo. 🎉

### Na Android TV

Abra o navegador da TV, digite o endereço do Karaokê, coloque em tela cheia e navegue com as setas do controle remoto. Deixe o atalho na tela inicial da TV para abrir igual a um aplicativo.

---

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A página do Karaokê |
| `styles.css` | O visual (palco neon) |
| `app.js` | O funcionamento: perfis, nota, ranking, fila, mural |
| `config.js` | Onde colar a URL e a chave do Supabase |
| `supabase-schema.sql` | O texto para criar as tabelas no Supabase |

## PIN do perfil, modo dono e aplicativo

- **PIN do perfil (opcional):** ao criar o perfil, a pessoa pode definir um PIN de
  4 números. Quem tem PIN só entra digitando os números; o site guarda só o hash
  (embaralhado), nunca o PIN puro. Para ativar, rode uma vez no SQL Editor do
  Supabase: `alter table public.profiles add column if not exists pin_hash text;`
  (já está no fim do `supabase-schema.sql`). Sem rodar, os perfis continuam
  funcionando, só sem PIN. Quem já tem perfil pode criar/trocar/tirar o PIN no
  botão **🔒 Meu PIN**.
- **Modo dono:** botão discreto **Sou o dono** no rodapé. Com a senha certa, o dono
  pode apagar comentários, perfis falsos e itens da fila, e zerar pontos (sempre
  pedindo confirmação). A senha fica só como hash SHA-256 em `ADMIN_PIN_HASH` no
  `config.js` (hash do texto `karaoke-do-sam-admin:` + PIN).
- **Instalar como aplicativo:** no Android aparece o botão **📲 Instalar o Karaokê**;
  no iPhone, Safari → Compartilhar → Adicionar à Tela de Início. O ícone é o Dino.

## Edição final (salas, dueto, catálogo gigante)

- **Salas de festa com código:** toque em "Criar sala da festa", fale o código de 4 letras pra turma; quem digitar o código entra na mesma sala, com fila e mural só daquela festa. Sem código, todo mundo fica na sala geral.
- **Dueto:** no palco, "Chamar dueto" escolhe outro perfil; a nota vai pros dois.
- **Catálogo:** 582 músicas em 10 categorias (Sertanejo, Pagode, Forró, Gospel, Anos 90, Românticas, MPB, Pop e Funk, Rock Nacional, Internacionais), com busca dentro do catálogo e busca livre de qualquer música.
- **Ranking:** abas Geral, Top da semana e Top do mês.
- **Compartilhar a nota:** na tela da nota, botão pra mandar no WhatsApp ou copiar o texto.

Para ativar as salas no banco, rode uma vez no SQL Editor do Supabase:

```sql
alter table public.queue_items add column if not exists room_code text;
alter table public.comments add column if not exists room_code text;
```

Sem rodar, o site funciona normal, com fila e mural na sala geral.

## QR code, reações, voto da plateia e modo sem nota (21/12/2026)

- **QR code da sala:** ao criar/entrar numa sala, a tela mostra um QR code.
  Apontar a câmera do celular abre o Karaokê já dentro da festa
  (`?sala=XXXX`), sem digitar o código.
- **Reações com emoji:** botões 👏❤️🔥😂⭐🦖 no celular mandam o emoji
  voando pela tela da TV, em tempo real (canal realtime do Supabase,
  sem tabela nova).
- **Nota da plateia:** quando a música acaba, quem está na sala recebe
  no celular um pedido de nota (1 a 5 estrelas). A nota final é a média
  da nota automática com a média da plateia, e entra no ranking.
  Cantor não vota em si mesmo; cada pessoa vota uma vez por música.
- **Modo sem nota:** ao criar a sala, marcar "🙈 Sem nota (pra tímidos)".
  Nessa festa ninguém recebe pontuação, não há voto nem ranking —
  só aplauso e confete. O QR code já leva essa configuração.

Nada disso precisa de SQL novo no Supabase.
