// ============================================================
// CONFIGURAÇÃO DO KARAOKÊ DO SAM
// ============================================================
// Dados do projeto Supabase do Sam (chave anon é pública,
// feita para ficar no site; a segurança é pelas regras do banco).
// ============================================================

window.KARAOKE_CONFIG = {
  SUPABASE_URL: "https://divsjavcvllhdjpfzpac.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpdnNqYXZjdmxsaGRqcGZ6cGFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNzA3NTMsImV4cCI6MjExMjc0Njc1M30.KzLa0iXy5XEFmhVBDEWup-DHTmoqF4JloE03vMnlhb0",

  // Senha do dono (modo administrador), guardada só como hash SHA-256
  // do texto "karaoke-do-sam-admin:" + PIN do dono. A senha pura não
  // fica em lugar nenhum do site.
  ADMIN_PIN_HASH: "d77ae87b5751d741bc032def55cf47e1177ffe4c9fa603136a65ac55c2423dfa"
};
