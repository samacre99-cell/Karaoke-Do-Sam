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
