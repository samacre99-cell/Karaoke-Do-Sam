"use strict";
/* Karaokê do Sam - app público (Vercel + Supabase, com modo local) */

const CATEGORIAS = {
  "🎤 Sertanejo": [
    ["Evidências", "Chitãozinho e Xororó"], ["Fio de Cabelo", "Chitãozinho e Xororó"],
    ["Infiel", "Marília Mendonça"], ["Leão", "Marília Mendonça"],
    ["Esqueça-Me Se For Capaz", "Marília Mendonça"], ["Supera", "Marília Mendonça"],
    ["Todo Mundo Vai Sofrer", "Marília Mendonça"], ["Graveto", "Marília Mendonça"],
    ["Cuida Bem Dela", "Henrique e Juliano"], ["Vidinha de Balada", "Henrique e Juliano"],
    ["Liberdade Provisória", "Henrique e Juliano"], ["Arranhão", "Henrique e Juliano"],
    ["A Maior Saudade", "Henrique e Juliano"], ["Te Esperando", "Luan Santana"],
    ["Acordando o Prédio", "Luan Santana"], ["Te Vivo", "Luan Santana"],
    ["Escreve Aí", "Luan Santana"], ["Chuva de Arroz", "Luan Santana"],
    ["Apelido Carinhoso", "Gusttavo Lima"], ["Balada", "Gusttavo Lima"],
    ["Gatinha Assanhada", "Gusttavo Lima"], ["Boate Azul", "Bruno e Marrone"],
    ["Dormi na Praça", "Bruno e Marrone"], ["Por um Minuto", "Bruno e Marrone"],
    ["Pense em Mim", "Leandro e Leonardo"], ["Não Aprendi Dizer Adeus", "Leandro e Leonardo"],
    ["É o Amor", "Zezé Di Camargo e Luciano"], ["Mentes Tão Bem", "Zezé Di Camargo e Luciano"],
    ["Dois Corações e uma História", "Zezé Di Camargo e Luciano"],
    ["Amo Noite e Dia", "Jorge e Mateus"], ["Logo Eu", "Jorge e Mateus"],
    ["Os Anjos Cantam", "Jorge e Mateus"], ["Propaganda", "Jorge e Mateus"],
    ["Ai Se Eu Te Pego", "Michel Teló"], ["Fugidinha", "Michel Teló"],
    ["50 Reais", "Naiara Azevedo"], ["Medo Bobo", "Maiara e Maraisa"],
    ["10%", "Maiara e Maraisa"], ["Aí Eu Bebo", "Maiara e Maraisa"],
    ["Notificação Preferida", "Zé Neto e Cristiano"], ["Largado às Traças", "Zé Neto e Cristiano"],
    ["Status Que Eu Não Queria", "Zé Neto e Cristiano"], ["Barulho do Foguete", "Zé Neto e Cristiano"],
    ["Boiadeira", "Ana Castela"], ["Nosso Quadro", "Ana Castela"], ["Pipoco", "Ana Castela"],
    ["Erro Gostoso", "Simone Mendes"], ["Dois Tristes", "Simone Mendes"]
  ],
  "🥁 Pagode": [
    ["Caraca Muleque", "Thiaguinho"], ["Falta Você", "Thiaguinho"],
    ["Deixa Acontecer", "Grupo Revelação"], ["Coração Radiante", "Grupo Revelação"],
    ["Velocidade da Luz", "Grupo Revelação"], ["Tá Escrito", "Grupo Revelação"],
    ["Grades do Coração", "Grupo Revelação"], ["Compasso do Amor", "Grupo Revelação"],
    ["Tá Vendo Aquela Lua", "Exaltasamba"], ["Me Apaixonei Pela Pessoa Errada", "Exaltasamba"],
    ["Livre Pra Voar", "Exaltasamba"], ["Amor e Amizade", "Exaltasamba"],
    ["A Pureza da Flor", "Arlindo Cruz"], ["O Show Tem Que Continuar", "Arlindo Cruz"],
    ["Meu Lugar", "Arlindo Cruz"], ["Ainda É Tempo Pra Ser Feliz", "Arlindo Cruz"],
    ["Deixa a Vida Me Levar", "Zeca Pagodinho"], ["Verdade", "Zeca Pagodinho"],
    ["Camarão Que Dorme a Onda Leva", "Zeca Pagodinho"], ["Faixa Amarela", "Zeca Pagodinho"],
    ["Mina de Fé", "Sorriso Maroto"], ["Assim Você Mata o Papai", "Sorriso Maroto"],
    ["Futuro Prometido", "Sorriso Maroto"], ["Sinais", "Sorriso Maroto"],
    ["Primeiro Beijo", "Sorriso Maroto"], ["Jeito Felino", "Raça Negra"],
    ["Cheia de Manias", "Raça Negra"], ["É Tarde Demais", "Raça Negra"],
    ["Cigana", "Raça Negra"], ["Que Pena", "Raça Negra"], ["Doce Paixão", "Raça Negra"],
    ["Inaraí", "Katinguelê"], ["Cilada", "Molejo"], ["Brincadeira de Criança", "Molejo"],
    ["Pega na Mentira", "Molejo"], ["Dança da Vassoura", "Molejo"],
    ["Temporal", "Art Popular"], ["Pimpolho", "Art Popular"], ["Utopia", "Art Popular"],
    ["A Amizade", "Fundo de Quintal"], ["Oitava Cor", "Fundo de Quintal"],
    ["Essa Tal Liberdade", "Só Pra Contrariar"], ["Domingo", "Só Pra Contrariar"],
    ["Que Se Chama Amor", "Só Pra Contrariar"], ["Mineirinho", "Só Pra Contrariar"],
    ["Depois do Prazer", "Só Pra Contrariar"], ["Me Leva", "Ferrugem"],
    ["Pirata e Tesouro", "Ferrugem"], ["Sinto Sua Falta", "Ferrugem"],
    ["Climatizar", "Ferrugem"], ["Eu Juro", "Ferrugem"],
    ["P do Pecado", "Menos é Mais"], ["Lapada Dela", "Menos é Mais"],
    ["Adorei", "Menos é Mais"], ["Melhor Eu Ir", "Menos é Mais"]
  ],
  "🪗 Forró": [
    ["Camarote", "Wesley Safadão"], ["Ar Condicionado no 15", "Wesley Safadão"],
    ["Fala Mal de Mim", "Wesley Safadão"], ["Ressaca de Saudade", "Wesley Safadão"],
    ["Só Pra Castigar", "Wesley Safadão"], ["Você Partiu Meu Coração", "Wesley Safadão"],
    ["A Dama e o Vagabundo", "Wesley Safadão"], ["Romance com Safadeza", "Wesley Safadão"],
    ["Vai Ter Que Aguentar", "Wesley Safadão"], ["Xote das Meninas", "Luiz Gonzaga"],
    ["Asa Branca", "Luiz Gonzaga"], ["Qui Nem Jiló", "Luiz Gonzaga"],
    ["Pagode Russo", "Luiz Gonzaga"], ["Vem Morena", "Luiz Gonzaga"],
    ["Esperando na Janela", "Gilberto Gil"], ["Dengo", "João Gomes"],
    ["Meu Pedaço de Pecado", "João Gomes"], ["Se For Amor", "João Gomes"],
    ["Aquelas Coisas", "João Gomes"], ["Meu Coração", "Aviões do Forró"],
    ["Chupa Que É de Uva", "Aviões do Forró"], ["Agora Chora", "Aviões do Forró"],
    ["Não Valeu", "Aviões do Forró"], ["Volta Amor", "Aviões do Forró"],
    ["Se Não Valorizar", "Aviões do Forró"], ["Beber, Cair e Levantar", "Aviões do Forró"],
    ["Correndo Atrás de Mim", "Aviões do Forró"], ["Lei da Vida", "Aviões do Forró"],
    ["Fiquei Sabendo", "Aviões do Forró"], ["Mala Amarela", "Falamansa"],
    ["Rindo à Toa", "Falamansa"], ["Xote da Alegria", "Falamansa"],
    ["Oh Chuva", "Falamansa"], ["Confidência", "Falamansa"],
    ["Eu Só Quero um Xodó", "Dominguinhos"], ["De Volta pro Aconchego", "Dominguinhos"],
    ["Gostoso Demais", "Dominguinhos"], ["Isso Aqui Tá Bom Demais", "Dominguinhos"],
    ["Tenho Sede", "Dominguinhos"], ["Lamento Sertanejo", "Dominguinhos"],
    ["Morena Tropicana", "Alceu Valença"], ["Anunciação", "Alceu Valença"],
    ["La Belle de Jour", "Alceu Valença"], ["Coração Bobo", "Alceu Valença"],
    ["Dia Branco", "Geraldo Azevedo"], ["Dona da Minha Cabeça", "Geraldo Azevedo"],
    ["Bicho de Sete Cabeças", "Geraldo Azevedo"]
  ],
  "🙏 Gospel": [
    ["Deus de Promessas", "Davi Sacer"], ["Ninguém Explica Deus", "Preto no Branco"],
    ["Oceanos", "Hillsong em Português"], ["Meu Alvo", "Kleber Lucas"],
    ["Faz Chover", "Fernandinho"], ["Santo Pra Sempre", "Fernandinho"],
    ["Caia Fogo", "Fernandinho"], ["Galileu", "Fernandinho"],
    ["Uma Nova História", "Fernandinho"], ["Deus Não Está Morto", "Fernandinho"],
    ["Se o Sol Se Pôr", "Fernandinho"], ["Quão Grande És", "Soraya Moraes"],
    ["Raridade", "Anderson Freire"], ["Acalma o Meu Coração", "Anderson Freire"],
    ["Coração Valente", "Anderson Freire"], ["Efésios 6", "Anderson Freire"],
    ["Descansa", "Stella Laura"], ["Bondade de Deus", "Isaías Saad"],
    ["Lugar Secreto", "Gabriela Rocha"], ["Eu Navegarei", "Gabriela Rocha"],
    ["Atos 2", "Gabriela Rocha"], ["A Bênção", "Gabriela Rocha"],
    ["Vem Jesus", "Gabriela Rocha"], ["Me Atraiu", "Gabriela Rocha"],
    ["Santo Espírito", "Laura Souguellis"], ["Vem Espírito Santo", "Laura Souguellis"],
    ["Águas Purificadoras", "Diante do Trono"], ["Preciso de Ti", "Diante do Trono"],
    ["Manancial", "Diante do Trono"], ["Coração Igual ao Teu", "Diante do Trono"],
    ["A Ele a Glória", "Diante do Trono"], ["Teu Amor Não Falha", "Nívea Soares"],
    ["Em Tua Presença", "Nívea Soares"], ["Santo", "Nívea Soares"],
    ["Espírito Santo", "Fernanda Brum"], ["Meu Respirar", "Vineyard"],
    ["Quero Conhecer Jesus", "Alessandro Vilas Boas"], ["Yeshua", "Alessandro Vilas Boas"],
    ["Maranata", "Ministério Avivah"], ["Sonda-Me, Ó Deus", "Aline Barros"],
    ["Ressuscita-Me", "Aline Barros"], ["Vitória no Deserto", "Aline Barros"],
    ["Casa do Pai", "Aline Barros"], ["Autor da Vida", "Aline Barros"],
    ["Consagração", "Aline Barros"]
  ],
  "📼 Anos 90": [
    ["Garota Nacional", "Skank"], ["Resposta", "Skank"],
    ["É Uma Partida de Futebol", "Skank"], ["Saideira", "Skank"],
    ["Tão Seu", "Skank"], ["Jackie Tequila", "Skank"], ["Pacato Cidadão", "Skank"],
    ["Anna Júlia", "Los Hermanos"], ["Primavera", "Los Hermanos"],
    ["Sentimental", "Los Hermanos"], ["Todo Carnaval Tem Seu Fim", "Los Hermanos"],
    ["Pelados em Santos", "Mamonas Assassinas"], ["Robocop Gay", "Mamonas Assassinas"],
    ["Vira-Vira", "Mamonas Assassinas"], ["1406", "Mamonas Assassinas"],
    ["Jumento Celestino", "Mamonas Assassinas"], ["Mundo Animal", "Mamonas Assassinas"],
    ["Fácil", "Jota Quest"], ["Só Hoje", "Jota Quest"], ["Dias Melhores", "Jota Quest"],
    ["Encontrar Alguém", "Jota Quest"], ["As Dores do Mundo", "Jota Quest"],
    ["De Volta ao Planeta", "Jota Quest"], ["Girassol", "Cidade Negra"],
    ["A Sombra da Maldade", "Cidade Negra"], ["Onde Você Mora", "Cidade Negra"],
    ["Firmamento", "Cidade Negra"], ["Pensamento", "Cidade Negra"], ["A Estrada", "Cidade Negra"],
    ["Presente de um Beija-Flor", "Natiruts"], ["Liberdade Pra Dentro da Cabeça", "Natiruts"],
    ["Sorri, Sou Rei", "Natiruts"], ["Andei Só", "Natiruts"],
    ["Pintura Íntima", "Kid Abelha"], ["Fixação", "Kid Abelha"],
    ["Nada Tanto Assim", "Kid Abelha"], ["Amanhã É 23", "Kid Abelha"],
    ["Lágrimas e Chuva", "Kid Abelha"], ["Alice", "Kid Abelha"],
    ["Malandragem", "Cássia Eller"], ["O Segundo Sol", "Cássia Eller"],
    ["All Star", "Cássia Eller"], ["E.C.T.", "Cássia Eller"], ["Por Enquanto", "Cássia Eller"]
  ],
  "💛 Românticas": [
    ["Ainda Bem", "Marisa Monte"], ["Beija Eu", "Marisa Monte"],
    ["Amor I Love You", "Marisa Monte"], ["Vilarejo", "Marisa Monte"],
    ["Não Vá Embora", "Marisa Monte"], ["Depois", "Marisa Monte"],
    ["Meu Abrigo", "Melim"], ["Como Eu Quero", "Kid Abelha"],
    ["Detalhes", "Roberto Carlos"], ["Cama e Mesa", "Roberto Carlos"],
    ["Como É Grande o Meu Amor por Você", "Roberto Carlos"], ["Emoções", "Roberto Carlos"],
    ["Outra Vez", "Roberto Carlos"], ["Lady Laura", "Roberto Carlos"],
    ["Jesus Cristo", "Roberto Carlos"], ["Quero Que Vá Tudo pro Inferno", "Roberto Carlos"],
    ["Splish Splash", "Roberto Carlos"], ["Sozinho", "Caetano Veloso"],
    ["Se Eu Não Te Amasse Tanto Assim", "Ivete Sangalo"], ["Menina Veneno", "Ritchie"],
    ["Fico Assim Sem Você", "Claudinho e Buchecha"], ["Quero Te Encontrar", "Claudinho e Buchecha"],
    ["Nosso Sonho", "Claudinho e Buchecha"], ["Conquista", "Claudinho e Buchecha"],
    ["Só Love", "Claudinho e Buchecha"], ["Destino", "Claudinho e Buchecha"],
    ["Velha Infância", "Tribalistas"], ["Já Sei Namorar", "Tribalistas"],
    ["Aliança", "Tribalistas"], ["Carnavália", "Tribalistas"],
    ["Codinome Beija-Flor", "Cazuza"], ["Exagerado", "Cazuza"],
    ["Faz Parte do Meu Show", "Cazuza"], ["O Tempo Não Para", "Cazuza"],
    ["Ideologia", "Cazuza"], ["Brasil", "Cazuza"], ["Bete Balanço", "Cazuza"],
    ["Lanterna dos Afogados", "Paralamas do Sucesso"], ["Meu Erro", "Paralamas do Sucesso"],
    ["Óculos", "Paralamas do Sucesso"], ["Alagados", "Paralamas do Sucesso"],
    ["Uma Brasileira", "Paralamas do Sucesso"], ["Aonde Quer Que Eu Vá", "Paralamas do Sucesso"],
    ["Cuide Bem do Seu Amor", "Paralamas do Sucesso"], ["Seguindo Estrelas", "Paralamas do Sucesso"],
    ["Enrosca", "Fábio Jr."], ["Alma Gêmea", "Fábio Jr."], ["Caça e Caçador", "Fábio Jr."],
    ["Só Você", "Fábio Jr."], ["Pai", "Fábio Jr."], ["20 e Poucos Anos", "Fábio Jr."]
  ],
  "🎷 MPB": [
    ["Telegrama", "Zeca Baleiro"], ["Babylon", "Zeca Baleiro"], ["Lenha", "Zeca Baleiro"],
    ["Salão de Beleza", "Zeca Baleiro"], ["Quase Nada", "Zeca Baleiro"], ["Flor da Pele", "Zeca Baleiro"],
    ["Leãozinho", "Caetano Veloso"], ["Você É Linda", "Caetano Veloso"], ["Odara", "Caetano Veloso"],
    ["Sampa", "Caetano Veloso"], ["Alegria, Alegria", "Caetano Veloso"], ["Tropicália", "Caetano Veloso"],
    ["Terra", "Caetano Veloso"], ["Queixa", "Caetano Veloso"], ["Menino do Rio", "Caetano Veloso"],
    ["Aquele Abraço", "Gilberto Gil"], ["Palco", "Gilberto Gil"], ["Andar com Fé", "Gilberto Gil"],
    ["Drão", "Gilberto Gil"], ["Toda Menina Baiana", "Gilberto Gil"], ["Realce", "Gilberto Gil"],
    ["Refazenda", "Gilberto Gil"], ["Expresso 2222", "Gilberto Gil"],
    ["Como Nossos Pais", "Elis Regina"], ["O Bêbado e a Equilibrista", "Elis Regina"],
    ["Romaria", "Elis Regina"], ["Alô, Alô Marciano", "Elis Regina"], ["Fascinação", "Elis Regina"],
    ["Madalena", "Elis Regina"], ["Casa no Campo", "Elis Regina"],
    ["Atrás da Porta", "Chico Buarque"], ["Construção", "Chico Buarque"], ["Roda Viva", "Chico Buarque"],
    ["Apesar de Você", "Chico Buarque"], ["João e Maria", "Chico Buarque"],
    ["Olhos nos Olhos", "Chico Buarque"], ["Geni e o Zepelim", "Chico Buarque"],
    ["Quem Te Viu, Quem Te Vê", "Chico Buarque"], ["A Banda", "Chico Buarque"],
    ["Vai Passar", "Chico Buarque"], ["Travessia", "Milton Nascimento"],
    ["Maria, Maria", "Milton Nascimento"], ["Canção da América", "Milton Nascimento"],
    ["Nos Bailes da Vida", "Milton Nascimento"], ["Caçador de Mim", "Milton Nascimento"],
    ["Coração de Estudante", "Milton Nascimento"], ["Encontros e Despedidas", "Milton Nascimento"],
    ["Garota de Ipanema", "Tom Jobim"], ["Corcovado", "Tom Jobim"], ["Wave", "Tom Jobim"],
    ["Insensatez", "Tom Jobim"], ["Eu Sei Que Vou Te Amar", "Tom Jobim"], ["Samba do Avião", "Tom Jobim"],
    ["Chega de Saudade", "João Gilberto"], ["Desafinado", "João Gilberto"],
    ["O Que É, O Que É?", "Gonzaguinha"], ["Sangrando", "Gonzaguinha"],
    ["Explode Coração", "Gonzaguinha"], ["Grito de Alerta", "Gonzaguinha"],
    ["Começaria Tudo Outra Vez", "Gonzaguinha"], ["Feira de Mangaio", "Clara Nunes"],
    ["Conto de Areia", "Clara Nunes"], ["Canto das Três Raças", "Clara Nunes"],
    ["Morena de Angola", "Clara Nunes"], ["O Mar Serenou", "Clara Nunes"],
    ["Não Deixe o Samba Morrer", "Alcione"], ["Estranha Loucura", "Alcione"],
    ["A Loba", "Alcione"], ["Você Me Vira a Cabeça", "Alcione"], ["Meu Ébano", "Alcione"],
    ["Trem das Onze", "Adoniran Barbosa"], ["Saudosa Maloca", "Adoniran Barbosa"],
    ["Samba do Arnesto", "Adoniran Barbosa"], ["Iracema", "Adoniran Barbosa"],
    ["Aquarela", "Toquinho"], ["Tarde em Itapoã", "Toquinho"], ["O Caderno", "Toquinho"],
    ["Regra Três", "Toquinho"], ["Chão de Giz", "Zé Ramalho"], ["Avôhai", "Zé Ramalho"],
    ["Admirável Gado Novo", "Zé Ramalho"], ["Frevo Mulher", "Zé Ramalho"],
    ["Eternas Ondas", "Zé Ramalho"], ["Garoto de Aluguel", "Zé Ramalho"]
  ],
  "🔥 Pop e Funk": [
    ["Show das Poderosas", "Anitta"], ["Bang", "Anitta"], ["Sim ou Não", "Anitta"],
    ["Essa Mina É Louca", "Anitta"], ["Paradinha", "Anitta"], ["Vai Malandra", "Anitta"],
    ["Envolver", "Anitta"], ["Funk Rave", "Anitta"], ["Mil Veces", "Anitta"],
    ["Pesadão", "Iza"], ["Dona de Mim", "Iza"], ["Brisa", "Iza"], ["Meu Talismã", "Iza"],
    ["Fé", "Iza"], ["Ginga", "Iza"], ["Sem Filtro", "Iza"],
    ["K.O.", "Pabllo Vittar"], ["Corpo Sensual", "Pabllo Vittar"], ["Amor de Que", "Pabllo Vittar"],
    ["Parabéns", "Pabllo Vittar"], ["Rajadão", "Pabllo Vittar"], ["Triste com T", "Pabllo Vittar"],
    ["São Amores", "Pabllo Vittar"], ["Menina Solta", "Giulia Be"], ["Inesquecível", "Giulia Be"],
    ["2 Palavras", "Giulia Be"], ["Chega", "Giulia Be"],
    ["Idiota", "Jão"], ["Santo", "Jão"], ["Me Lambe", "Jão"], ["Imaturo", "Jão"],
    ["Vou Morrer Sozinho", "Jão"], ["Alinhamento Milenar", "Jão"],
    ["Braba", "Luísa Sonza"], ["Penhasco", "Luísa Sonza"], ["VIP", "Luísa Sonza"],
    ["Anaconda", "Luísa Sonza"], ["Surreal", "Luísa Sonza"], ["Campo de Morango", "Luísa Sonza"],
    ["Chico", "Luísa Sonza"], ["Sagrado Profano", "Luísa Sonza"],
    ["Só Depois do Carnaval", "Lexa"], ["Provocar", "Lexa"], ["Chama Ela", "Lexa"],
    ["Sapequinha", "Lexa"], ["Bum Bum Tam Tam", "MC Fioti"],
    ["Vai Embrazando", "MC Zaac"], ["Bumbum Granada", "MC Zaac"], ["Desce Pro Play", "MC Zaac"],
    ["Toma Toma Vapo Vapo", "Zé Felipe"], ["Revoada no Colchão", "Zé Felipe"],
    ["Malvada", "Zé Felipe"], ["Roça em Mim", "Zé Felipe"],
    ["SentaDona", "Davi Kneip"], ["Ai Preto", "L7NNON"],
    ["Desenrola, Bate, Joga de Ladinho", "Os Hawaianos"], ["Baile de Favela", "MC João"],
    ["Deu Onda", "MC G15"], ["Bumbum de Ouro", "Gloria Groove"], ["A Queda", "Gloria Groove"],
    ["Vermelho", "Gloria Groove"], ["Leilão", "Gloria Groove"], ["Bonekinha", "Gloria Groove"],
    ["Coisa Boa", "Gloria Groove"], ["Sobrevivi", "Gloria Groove"],
    ["Malandramente", "MC Nandinho e MC Nego Bam"], ["Oh Novinha", "MC Don Juan"]
  ],
  "🎸 Rock Nacional": [
    ["Proibida Pra Mim", "Charlie Brown Jr."], ["Zóio de Lula", "Charlie Brown Jr."],
    ["Te Levar", "Charlie Brown Jr."], ["Vícios e Virtudes", "Charlie Brown Jr."],
    ["Como Tudo Deve Ser", "Charlie Brown Jr."], ["Papo Reto", "Charlie Brown Jr."],
    ["Rubão", "Charlie Brown Jr."], ["Lugar ao Sol", "Charlie Brown Jr."],
    ["Só os Loucos Sabem", "Charlie Brown Jr."], ["Senhor do Tempo", "Charlie Brown Jr."],
    ["Pontes Indestrutíveis", "Charlie Brown Jr."], ["Dias de Luta, Dias de Glória", "Charlie Brown Jr."],
    ["Ela Vai Voltar", "Charlie Brown Jr."], ["Céu Azul", "Charlie Brown Jr."],
    ["Primeiros Erros", "Capital Inicial"], ["À Sua Maneira", "Capital Inicial"],
    ["Natasha", "Capital Inicial"], ["Fátima", "Capital Inicial"],
    ["Independência", "Capital Inicial"], ["Veraneio Vascaína", "Capital Inicial"],
    ["O Passageiro", "Capital Inicial"], ["Música Urbana", "Capital Inicial"],
    ["Todas as Noites", "Capital Inicial"], ["Leve Desespero", "Capital Inicial"],
    ["Depois da Meia-Noite", "Capital Inicial"], ["O Mundo", "Capital Inicial"],
    ["Pescador de Ilusões", "O Rappa"], ["Me Deixa", "O Rappa"], ["Hey Joe", "O Rappa"],
    ["Minha Alma", "O Rappa"], ["Rodo Cotidiano", "O Rappa"], ["Reza Vela", "O Rappa"],
    ["O Que Sobrou do Céu", "O Rappa"], ["Vida Rasteja", "O Rappa"],
    ["Mulher de Fases", "Raimundos"], ["Eu Quero Ver o Oco", "Raimundos"],
    ["A Mais Pedida", "Raimundos"], ["Uma Arlinda Mulher", "Raimundos"],
    ["Reggae do Manero", "Raimundos"], ["Puteiro em João Pessoa", "Raimundos"],
    ["Outro Lugar", "Detonautas"], ["Quando o Sol Se For", "Detonautas"],
    ["O Dia Que Não Terminou", "Detonautas"], ["Você Me Faz Tão Bem", "Detonautas"],
    ["Um Minuto Para o Fim do Mundo", "CPM 22"], ["Dias Atrás", "CPM 22"],
    ["Não Sei Viver Sem Ter Você", "CPM 22"], ["Tarde de Outubro", "CPM 22"],
    ["Razões e Emoções", "NX Zero"], ["Cedo ou Tarde", "NX Zero"], ["Além de Mim", "NX Zero"],
    ["Só Rezo", "NX Zero"], ["Daqui Pra Frente", "NX Zero"],
    ["Do Lado de Cá", "Chimarruts"], ["Versos Simples", "Chimarruts"], ["Iemanjá", "Chimarruts"],
    ["Será", "Legião Urbana"], ["Tempo Perdido", "Legião Urbana"], ["Pais e Filhos", "Legião Urbana"],
    ["Faroeste Caboclo", "Legião Urbana"], ["Eduardo e Mônica", "Legião Urbana"],
    ["Que País É Este", "Legião Urbana"], ["Índios", "Legião Urbana"], ["Monte Castelo", "Legião Urbana"],
    ["Ainda É Cedo", "Legião Urbana"], ["Geração Coca-Cola", "Legião Urbana"],
    ["Química", "Legião Urbana"], ["Andrea Doria", "Legião Urbana"], ["Quase Sem Querer", "Legião Urbana"],
    ["Há Tempos", "Legião Urbana"], ["Metal Contra as Nuvens", "Legião Urbana"],
    ["Vento no Litoral", "Legião Urbana"], ["Eu Sei", "Legião Urbana"], ["Angra dos Reis", "Legião Urbana"],
    ["Sonífera Ilha", "Titãs"], ["Polícia", "Titãs"], ["Comida", "Titãs"], ["Família", "Titãs"],
    ["Bichos Escrotos", "Titãs"], ["AA UU", "Titãs"], ["Epitáfio", "Titãs"], ["Marvin", "Titãs"],
    ["Pra Dizer Adeus", "Titãs"], ["Cabeça Dinossauro", "Titãs"], ["Flores", "Titãs"], ["Diversão", "Titãs"]
  ],
  "🌎 Internacionais": [
    ["Bohemian Rhapsody", "Queen"], ["Love of My Life", "Queen"],
    ["We Will Rock You", "Queen"], ["Don't Stop Me Now", "Queen"],
    ["Dancing Queen", "ABBA"], ["Mamma Mia", "ABBA"], ["Waterloo", "ABBA"],
    ["Billie Jean", "Michael Jackson"], ["Beat It", "Michael Jackson"],
    ["Thriller", "Michael Jackson"],
    ["I Will Always Love You", "Whitney Houston"],
    ["I Wanna Dance with Somebody", "Whitney Houston"],
    ["My Heart Will Go On", "Céline Dion"],
    ["I Will Survive", "Gloria Gaynor"],
    ["My Way", "Frank Sinatra"], ["Fly Me to the Moon", "Frank Sinatra"],
    ["Can't Help Falling in Love", "Elvis Presley"],
    ["Suspicious Minds", "Elvis Presley"],
    ["Hey Jude", "The Beatles"], ["Let It Be", "The Beatles"],
    ["Yesterday", "The Beatles"],
    ["Someone Like You", "Adele"], ["Rolling in the Deep", "Adele"],
    ["Hello", "Adele"],
    ["Perfect", "Ed Sheeran"], ["Shape of You", "Ed Sheeran"],
    ["Viva la Vida", "Coldplay"], ["Yellow", "Coldplay"],
    ["A Sky Full of Stars", "Coldplay"],
    ["Waka Waka", "Shakira"], ["Hips Don't Lie", "Shakira"],
    ["Despacito", "Luis Fonsi"],
    ["Livin' la Vida Loca", "Ricky Martin"],
    ["Livin' on a Prayer", "Bon Jovi"], ["It's My Life", "Bon Jovi"],
    ["Sweet Child O' Mine", "Guns N' Roses"],
    ["I Don't Want to Miss a Thing", "Aerosmith"],
    ["Your Song", "Elton John"], ["Rocket Man", "Elton John"],
    ["Imagine", "John Lennon"],
    ["No Woman, No Cry", "Bob Marley"],
    ["Girls Just Want to Have Fun", "Cyndi Lauper"],
    ["Like a Prayer", "Madonna"], ["Material Girl", "Madonna"],
    ["I Want It That Way", "Backstreet Boys"],
    ["...Baby One More Time", "Britney Spears"],
    ["Shallow", "Lady Gaga"], ["Bad Romance", "Lady Gaga"],
    ["Just the Way You Are", "Bruno Mars"], ["Uptown Funk", "Bruno Mars"],
    ["Believer", "Imagine Dragons"],
    ["Counting Stars", "OneRepublic"],
    ["Sugar", "Maroon 5"],
    ["Bailando", "Enrique Iglesias"],
    ["Corazón Partío", "Alejandro Sanz"]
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
      await sb.from("performances").delete().eq("profile_id", perfilId);
    } else {
      const lista = local.ler("profiles", []);
      const p = lista.find(x => x.id === perfilId);
      if (p) { p.total_points = 0; p.best_score = 0; local.gravar("profiles", lista); }
      local.gravar("performances", local.ler("performances", []).filter(x => x.profile_id !== perfilId));
    }
  },
  async registrarNota(perfil, musica, artista, nota) {
    if (sb) {
      const { data: perf, error: erroNota } = await sb.from("performances")
        .insert({ profile_id: perfil.id, song: musica, artist: artista, score: nota }).select().single();
      if (erroNota) throw new Error("Não consegui salvar a nota. Confira a internet.");
      const { data, error } = await sb.from("profiles").select("*").eq("id", perfil.id).single();
      if (error || !data) throw new Error("Não consegui ler os pontos do perfil.");
      const total = (data.total_points || 0) + nota;
      const melhor = Math.max(data.best_score || 0, nota);
      await sb.from("profiles").update({ total_points: total, best_score: melhor }).eq("id", perfil.id);
      return { ...data, total_points: total, best_score: melhor, performanceId: perf ? perf.id : null };
    }
    const perfs = local.ler("performances", []);
    const registro = { id: novoId(), profile_id: perfil.id, song: musica, artist: artista, score: nota, created_at: new Date().toISOString() };
    perfs.push(registro);
    local.gravar("performances", perfs);
    const lista = local.ler("profiles", []);
    const eu = lista.find(p => p.id === perfil.id);
    if (eu) { eu.total_points += nota; eu.best_score = Math.max(eu.best_score, nota); local.gravar("profiles", lista); return { ...eu, performanceId: registro.id }; }
    return { ...perfil, performanceId: registro.id };
  },
  /* Ajusta a nota já registrada depois do voto da plateia:
     nota final = média entre a automática e a da plateia. */
  async ajustarNotaFinal(perfil, performanceId, notaAntiga, notaNova) {
    const delta = notaNova - notaAntiga;
    if (!delta) return perfil;
    if (sb) {
      if (performanceId) await sb.from("performances").update({ score: notaNova }).eq("id", performanceId);
      const { data } = await sb.from("profiles").select("*").eq("id", perfil.id).single();
      if (!data) return perfil;
      const total = Math.max(0, (data.total_points || 0) + delta);
      const melhor = Math.max(data.best_score || 0, notaNova);
      await sb.from("profiles").update({ total_points: total, best_score: melhor }).eq("id", perfil.id);
      return { ...data, total_points: total, best_score: melhor };
    }
    const perfs = local.ler("performances", []);
    const reg = perfs.find(x => x.id === performanceId);
    if (reg) { reg.score = notaNova; local.gravar("performances", perfs); }
    const lista = local.ler("profiles", []);
    const euLocal = lista.find(p => p.id === perfil.id);
    if (euLocal) {
      euLocal.total_points = Math.max(0, (euLocal.total_points || 0) + delta);
      euLocal.best_score = Math.max(euLocal.best_score || 0, notaNova);
      local.gravar("profiles", lista);
      return euLocal;
    }
    return perfil;
  },
  async performances() {
    if (sb) { const { data } = await sb.from("performances").select("*").order("created_at", { ascending: false }).limit(2000); return data || []; }
    return local.ler("performances", []).slice().reverse();
  },
  async fila() {
    if (sb) {
      let consulta = sb.from("queue_items").select("*").eq("status", "aguardando").order("created_at");
      if (salasAtivas) consulta = salaAtual ? consulta.eq("room_code", salaAtual)
                                            : consulta.or("room_code.is.null,room_code.eq.");
      const { data, error } = await consulta;
      if (error) { salasAtivas = false; return db.fila(); } // coluna room_code ainda não existe
      return data || [];
    }
    return local.ler("queue", []).filter(q => q.status === "aguardando" && (q.room_code || null) === salaAtual);
  },
  async entrarNaFila(perfil, musica, artista) {
    const item = { id: novoId(), profile_id: perfil.id, song: musica, artist: artista, status: "aguardando", room_code: salaAtual, created_at: new Date().toISOString() };
    if (sb) {
      let { error } = await sb.from("queue_items").insert({ profile_id: perfil.id, song: musica, artist: artista, room_code: salaAtual });
      if (error) { // coluna room_code ainda não existe: cai na sala geral
        salasAtivas = false;
        await sb.from("queue_items").insert({ profile_id: perfil.id, song: musica, artist: artista });
      }
    } else { const l = local.ler("queue", []); l.push(item); local.gravar("queue", l); }
  },
  async tirarDaFila(item) {
    if (sb) await sb.from("queue_items").update({ status: "cantada" }).eq("id", item.id);
    else { const l = local.ler("queue", []); const i = l.find(q => q.id === item.id); if (i) i.status = "cantada"; local.gravar("queue", l); }
  },
  async comentarios() {
    if (sb) {
      let consulta = sb.from("comments").select("*").order("created_at", { ascending: false }).limit(50);
      if (salasAtivas) consulta = salaAtual ? consulta.eq("room_code", salaAtual)
                                            : consulta.or("room_code.is.null,room_code.eq.");
      const { data, error } = await consulta;
      if (error) { salasAtivas = false; return db.comentarios(); }
      return data || [];
    }
    return local.ler("comments", []).filter(c => (c.room_code || null) === salaAtual).slice().reverse();
  },
  async comentar(perfil, texto) {
    const c = { id: novoId(), profile_id: perfil.id, text: texto, room_code: salaAtual, created_at: new Date().toISOString() };
    if (sb) {
      let { error } = await sb.from("comments").insert({ profile_id: perfil.id, text: texto, room_code: salaAtual });
      if (error) {
        salasAtivas = false;
        await sb.from("comments").insert({ profile_id: perfil.id, text: texto });
      }
    } else { const l = local.ler("comments", []); l.push(c); local.gravar("comments", l); }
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
let salaAtual = localStorage.getItem("karaoke_sala") || null; // null = sala geral
let salaSemNota = false;     // modo sem pontuação da sala atual (pra tímidos)
let canalSala = null;        // canal realtime da sala (reações e votos)
let votacaoAtual = null;     // votação aberta neste aparelho (lado do cantor)
let votacoesVotadas = new Set(); // votações em que eu já dei nota
try {
  const parametros = new URLSearchParams(location.search);
  const salaUrl = (parametros.get("sala") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (salaUrl.length === 4) {
    salaAtual = salaUrl;
    localStorage.setItem("karaoke_sala", salaAtual);
    if (parametros.get("semnota") === "1")
      localStorage.setItem("karaoke_semnota_" + salaAtual, "1");
  }
} catch { /* sem parâmetros, segue com a sala salva */ }
if (salaAtual) salaSemNota = localStorage.getItem("karaoke_semnota_" + salaAtual) === "1";
let salasAtivas = true;      // false se a coluna room_code ainda não existe no banco
let rankingPeriodo = "geral"; // geral | semana | mes
let ultimaNota = null;       // {nota, musica, cantores:[perfil,...]} para compartilhar

const $ = id => document.getElementById(id);
const semAcento = texto => (texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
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


/* ---------- salas de festa com código ---------- */
function gerarCodigoSala() {
  const letras = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sem letras que confundem (I, L, O, 0, 1)
  let codigo = "";
  for (let i = 0; i < 4; i++) codigo += letras[Math.floor(Math.random() * letras.length)];
  return codigo;
}
function linkDaSala() {
  if (!salaAtual) return "https://karaoke-do-sam.vercel.app";
  return "https://karaoke-do-sam.vercel.app/?sala=" + salaAtual + (salaSemNota ? "&semnota=1" : "");
}
function qrSvg(texto) {
  if (typeof qrcode !== "function") return "";
  for (let tipo = 4; tipo <= 12; tipo++) {
    try {
      const qr = qrcode(tipo, "M");
      qr.addData(texto);
      qr.make();
      return qr.createSvgTag({ cellSize: 5, margin: 10, scalable: true });
    } catch { /* texto não coube neste tamanho, tenta maior */ }
  }
  return "";
}
function conviteSalaHtml() {
  const qr = qrSvg(linkDaSala());
  return `🎉 Sala <strong class="codigo-sala">${esc(salaAtual)}</strong>${salaSemNota ? " • 🙈 modo sem nota" : ""}` +
    (qr ? `<br><span class="qr-sala">${qr}</span>` : "") +
    `<span class="qr-legenda">📱 Aponta a câmera do celular pro QR code e entra direto na festa — sem digitar código!</span>`;
}
function atualizarSalaUI() {
  const texto = salaAtual
    ? `🎉 Você está na sala <strong class="codigo-sala">${esc(salaAtual)}</strong>${salaSemNota ? " • 🙈 sem nota" : ""}`
    : "🌎 Você está na sala geral (todo mundo junto)";
  $("sala-atual-texto").innerHTML = texto;
  $("btn-sair-sala").hidden = !salaAtual;
  const convite = $("convite-sala");
  if (salaAtual) { convite.hidden = false; convite.innerHTML = conviteSalaHtml(); }
  else convite.hidden = true;
  const palcoConvite = $("palco-convite");
  if (palcoConvite) {
    palcoConvite.hidden = !salaAtual;
    if (salaAtual) palcoConvite.innerHTML = conviteSalaHtml();
  }
}
function entrarNaSala(codigo, semNota) {
  salaAtual = codigo || null;
  if (salaAtual) {
    localStorage.setItem("karaoke_sala", salaAtual);
    if (typeof semNota === "boolean") {
      salaSemNota = semNota;
      if (semNota) localStorage.setItem("karaoke_semnota_" + salaAtual, "1");
      else localStorage.removeItem("karaoke_semnota_" + salaAtual);
    } else {
      salaSemNota = localStorage.getItem("karaoke_semnota_" + salaAtual) === "1";
    }
  } else {
    salaSemNota = false;
    localStorage.removeItem("karaoke_sala");
  }
  atualizarSalaUI();
  conectarCanalSala();
  if (eu) { atualizarFila(); atualizarMural(); atualizarRanking(); }
  if (salaAtual && !salasAtivas) {
    alert("A sala foi criada neste aparelho, mas as salas ainda não estão ativadas no banco de dados. Avise o dono do Karaokê. Por enquanto, fila e mural continuam na sala geral.");
  }
}
function ligarSalas() {
  $("btn-criar-sala").onclick = () => {
    const codigo = gerarCodigoSala();
    const semNota = $("sala-sem-nota").checked;
    entrarNaSala(codigo, semNota);
    dinoFala(`Sala criada! 🎉 Código ${codigo}. Mostra o QR code pra turma entrar!`);
    alert(`Sua sala da festa foi criada! 🎉\n\nCódigo da sala: ${codigo}${semNota ? "\nModo sem nota: ninguém recebe pontuação nesta festa. 🙈" : ""}\n\nA turma pode apontar a câmera do celular pro QR code que aparece na tela, ou abrir karaoke-do-sam.vercel.app e digitar o código.`);
  };
  $("form-entrar-sala").onsubmit = evento => {
    evento.preventDefault();
    const codigo = $("codigo-sala").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (codigo.length !== 4) { alert("O código da sala tem 4 letras/números. Confira e tente de novo."); return; }
    $("codigo-sala").value = "";
    entrarNaSala(codigo);
    dinoFala(`Você entrou na sala ${codigo}! 🎉 Bora cantar!`);
  };
  $("btn-sair-sala").onclick = () => {
    entrarNaSala(null);
    dinoFala("Você voltou pra sala geral. 🌎");
  };
  atualizarSalaUI();
  conectarCanalSala();
}

/* ---------- canal da sala: reações e voto da plateia (realtime) ---------- */
function conectarCanalSala() {
  if (!sb) return;
  if (canalSala) { try { sb.removeChannel(canalSala); } catch { /* canal antigo já fechado */ } canalSala = null; }
  const nome = "karaoke-sala-" + (salaAtual || "geral");
  canalSala = sb.channel(nome, { config: { broadcast: { self: true } } });
  canalSala
    .on("broadcast", { event: "reacao" }, ({ payload }) => {
      if (payload && payload.emoji) soltarEmoji(payload.emoji);
    })
    .on("broadcast", { event: "votacao" }, ({ payload }) => receberVotacao(payload))
    .on("broadcast", { event: "voto" }, ({ payload }) => receberVoto(payload))
    .on("broadcast", { event: "pedir-config" }, () => {
      // Quem sabe se a sala é sem nota responde pra quem acabou de entrar
      if (salaAtual) enviarBroadcast("sala-config", { codigo: salaAtual, semNota: salaSemNota });
    })
    .on("broadcast", { event: "sala-config" }, ({ payload }) => {
      if (!payload || payload.codigo !== salaAtual) return;
      const semNota = !!payload.semNota;
      if (semNota !== salaSemNota) {
        salaSemNota = semNota;
        if (semNota) localStorage.setItem("karaoke_semnota_" + salaAtual, "1");
        else localStorage.removeItem("karaoke_semnota_" + salaAtual);
        atualizarSalaUI();
        if (eu) atualizarRanking();
      }
    })
    .subscribe(status => {
      if (status === "SUBSCRIBED" && salaAtual) enviarBroadcast("pedir-config", {});
    });
}
function enviarBroadcast(evento, payload) {
  if (!canalSala) return;
  try { canalSala.send({ type: "broadcast", event: evento, payload }); } catch { /* sem conexão, festa continua */ }
}
function soltarEmoji(emoji) {
  const area = $("chuva-emojis");
  if (!area) return;
  for (let i = 0; i < 3; i++) {
    const el = document.createElement("div");
    el.className = "emoji-voador";
    el.textContent = emoji;
    el.style.left = (4 + Math.random() * 90) + "vw";
    el.style.fontSize = (44 + Math.random() * 44) + "px";
    el.style.animationDelay = (i * 0.18) + "s";
    area.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
}
function ligarReacoes() {
  document.querySelectorAll("[data-reacao]").forEach(botao => {
    botao.onclick = () => {
      const emoji = botao.dataset.reacao;
      if (canalSala) enviarBroadcast("reacao", { emoji, nome: eu ? eu.name : "" });
      else soltarEmoji(emoji); // modo local: pelo menos neste aparelho
    };
  });
}

/* ---------- voto da plateia ---------- */
function iniciarVotacaoPlateia(cantores, notaAutomatica, performanceIds) {
  votacaoAtual = {
    id: novoId(), cantores, notaAutomatica, performanceIds,
    votos: new Map(), encerrada: false
  };
  const caixa = $("nota-plateia");
  caixa.hidden = false;
  caixa.textContent = "🗳️ Plateia, é com vocês! Deem a nota de vocês no celular — a nota final é a média da automática com a da plateia.";
  enviarBroadcast("votacao", {
    id: votacaoAtual.id,
    musica: tocando.musica,
    cantorIds: cantores.map(c => c.id),
    cantorNomes: cantores.map(c => c.name).join(" + ")
  });
  setTimeout(() => finalizarVotacaoPlateia(), 45000);
}
function receberVotacao(payload) {
  if (!payload || !eu || salaSemNota) return;
  if ((payload.cantorIds || []).includes(eu.id)) return; // cantor não vota em si mesmo
  if (votacoesVotadas.has(payload.id)) return;
  $("votacao-texto").textContent = `🗳️ ${payload.cantorNomes} cantou "${payload.musica}". Qual a sua nota?`;
  const caixa = $("votacao-plateia");
  caixa.hidden = false;
  caixa.querySelectorAll("[data-estrela]").forEach(botao => {
    botao.onclick = () => {
      votacoesVotadas.add(payload.id);
      enviarBroadcast("voto", {
        votacaoId: payload.id,
        nota: Number(botao.dataset.estrela) * 20,
        votanteId: eu.id, votanteNome: eu.name
      });
      caixa.hidden = true;
      dinoFala("Voto registrado! 🗳️ Obrigado por votar!");
    };
  });
  $("votacao-fechar").onclick = () => { caixa.hidden = true; };
  setTimeout(() => { caixa.hidden = true; }, 45000);
}
function receberVoto(payload) {
  if (!votacaoAtual || votacaoAtual.encerrada || !payload) return;
  if (payload.votacaoId !== votacaoAtual.id) return;
  if (votacaoAtual.cantores.some(c => c.id === payload.votanteId)) return;
  if (votacaoAtual.votos.has(payload.votanteId)) return;
  votacaoAtual.votos.set(payload.votanteId, payload.nota);
  const notas = [...votacaoAtual.votos.values()];
  const media = Math.round(notas.reduce((a, b) => a + b, 0) / notas.length);
  $("nota-plateia").textContent =
    `🗳️ Plateia votando: ${notas.length} ${notas.length === 1 ? "voto" : "votos"}, média ${media} até agora...`;
}
async function finalizarVotacaoPlateia() {
  if (!votacaoAtual || votacaoAtual.encerrada) return;
  votacaoAtual.encerrada = true;
  const votacao = votacaoAtual;
  if (!votacao.votos.size) {
    $("nota-plateia").textContent = "🗳️ A plateia não votou desta vez — vale a nota automática.";
    return;
  }
  const notas = [...votacao.votos.values()];
  const mediaPlateia = Math.round(notas.reduce((a, b) => a + b, 0) / notas.length);
  const notaFinal = Math.round((votacao.notaAutomatica + mediaPlateia) / 2);
  try {
    for (const c of votacao.cantores) {
      const atualizado = await db.ajustarNotaFinal(c, votacao.performanceIds[c.id], votacao.notaAutomatica, notaFinal);
      if (eu && c.id === eu.id) { eu = atualizado; entrarSemTrocarTela(); }
    }
  } catch { /* se o ajuste falhar, a nota automática continua valendo */ }
  if (ultimaNota) ultimaNota.nota = notaFinal;
  $("nota-numero").textContent = notaFinal;
  $("nota-estrelas").textContent = "⭐".repeat(Math.max(1, Math.round(notaFinal / 20)));
  $("nota-plateia").textContent =
    `🗳️ Nota da plateia: ${mediaPlateia} (${notas.length} ${notas.length === 1 ? "voto" : "votos"}) • ` +
    `Nota automática: ${votacao.notaAutomatica} • Nota final: ${notaFinal}! 🎉`;
  soltarConfetes();
  perfisCache = await db.perfis();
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
  div.dataset.busca = semAcento(musica + " " + artista);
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
function atualizarPalcoCantor() {
  if (!tocando) return;
  const nomes = tocando.dueto ? `${esc(tocando.perfil.name)} + ${esc(tocando.dueto.name)} (dueto 👥)` : esc(tocando.perfil.name);
  $("palco-cantor").innerHTML = `🎤 ${nomes} ${tocando.artista ? "• " + esc(tocando.artista) : ""}`;
  $("btn-dueto").textContent = tocando.dueto ? "👥 Trocar dueto" : "👥 Chamar dueto";
}
async function cantarMusica(musica, artista, perfil) {
  tocando = { musica, artista, perfil, dueto: null };
  pausado = false;
  maiorPosicao = 0; duracaoVideo = 0; notaRegistrada = false;
  dinoFala(`Solta a voz, ${perfil.name}! 🎤 Canta até o fim pra nota ser alta!`);
  $("palco-titulo").textContent = musica;
  $("dueto-escolha").hidden = true;
  atualizarPalcoCantor();
  atualizarSalaUI();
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
  const cantores = tocando.dueto ? [cantor, tocando.dueto] : [cantor];
  pararPlayer();
  $("nota-cantor").innerHTML = cantores.map(c => `${fotoHtml(c, true)} ${esc(c.name)}`).join(" + ") +
    ` ${cantores.length > 1 ? "cantaram em dueto" : "cantou"} "${esc(tocando.musica)}"`;
  $("nota-plateia").hidden = true;
  if (salaSemNota) {
    // Festa sem pontuação: só aplauso, sem nota, sem ranking, sem voto
    $("nota-numero").textContent = "👏";
    $("nota-estrelas").textContent = "🎤💚🦖";
    $("nota-elogio").textContent = "Que show! A plateia adorou! 👏";
    $("nota-detalhe").textContent = "Nesta festa ninguém recebe nota — o importante é cantar e se divertir. 🙈🎉";
    dinoFala("Arrasou! Sem nota, só alegria! 🦖👏");
    ultimaNota = null;
    $("nota-compartilhar").hidden = true;
    mostrarTela("tela-nota");
    soltarConfetes();
    return;
  }
  if (fracao < 0.3) {
    // Parou cedo demais: sem pontos, sem confete
    $("nota-numero").textContent = "0";
    $("nota-estrelas").textContent = "🎤";
    $("nota-elogio").textContent = "Você parou cedo demais! 😅";
    $("nota-detalhe").textContent = `Você cantou só ${porcentagem}% da música. Cante pelo menos 30% pra valer pontos, e até o fim pra nota ser alta!`;
    dinoFala("Opa, parou no comecinho! Canta mais um pouco da próxima! 🦖");
    ultimaNota = null;
    $("nota-compartilhar").hidden = true;
    mostrarTela("tela-nota");
    return;
  }
  // Nota cheia só cantando até perto do fim: a base é sorteada,
  // mas multiplicada pelo quanto da música foi cantado.
  const base = 70 + Math.floor(Math.random() * 31); // 70 a 100
  const nota = Math.max(10, Math.round(base * (0.35 + 0.65 * fracao)));
  const performanceIds = {};
  try {
    for (const c of cantores) {
      const atualizado = await db.registrarNota(c, tocando.musica, tocando.artista, nota);
      performanceIds[c.id] = atualizado.performanceId || null;
      if (eu && c.id === eu.id) { eu = atualizado; entrarSemTrocarTela(); }
    }
  } catch (erro) {
    alert(erro.message || "Não consegui salvar a nota.");
  }
  ultimaNota = { nota, musica: tocando.musica, artista: tocando.artista, cantores };
  $("nota-compartilhar").hidden = false;
  perfisCache = await db.perfis();
  $("nota-estrelas").textContent = "⭐".repeat(Math.max(1, Math.round(nota / 20)));
  $("nota-elogio").textContent = (ELOGIOS.find(([min]) => nota >= min) || ELOGIOS.at(-1))[1];
  $("nota-detalhe").textContent = cantores.length > 1
    ? `Vocês cantaram ${porcentagem}% da música em dueto e cada um ganhou +${nota} pontos! 🎉`
    : `Você cantou ${porcentagem}% da música e ganhou +${nota} pontos! 🎉`;
  dinoFala(nota >= 85 ? "Uau! Que show! 👏🦖" : "Muito bem! Bora pra próxima? 🦖");
  mostrarTela("tela-nota");
  animarNota(nota);
  soltarConfetes();
  iniciarVotacaoPlateia(cantores, nota, performanceIds);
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


/* ---------- compartilhar a nota ---------- */
function textoDaNota() {
  if (!ultimaNota) return "";
  const nomes = ultimaNota.cantores.map(c => c.name).join(" + ");
  const dueto = ultimaNota.cantores.length > 1 ? " em dueto 👥" : "";
  return `🎤 ${nomes} tirou ${ultimaNota.nota} no Karaokê do Sam cantando "${ultimaNota.musica}"${ultimaNota.artista ? " de " + ultimaNota.artista : ""}${dueto}! 🏆\nVem cantar também: https://karaoke-do-sam.vercel.app`;
}
function ligarCompartilhar() {
  $("btn-compartilhar-whats").onclick = () => {
    if (!ultimaNota) return;
    window.open("https://wa.me/?text=" + encodeURIComponent(textoDaNota()), "_blank");
  };
  $("btn-copiar-nota").onclick = async () => {
    if (!ultimaNota) return;
    try {
      await navigator.clipboard.writeText(textoDaNota());
      alert("Texto copiado! Cola onde você quiser. 📋");
    } catch {
      prompt("Copie o texto da sua nota:", textoDaNota());
    }
  };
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
  if (salaSemNota) {
    $("podio").innerHTML = '<p class="vazio">🙈 Esta festa é sem nota: nada de ranking, só cantoria e alegria!</p>';
    $("lista-ranking").innerHTML = "";
    return;
  }
  perfisCache = await db.perfis();
  let ordem, rotuloPontos = "pontos";
  if (rankingPeriodo === "geral") {
    ordem = [...perfisCache].sort((a, b) => (b.total_points || 0) - (a.total_points || 0))
      .map(p => ({ perfil: p, pontos: p.total_points || 0, melhor: p.best_score || 0, vezes: null }));
  } else {
    const dias = rankingPeriodo === "semana" ? 7 : 30;
    rotuloPontos = rankingPeriodo === "semana" ? "pontos na semana" : "pontos no mês";
    const desde = Date.now() - dias * 24 * 60 * 60 * 1000;
    const perfs = (await db.performances()).filter(x => new Date(x.created_at).getTime() >= desde);
    const soma = new Map();
    perfs.forEach(x => {
      const atual = soma.get(x.profile_id) || { pontos: 0, melhor: 0, vezes: 0 };
      atual.pontos += x.score || 0;
      atual.melhor = Math.max(atual.melhor, x.score || 0);
      atual.vezes++;
      soma.set(x.profile_id, atual);
    });
    ordem = [...soma.entries()]
      .map(([id, s]) => ({ perfil: perfilPorId(id), ...s }))
      .filter(x => x.perfil)
      .sort((a, b) => b.pontos - a.pontos);
  }
  const medalhas = ["🥇", "🥈", "🥉"];
  const vazioPeriodo = rankingPeriodo === "semana"
    ? "Ninguém cantou nos últimos 7 dias. Seja o primeiro da semana!"
    : "Ninguém cantou nos últimos 30 dias. Seja o primeiro do mês!";
  $("podio").innerHTML = ordem.slice(0, 3).map((x, i) =>
    `<div class="podio-lugar ${i === 0 ? "primeiro" : ""}"><div class="medalha">${medalhas[i]}</div>
     ${fotoHtml(x.perfil)}<div><strong>${esc(x.perfil.name)}</strong></div>
     <span class="pontos">⭐ ${x.pontos} ${rotuloPontos}</span></div>`).join("") ||
    `<p class="vazio">${rankingPeriodo === "geral" ? "Ninguém cantou ainda. Seja o primeiro!" : vazioPeriodo}</p>`;
  $("lista-ranking").innerHTML = ordem.map((x, i) =>
    `<div class="item-lista">${fotoHtml(x.perfil, true)}<div class="cresce"><strong>${i + 1}º ${esc(x.perfil.name)}</strong>
     <div class="suave">melhor nota: ${x.melhor}${x.vezes ? ` • cantou ${x.vezes} ${x.vezes === 1 ? "vez" : "vezes"}` : ""}</div></div><strong>⭐ ${x.pontos}</strong>` +
     (donoAtivo ? `<button class="btn-admin neutro" data-admin="zerar-pontos" data-id="${x.perfil.id}" data-nome="${esc(x.perfil.name)}">Zerar pontos</button>
     <button class="btn-admin" data-admin="apagar-perfil" data-id="${x.perfil.id}" data-nome="${esc(x.perfil.name)}">🗑️ Apagar</button>` : "") +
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
  // Digitar filtra o catálogo na hora; o botão canta qualquer música da busca livre
  $("busca-texto").addEventListener("input", evento => {
    const termo = semAcento(evento.target.value.trim());
    let achadas = 0;
    document.querySelectorAll("#categorias .categoria").forEach(sec => {
      let visiveis = 0;
      sec.querySelectorAll(".musica").forEach(card => {
        const mostra = !termo || (card.dataset.busca || "").includes(termo);
        card.hidden = !mostra;
        if (mostra) visiveis++;
      });
      sec.hidden = visiveis === 0;
      achadas += visiveis;
    });
    $("busca-resultado").textContent = termo
      ? (achadas ? `${achadas} ${achadas === 1 ? "música encontrada" : "músicas encontradas"} no catálogo. Não achou a sua? Toque em "Buscar e cantar" que eu procuro qualquer música!`
                 : "Nenhuma música do catálogo com esse nome. Toque em \"Buscar e cantar\" que eu procuro qualquer música pra você!")
      : "";
  });
  document.querySelectorAll("[data-periodo]").forEach(botao => {
    botao.onclick = () => {
      rankingPeriodo = botao.dataset.periodo;
      document.querySelectorAll("[data-periodo]").forEach(b => b.classList.toggle("ativa", b === botao));
      atualizarRanking();
    };
  });
  $("btn-dueto").onclick = async () => {
    const area = $("dueto-escolha");
    if (!area.hidden) { area.hidden = true; return; }
    perfisCache = await db.perfis();
    const outros = perfisCache.filter(p => !tocando || p.id !== tocando.perfil.id);
    area.innerHTML = "<h3>👥 Quem vai cantar junto?</h3>" + (outros.length ? "" :
      '<p class="vazio">Nenhum outro perfil ainda. A outra pessoa cria o perfil dela e vocês cantam em dueto!</p>');
    outros.forEach(p => {
      const b = document.createElement("button");
      b.className = "perfil-card pequeno";
      b.innerHTML = `${fotoHtml(p, true)}<br>${esc(p.name)}`;
      b.onclick = () => {
        tocando.dueto = p;
        area.hidden = true;
        atualizarPalcoCantor();
        dinoFala(`Dueto formado: ${tocando.perfil.name} + ${p.name}! 👥🎤 A nota vai pros dois!`);
      };
      area.appendChild(b);
    });
    if (tocando && tocando.dueto) {
      const sozinho = document.createElement("button");
      sozinho.className = "btn";
      sozinho.textContent = "🎤 Cantar sozinho mesmo";
      sozinho.onclick = () => { tocando.dueto = null; area.hidden = true; atualizarPalcoCantor(); };
      area.appendChild(sozinho);
    }
    area.hidden = false;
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
  $("btn-nota-proxima").onclick = async () => { await finalizarVotacaoPlateia(); proximaDaFila(); };
  $("btn-nota-voltar").onclick = async () => { await finalizarVotacaoPlateia(); mostrarTela("tela-principal"); atualizarTudo(); };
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
  ligarSalas();
  ligarReacoes();
  ligarCompartilhar();
  atualizarBarraDono();
  await carregarPerfis();
  mostrarTela("tela-perfis");
})();
