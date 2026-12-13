/* ============ DADOS: edite aqui ============ */
const AD="A definir";
const IMG={
 "tpl": "img/tpl.jpg",
 "visita": "img/visita.jpg",
 "assembleias": "img/assembleias.jpg",
 "territorios": "img/territorios.jpg",
 "congresso": "img/congresso.jpg",
 "contas": "img/contas.jpg",
 "hospitalidade": "img/hospitalidade.jpg",
 "grupos": "img/grupos.jpg",
 "video": "img/video.jpg",
 "programa": "img/programa.jpg",
 "limpeza": "img/limpeza.jpg",
 "mwb": "img/mwb.jpg",
 "sabado": "img/sabado.jpg",
 "anuncios": "img/anuncios.jpg",
 "hero": "img/hero.jpg",
 "qr": "img/qr.png"
};
const L=(...p)=>p.map(([a,b])=>[a,b||AD]);
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const dt=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d)};
const dlong=iso=>{const d=dt(iso);return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`};
const dcurta=iso=>{const d=dt(iso);return `${DIAS[d.getDay()]} ${String(d.getDate()).padStart(2,'0')} ${MESES[d.getMonth()]}`};
const hojeISO=()=>{const h=new Date();return `${h.getFullYear()}-${String(h.getMonth()+1).padStart(2,'0')}-${String(h.getDate()).padStart(2,'0')}`};

/* ---- Reunião de sábado ---- */
const SABADO=[
 {d:'2026-12-05',pres:'Guilherme Domingos',n:1,tema:'Você conhece bem a Deus?',orador:'Ricardo Rodrigues Jr',cong:'LS - Tatuí',oracao:'Ricardo Rodrigues Jr'},
 {d:'2026-12-12',pres:'Dergan Bertassi',n:108,tema:'Você pode encarar o futuro com confiança!',orador:'Marcelo Freitas',cong:'LS - Santo Amaro',oracao:'Marcelo Freitas'},
 {d:'2026-12-19',pres:'Thiago Araujo',n:51,tema:'Será que a verdade da Bíblia está mudando a sua vida?',orador:'Antony Durães',cong:'LS - Palmares',oracao:'Antony Durães'},
 {d:'2026-12-26',pres:'Robert Bessa',n:179,tema:'Rejeite as fantasias do mundo, empenhe-se pelas realidades do reino',orador:'Mauro Bessa',cong:'Grupo de Sinais - Capela do Alto',oracao:'Mauro Bessa'}];

/* ---- Reunião de meio de semana (MWB). ['#','Título'] = faixa de seção ---- */
const MWB=[
{d:'2026-12-07',leit:'EZEQUIEL 3-4',rows:[
 ['19:45','Cântico 71 · "Marchamos com Jeová"','Oração: João Pan D\' Arco'],['19:50','Comentários iniciais (1 min)','Presidente: João Pan D\' Arco'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Por que não temos medo de pregar? (10 min)','Gabriel Martins'],['20:01','2. Joias espirituais (10 min)','Robert Bessa'],['20:11','3. Leitura da Bíblia (4 min)','Vitor Miguel'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Rosângela dos S. / Liriel V.'],['20:20','5. Iniciando conversas (4 min)','Larissa L. / Vitória de O.'],['20:25','6. Fazendo discípulos (5 min)','Rafael F. / Juan S.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 161 · "Fazer tua vontade é o meu prazer"',''],['20:35','7. Necessidades locais (15 min)','Leandro Paixão'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Erick Freitas'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 7 · "Jeová, nossa força e poder"','Oração: Miguel Campos']]},
{d:'2026-12-14',leit:'EZEQUIEL 5-6',rows:[
 ['19:45','Cântico 49 · "Como alegrar a Jeová"','Oração: Vinicius Paixão'],['19:50','Comentários iniciais (1 min)','Presidente: Vinicius Paixão'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Pessoas que adoram ídolos deixam Jeová muito triste (10 min)','Kaio Vicente'],['20:01','2. Joias espirituais (10 min)','Dergan Bertassi'],['20:11','3. Leitura da Bíblia (4 min)','Thiago Araujo'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Vladimir O. / Felipe C.'],['20:20','5. Cultivando o interesse (4 min)','Jamile O. / Eliana T.'],['20:25','6. O que você diria? (5 min)','Luis Eduardo'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 153 · "Jeová, me dá coragem"',''],['20:35','7. Por que não participamos de cerimônias nacionalistas? (15 min)','Leandro Paixão'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Miguel Campos'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 133 · "Quero ser um jovem leal"','Oração: Rafael Felix']]},
{d:'2026-12-21',leit:'EZEQUIEL 7-8',rows:[
 ['19:45','Cântico 128 · "Persevere até o fim"','Oração: Antony Durães'],['19:50','Comentários iniciais (1 min)','Presidente: Antony Durães'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. O dia de Jeová virá na hora certa (10 min)','Dergan Bertassi'],['20:01','2. Joias espirituais (10 min)','Juan Salmeronn'],['20:11','3. Leitura da Bíblia (4 min)','Gabriel Bispo'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Cícera M. / Elisangêla A.'],['20:20','5. Cultivando o interesse (4 min)','Gicicleide dos S. / Sueli M.'],['20:25','6. Fazendo discípulos (5 min)','Michelle S. / Izabelly D.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 139 · "Imagine a si mesmo no Paraíso"',''],['20:35','7. Pensa nas consequências (15 min)','Guilherme Domingos'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Vinicius Paixão'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 154 · "Eterno amor"','Oração: Gabriel Martins']]},
{d:'2026-12-28',leit:'EZEQUIEL 9-10',rows:[
 ['19:45','Cântico 119 · "Temos que ter fé"','Oração: Guilherme Domingos'],['19:50','Comentários iniciais (1 min)','Presidente: Guilherme Domingos'],
 ['#','Tesouros da Palavra de Deus'],
 ['19:51','1. Ajude outros a sobreviver ao Armagedom (10 min)','Miguel Campos'],['20:01','2. Joias espirituais (10 min)','Thiago Araujo'],['20:11','3. Leitura da Bíblia (4 min)','Kaio Vicente'],
 ['#','Faça seu melhor no ministério'],
 ['20:16','4. Iniciando conversas (3 min)','Fabíola S. / Isabel C.'],['20:20','5. Cultivando o interesse (4 min)','Karynee F. / Luciana L.'],['20:25','6. Explicando suas crenças (5 min)','Ana Campos / Karolayne D.'],
 ['#','Nossa vida cristã'],
 ['20:31','Cântico 60 · "A mensagem de vida"',''],['20:35','7. Salve a si mesmo e a quem escuta você (15 min)','João Pan D\' Arco'],['20:50','8. Estudo bíblico de congregação (30 min)','Dirigente: Erick Freitas'],['21:20','Comentários finais (3 min)',''],['21:30','Cântico 135 · "Seja sábio, meu filho"','Oração: Vitor Miguel']]}];

/* ---- Limpeza, grupos, hospitalidade ---- */
const LIMPEZA=[['2026-12-05','2026-12-07',1,'Vinícius / Kaio'],['2026-12-12','2026-12-14',2,'Antony / Gabriel'],['2026-12-19','2026-12-21',3,'Guilherme D. / Miguel'],['2026-12-26','2026-12-28',4,'Robert / Luis Eduardo']];
const GRUPOS=[
 {n:1,sg:'Vinícius Paixão',as:'Kaio Vicente',m:['Ana Gabriele Paixão','Leandro Paixão','Michele Paixão','Felipe Carvalho','Rosangela dos Santos','Hellen Nunes','Izabelly Diniz','Liriel Vasconselos','Ronaldo Leal','Luciana Leal','Michelle de Souza','Vitoria de Oliviera']},
 {n:2,sg:'Antony Durães',as:'Gabriel Martins',m:['João Pan D\'Arco','Jessika Pan D\'Arco','Cícera Mioti','Jamile Santos','Vladimir Santos','Julia Oliveira','Maria Vieira','Regiane Gonçalves','Camila Ferreira','Juan Salmeronn','Eliana Teixeira','Kelly Cristina','Elisangela Alves']},
 {n:3,sg:'Guilherme Domingos',as:'Miguel Campos',m:['Ana Campos','Karolaine Domingos','Erick Freitas','Tamires Freitas','Ana Carolina Pires','Larissa Lemos','Rafael Felix','Karynee Felix','Emily Noguchi','Esdras Pereira','Vitor Miguel','Izabel Magalhães','Samara Nascimento']},
 {n:4,sg:'Robert Bessa',as:'Luis Eduardo',m:['Thais Bessa','Noah Bessa','Lucas Sena','Sueli Matias','Bianca Michele','Gicicleide dos Santos','Guilherme Menezes','Fabíola Santos','Ieda Ramalho','Thiago Araujo','Isabel Cristina']}];
const ASS=[['2026-11-22','22/11/2026','Não'],['2027-02-14','14/02/2027','Sim']];
const HOSP=[['2026-12-05',4],['2026-12-12',1],['2026-12-19',2],['2026-12-26',3]];

/* ---- Vídeo / Indicadores ---- */
const VID_SAB=[['2026-12-05','Luis Eduardo','Antony Durães','Juan Salmeronn'],['2026-12-12','Guilherme Domingos','Leandro Paixão','Miguel Campos'],['2026-12-19','Felipe Carvalho','Guilherme Domingos','Robert Bessa'],['2026-12-26','Lucas Sena','Gabriel Martins','Luis Eduardo']];
const VID_SEG=[['2026-12-07','Vinícius Paixão','Rafael Felix','Vladimir Oliveira'],['2026-12-14','Antony Durães','Vinícius Paixão','Thiago Araújo'],['2026-12-21','Miguel Campos','João Pan D\' Arco','Kaio Vicente'],['2026-12-28','Vladimir Oliveira','Douglas Santos','Gabriel Martins']];

/* ---- Programa de pregação (agenda). [hora, local, dirigente] ---- */
const T='Terminal Grajaú',P='Praça T. Varginha',E='Estação Grajaú',EV='Estação Vila Natal',SR='Salão do Reino',Z='Zoom',CE='Censo Castro Alves';
const AGENDA_ANO=2026,AGENDA_MES=12;
const AGENDA={
 1:[['15:00',T,'Guilherme D.']],
 2:[['9:30',T,'Juan'],['19:00',E,'Miguel']],3:[['16:00',P,'Leandro'],['20:00',Z,'Antony']],4:[['9:30',SR,'Rafael']],5:[['8:50',CE,'Vinicius']],
 6:[['8:50',CE,'Antony']],8:[['15:00',T,'Guilherme D.']],9:[['9:30',T,'Vinicius'],['19:00',EV,'Felipe Carvalho']],10:[['16:00',P,'Leandro'],['20:00',Z,'Miguel']],11:[['9:30',SR,'Juan']],12:[['9:30',P,'Gabriel']],
 13:[['','Saída de grupo','']],15:[['15:00',T,'Guilherme D.']],16:[['9:30',T,'Juan'],['19:00',E,'Eduardo']],17:[['16:00',P,'Leandro'],['20:00',Z,'Gabriel']],18:[['9:30',SR,'Rafael']],19:[['9:00','Praça Grajaú','Antony']],
 20:[['9:30','Praça Parelheiros','Kaio']],22:[['15:00',T,'Guilherme D.']],23:[['9:30',T,'Vinicius'],['19:00',EV,'Miguel']],24:[['16:00',P,'Guilherme D.'],['20:00',Z,'Vitor']],25:[['9:30',SR,'Juan']],26:[['9:00',P,'Antony']],
 27:[['9:30','Praça Grajaú','Thiago']],29:[['15:00',T,'Guilherme D.']],30:[['9:30',T,'Vinicius'],['19:00',E,'Vladmir']],31:[['16:00',P,'Guilherme D.'],['20:00',Z,'Antony']]};

/* ---- Territórios ---- */
const TERR_ND=['Água Santa - RS','Barra do Rio Azul - RS','Barreiras do Piauí - PI','Benjamin Constant do Sul - RS','Bom Sucesso - PB','Canavieira - PI','Capitão Gervásio Oliveira - PI','Frei Martinho - PB','Ibiaçá - RS','João Dias - RN','Lizarda - TO','Mariano Moro - RS','Milton Brandão - PI','Pinhal de São Bento - PR','Porto Alegre do Piauí - PI','Riacho Frio - PI','Ribeira do Piauí - PI','Santa Cruz - PB','Santa Rosa do Purus - AC','São Félix das Balsas - MA','São Francisco de Assis do Piauí - PI','São João da Urtiga - RS','Socorro do Piauí - PI','Tamboril do Piauí - PI','Vila Lângaro - RS'];

/* ---- Páginas (os blocos "A definir" são os que ainda não têm dados) ---- */
const PAGES={
anuncios:{t:"Anúncios",c:"azul",img:"anuncios",abas:1,blocos:[
 {tipo:"paras",tab:"Dezembro 2026",h:"Anúncios e lembretes · Dezembro de 2026",video:"1Mxi0WmXTJTtH-yr_tqgowF8b1w7uIwh7",v:["**PARA AS CONGREGAÇÕES**",
 "1. **Orientações para considerar _A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia_:** O documento _Anúncios e Lembretes_ de novembro de 2026 incluiu orientações para os dirigentes e sugestões para os publicadores sobre o estudo de _A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia_ no Estudo Bíblico de Congregação. Para facilitar a consulta no futuro, essas informações agora estão disponíveis no documento _Como Considerar o Livro “A Palavra de Deus É a Verdade — Um Guia Para Seu Estudo da Bíblia” no Estudo Bíblico de Congregação_ (S-478). Ele pode ser encontrado no jw.org em BIBLIOTECA > Orientações, junto com as _Instruções Para a Reunião Nossa Vida e Ministério Cristão_ (S-38). Ele também está disponível no _JW Library_. Na guia “Reuniões”, ele aparece em “Outras publicações usadas nas reuniões”.",
 "2. **Renovação de Betel:** Temos o prazer de informar que há uma oportunidade para irmãos qualificados participarem do projeto de renovação de Betel, em Cesário Lange, durante o próximo ano. A principal necessidade é de irmãos batizados com experiência profissional ou semiprofissional em construção civil, especialmente nas áreas de demolição, hidráulica, elétrica, pisos e revestimentos, granito, drywall, pintura e telhado. A preferência é por irmãos que possam servir por uma ou duas semanas. Devido à grande necessidade de irmãos, nem todas as esposas poderão ser convidadas. Ao preencher a _Petição para o Serviço de Voluntário_ (A-19), você poderá indicar datas específicas, um ou mais períodos de uma ou duas semanas, ou uma disponibilidade mais longa. Por exemplo, você pode escrever assim: “Disponível por duas semanas em qualquer período entre [data] e [data]”. Os voluntários convidados receberão hospedagem e alimentação em Betel. Os convites serão feitos de acordo com as necessidades do projeto, depois de avaliarmos as informações fornecidas na A-19.",
 "3. Agradecemos sinceramente sua disposição de apoiar esse importante projeto da organização. Que Jeová abençoe seu espírito voluntário, conforme refletido nas palavras de Êxodo 35:21: “Todo aquele cujo coração o impelia e todo aquele cujo espírito o motivava trouxe a contribuição a Jeová.”"]},
 {tipo:"paras",tab:"30 de novembro",h:"Anúncio · 30 de novembro de 2026",video:"1XgEuzZEiV5padolW4CltmeX4mSfYopGv",v:["**PARA AS CONGREGAÇÕES**",
 "1. **Preparativos para a próxima atualização do _JW Library_:** Conforme anunciado no _Boletim do Corpo Governante_ (2026) — n.º 7, o _JW Library_ receberá uma grande atualização em janeiro de 2027. Essa nova versão exigirá um dos seguintes sistemas operacionais: Android 11, iOS 18.0, macOS 15.0, Windows 10 ou uma versão mais recente. Sistemas operacionais mais antigos não terão mais suporte.",
 "(1) **Backup dos dados de estudo pessoal:** Para se preparar para essa atualização, faça um backup dos seus dados de estudo pessoal, que incluem suas notas, etiquetas, playlists e marcações. Incentivamos que você faça isso regularmente, mas principalmente antes do lançamento do aplicativo atualizado. Se você usa mais de um dispositivo com notas diferentes, lembre-se de fazer um backup separado de cada dispositivo.",
 "(2) **Para usuários do macOS:** Se você usa o _JW Library_ em um Mac, exporte um pacote de atualização da versão do _JW Library_ instalada atualmente no seu computador. Para fazer isso, acesse a aba “Início” e clique em “Configurações” (o ícone de engrenagem na barra superior). No painel de “Configurações”, você encontrará instruções para exportar um pacote de atualização. Esse pacote inclui suas publicações, notas, destaques, marcadores, etiquetas, playlists e qualquer mídia baixada. Exporte o pacote e salve-o em um local seguro que ficará acessível depois que você atualizar para a nova versão do _JW Library_. Depois de atualizar o _JW Library_, importe o pacote para restaurar seu conteúdo.",
 "**[Leia o anúncio a seguir apenas se os publicadores da congregação usarem publicações em língua de sinais.]**",
 "2. **Atualizações do _JW Library_:** Temos o prazer de informar sobre os seguintes novos recursos que serão incluídos nesta atualização do _JW Library_ para os usuários que fazem uso de língua de sinais:",
 "(1) **Texto diário:** O texto diário incluirá um vídeo em língua de sinais apresentando o texto bíblico e os comentários do texto diário.",
 "(2) **Tela dividida com vídeo e texto:** Os usuários que fazem uso de língua de sinais poderão ver a versão em texto do conteúdo abaixo do vídeo em língua de sinais. Se preferirem, o texto poderá ser totalmente ocultado para que possam se concentrar apenas no vídeo.",
 "3. Podemos ver como nos preparar para essa atualização no vídeo a seguir. [Mostre a edição em língua de sinais do vídeo _Tutorial Para Atualizações do JW Library_.]"]}]},
proximas:{t:"Próximas Reuniões",c:"azul",img:"hero",render:()=>{const r=reunioes();return r.length?tabsPage('proximas',r.map(n=>({top:n.ab,label:lab(n.d),ref:n.d,html:progCompleto(n)}))):bloco({tipo:'paras',h:'Próximas reuniões',v:['A programação do próximo mês ainda não foi publicada.']})}},
sabado:{t:"Reunião de Sábado",c:"azul",img:"sabado",sub:"Sábados · 16h45 às 18h30",render:()=>tabsPage('sabado',SABADO.map(w=>({top:'Sábado',label:lab(w.d),ref:w.d,html:sabBloco(w)})))},
mwb:{t:"Reunião de Segunda (MWB)",c:"azul",img:"mwb",sub:"Segundas · 19h45 às 21h30",render:()=>mwbRender()},
limpeza:{t:"Limpeza da Semana",c:"azul",img:"limpeza",render:()=>tabsPage('limpeza',LIMPEZA.map(r=>({top:'Sábado e Segunda',label:lab(r[0])+' e '+lab(r[1]),ref:r[1],html:bloco({tipo:'tabela',h:'Programação de limpeza',cols:['Dia','Grupo','Responsáveis'],v:[[dcurta(r[0]),String(r[2]),r[3]],[dcurta(r[1]),String(r[2]),r[3]]]})})))},
video:{t:"Vídeo / Indicadores",c:"azul",img:"video",render:()=>tabsPage('video',VID_SAB.map((a,i)=>{const b=VID_SEG[i];const L=r=>bloco({tipo:'lista',h:dcurta(r[0]),v:[['Operador de vídeo',r[1]],['Indicador da entrada',r[2]],['Indicador do auditório',r[3]]]});return{top:'Sábado e Segunda',label:lab(a[0])+' e '+lab(b[0]),ref:b[0],html:L(a)+L(b)}}))},
programa:{t:"Programa de Pregação",c:"verde",img:"programa",render:()=>agendaRender()},
grupos:{t:"Grupos de Pregação",c:"verde",img:"grupos",render:()=>tabsPage('grupos',GRUPOS.map(g=>({top:'Grupo',label:String(g.n),html:`<div class="bloco"><h3>Grupo ${g.n}</h3><div class="linha"><span>Superintendente</span><b>${esc(g.sg)}</b></div><div class="linha"><span>Assistente</span><b>${esc(g.as)}</b></div><div class="txt"><p class="sub" style="margin-bottom:6px">Publicadores (${g.m.length})</p><ul class="pub">${g.m.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`})))},
hospitalidade:{t:"Arranjo de Hospitalidade",c:"roxo",img:"hospitalidade",render:()=>tabsPage('hospitalidade',HOSP.map(r=>({top:'Sábado',label:lab(r[0]),ref:r[0],html:bloco({tipo:'lista',h:dlong(r[0])+' · sábado',v:[['Grupo',String(r[1])]]})})))},
contas:{t:"Contas da Congregação",c:"roxo",img:"contas",blocos:[
 {tipo:"lista",h:"Relatório mensal · julho de 2026",v:[["Total recebido","R$ 807,00"],["Despesas do mês","R$ 260,00"],["Saldo no final do mês","R$ 2.531,94"]]},
 {tipo:"paras",h:"Donativos para as Testemunhas de Jeová",v:["**Transferências para a obra mundial por PIX**","Você pode fazer um donativo único quantas vezes quiser ou um donativo mensal usando o PIX. Uma vantagem de programar donativos mensais é que você não precisa acessar sua conta bancária todo mês para fazer um donativo."]},
 {tipo:"lista",h:"Dados para envio do seu donativo",v:[["Chave PIX (CNPJ)","33.755.687/0001-24"],["Beneficiário","Associação Torre de Vigia de Bíblias e Tratados"],["Telefone","(15) 3322-8727"],["E-mail","donativo.br@jw.org"]]}]},
territorios:{t:"Territórios Não Designados",c:"verde",img:"territorios",render:()=>terrRender()},
congresso:{t:"Congresso 2027",c:"laranja",img:"congresso",blocos:[
 {tipo:"lista",h:"Designação de congresso",video:"1gtTYU-nOBwgoFmyzb3kipsnBwbhU_miM",v:[["Tema","“Jesus — O Caminho”"],["Congresso","Mairiporã SP (LSB) 001 (A)"],["Data","27 a 29 de agosto de 2027"],["Local","Salão de Assembleias - Mairiporã, SP (A)"],["Endereço","Estrada do Santo Antonio, 400 · Rodovia Fernão Dias, Km. 59 (sentido Minas-SP) · Canjica (Terra Preta) · Mairiporã, SP"],["CEP","07659-790-000"]]},
 {tipo:"paras",h:"Orientações da carta de designação (31 de agosto de 2026)",v:["Informem a data de seu congresso a seus professores ou a seu patrão com bastante antecedência, para que vocês e sua família consigam assistir de forma presencial _aos três dias_. Para evitar superlotação em outros locais, assistam ao congresso designado para a sua congregação, se possível. Mais à frente, uma _Lista de Hospedagem_ para seu congresso ficará disponível. Não façam nenhuma reserva de hotel até receberem mais instruções. O secretário de cada congregação vai supervisionar os assuntos relacionados ao congresso.",
 "Os publicadores de grupos ou pré-grupos são incentivados a assistir ao congresso no idioma do grupo ou pré-grupo, se possível, mesmo que a data caia no mesmo fim de semana do congresso da congregação responsável. Se a data cair num fim de semana diferente, alguns publicadores talvez queiram assistir aos dois congressos, mas eles não devem se sentir na obrigação de fazer isso.",
 "Nossos congressos anuais nos dão uma excelente oportunidade de ser ensinados por Jeová e ter a ótima companhia dos nossos irmãos. (Deut. 16:15) Jeová com certeza vai abençoar todo o seu esforço para estar presente!"]}]},
assembleias:{t:"Assembleias 2026–2027",c:"laranja",img:"assembleias",render:()=>bloco({tipo:'paras',h:'Aviso sobre as próximas assembleias de circuito',v:['Sua congregação foi designada para assistir às assembleias de circuito alistadas abaixo.']})+tabsPage('assembleias',ASS.map(a=>({top:'Assembleia',label:a[1],ref:a[0],html:bloco({tipo:'lista',h:'Assembleia de circuito · '+a[1],v:[['Data',a[1]],['Local','Salão de Assembleias de Mairiporã, SP (A)'],['Com representante de Betel',a[2]]]})})))},
visita:{t:"Semana da Visita do Superintendente",c:"laranja",img:"visita",blocos:[{tipo:"tabela",h:"Programação da semana",cols:["Dia","Atividade","Horário"],v:[["Segunda",AD,AD],["Terça",AD,AD],["Quarta",AD,AD],["Quinta",AD,AD],["Sábado",AD,AD],["Domingo",AD,AD]]}]},
tpl:{t:"TPL (Testemunho Público Local)",c:"verde",img:"tpl",blocos:[{tipo:"tabela",h:"Escala",cols:["Dia","Horário","Local","Responsável"],v:[["Segunda",AD,AD,AD],["Quarta",AD,AD,AD],["Sábado",AD,AD,AD]]}]}
};
const SECOES=[["Reuniões","azul",["anuncios","sabado","mwb","limpeza","video"]],["Pregação","verde",["programa","grupos","territorios","tpl"]],["Eventos","laranja",["congresso","assembleias","visita"]],["Congregação","roxo",["hospitalidade","contas"]]];
/* ============ FIM DOS DADOS ============ */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mes=(()=>{const m=new Date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(' de ',' ');return m[0].toUpperCase()+m.slice(1)})();
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

const SEL={};let agSel=null;
const horaCls=h=>{const n=parseInt(h);return !h?'t':n<12?'m':n<18?'t':'nn'};
const lab=iso=>{const d=dt(iso);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')};
function tabsPage(k,items){
 if(SEL[k]===undefined){const hj=hojeISO();let i=items[0].ref===undefined?0:items.findIndex(x=>x.ref>=hj);if(i<0)i=items.length-1;SEL[k]=i}
 const i=SEL[k];
 return `<div class="tabs" role="tablist">${items.map((x,j)=>`<button data-i="${j}" aria-pressed="${j===i}">${x.top?`<span class="t1">${esc(x.top)}</span>`:''}<span class="t2">${esc(x.label)}</span></button>`).join('')}</div>`+items[i].html;
}
const sabBloco=w=>bloco({tipo:'lista',h:dlong(w.d)+' · sábado',v:[['Presidente',w.pres],['Tema nº '+w.n,w.tema],['Orador',w.orador],['Congregação',w.cong],['Oração final',w.oracao]]});
function mwbBloco(w){
 let o=`<div class="bloco"><h3>${esc(dlong(w.d))}<span class="tag">${esc(w.leit)}</span></h3>`;
 for(const r of w.rows){
  if(r[0]==='#')o+=`<div class="linha sec">${esc(r[1])}</div>`;
  else o+=`<div class="prog"><i>${r[0]}</i><b>${esc(r[1])}</b>${r[2]?`<span>${esc(r[2])}</span>`:''}</div>`}
 return o+'</div>';
}
function mwbRender(){return tabsPage('mwb',MWB.map(w=>({top:'Segunda',label:lab(w.d),ref:w.d,html:mwbBloco(w)})))}
const corW=(c,h)=>h?`<div style="--c:${c}">${h}</div>`:'';
const limpBloco=d=>{const r=LIMPEZA.find(x=>x[0]===d||x[1]===d);return r?bloco({tipo:'lista',h:'Limpeza do salão',v:[['Grupo',String(r[2])],['Responsáveis',r[3]]]}):''};
const vidBloco=d=>{const r=[...VID_SAB,...VID_SEG].find(x=>x[0]===d);return r?bloco({tipo:'lista',h:'Vídeo e indicadores',v:[['Operador de vídeo',r[1]],['Indicador da entrada',r[2]],['Indicador do auditório',r[3]]]}):''};
const hospBloco=d=>{const r=HOSP.find(x=>x[0]===d);return r?bloco({tipo:'lista',h:'Hospitalidade',v:[['Grupo',String(r[1])]]}):''};
const pregBloco=d=>{const x=dt(d);if(x.getFullYear()!==AGENDA_ANO||x.getMonth()!==AGENDA_MES-1)return '';const ev=AGENDA[x.getDate()];return ev?bloco({tipo:'lista',h:'Pregação neste dia',v:ev.map(e=>[(e[0]?e[0]+' · ':'')+e[1],e[2]||'—'])}):''};
function terrRender(){
 return `<div class="bloco"><h3>Territórios não designados</h3><p class="txt">Na lista abaixo há territórios sem congregação responsável. Para ajudar temporariamente na pregação nessas cidades, peça aos anciãos a <b>Petição para Territórios Não Designados e Pouco Trabalhados</b>. Depois de receber sua petição, Betel enviará mais informações.</p><ul class="cidades">${TERR_ND.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>
 <div class="bloco"><h3>Territórios pouco trabalhados</h3><p class="txt">Há centenas de congregações em diferentes regiões do Brasil que pediram ajuda de Betel para receber grupos de publicadores para ajudá-los a cobrir seu território. Para saber a lista atualizada desses territórios, acesse o código QR abaixo ou o link. Para ajudar temporariamente, peça aos anciãos a Petição para Territórios Não Designados e Pouco Trabalhados.</p><img class="qr" src="${IMG.qr}" alt="Código QR da lista de territórios pouco trabalhados"><p style="text-align:center"><a class="lnk" href="https://territoriospoucotrabalhados.github.io/TPT/" target="_blank" rel="noopener">Abrir lista atualizada →</a></p></div>
 <div class="bloco"><h3>Observação</h3><p class="txt">Caso tenha dúvidas sobre se mudar para servir onde há mais necessidade, veja o livro <i>Organizados</i>, capítulo 10, parágrafo 9.</p></div>`;
}
function agendaRender(){
 const first=new Date(AGENDA_ANO,AGENDA_MES-1,1).getDay(),nd=new Date(AGENDA_ANO,AGENDA_MES,0).getDate();
 const h=new Date(),isMes=h.getFullYear()===AGENDA_ANO&&h.getMonth()===AGENDA_MES-1;
 if(agSel===null)agSel=isMes?h.getDate():(Object.keys(AGENDA)[0]|0);
 let g='';for(let i=0;i<first;i++)g+='<div class="ag-cell v"></div>';
 for(let d=1;d<=nd;d++){const ev=AGENDA[d]||[];
  g+=`<button class="ag-cell${isMes&&h.getDate()===d?' hj':''}" data-d="${d}" aria-pressed="${d===agSel}" aria-label="Dia ${d}, ${ev.length} saídas"><span class="n">${d}</span><span class="dots">${ev.map(e=>`<u class="${horaCls(e[0])}"></u>`).join('')}</span><span class="chips">${ev.map(e=>`<span class="${horaCls(e[0])}">${esc((e[0]?e[0]+' ':'')+e[1])}${e[2]?'<br><b>'+esc(e[2])+'</b>':''}</span>`).join('')}</span></button>`}
 return `<div class="bloco" style="background:none;border:0;overflow:visible;margin-top:0"><div class="ag-head">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>`<div>${x}</div>`).join('')}</div><div class="ag-grid" id="aggrid">${g}</div>
 <div class="leg"><span><u class="m"></u>Manhã</span><span><u class="t"></u>Tarde</span><span><u class="nn"></u>Noite</span></div></div><div id="agdet"></div>`;
}
function agDetalhe(){
 const d=agSel,ev=AGENDA[d]||[],wd=DIAS[new Date(AGENDA_ANO,AGENDA_MES-1,d).getDay()];
 $('agdet').innerHTML=`<div class="bloco"><h3>${d} de ${MESES[AGENDA_MES-1]} · ${wd}</h3>`+(ev.length?ev.map(e=>`<div class="ev"><u class="${horaCls(e[0])}"></u><div><b>${esc((e[0]?e[0]+' · ':'')+e[1])}</b>${e[2]?`<span>Dirigente: ${esc(e[2])}</span>`:''}</div></div>`).join(''):'<p class="txt vazio">Sem saída programada neste dia.</p>')+'</div>';
}
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,(m,a)=>'<b>'+a+'</b>').replace(/_(.+?)_/g,'<i>$1</i>');
function bloco(b){
 const v=typeof b.v==='function'?b.v():b.v;const ehoje=b.dest&&b.dest>=hojeISO()&&!window.__jaMarcou&&(window.__jaMarcou=1);let o=`<div class="bloco${ehoje?' hoje':''}"><h3>${esc(b.h)}${ehoje?'<span class="tag">próxima</span>':''}</h3>`;
 if(b.video)o+=`<div class="vid"><a class="capa" href="https://drive.google.com/file/d/${b.video}/view" target="_blank" rel="noopener" aria-label="Assistir ao vídeo em língua de sinais"><img src="https://drive.google.com/thumbnail?id=${b.video}&sz=w640" alt="" onerror="this.remove()"><span class="play">▶</span><em>Assistir ao vídeo em língua de sinais</em></a></div>`;
 if(b.tipo==='lista')o+=v.map(([a,x])=>`<div class="linha"><span>${esc(a)}</span><b>${esc(x)}</b></div>`).join('');
 else if(b.tipo==='tabela')o+=`<div class="rol"><table><thead><tr>${b.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${v.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${esc(b.cols[i])}" class="${c===AD?'vazio':''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 else if(b.tipo==='paras')o+='<div class="txt">'+v.map(x=>`<p>${fmt(x)}</p>`).join('')+'</div>';
 else o+=`<p class="txt">${esc(v)}</p>`;
 return o+'</div>';
}
function reunioes(){
 const hj=hojeISO(),h=new Date(),agora=String(h.getHours()).padStart(2,'0')+':'+String(h.getMinutes()).padStart(2,'0'),c=[];
 const vale=(d,fim)=>d>hj||(d===hj&&agora<fim);
 SABADO.filter(w=>vale(w.d,'18:30')).forEach(w=>c.push({d:w.d,k:'sabado',t:'Reunião de Sábado',h:'16h45 às 18h30',ab:'Sábado'}));
 MWB.filter(w=>vale(w.d,'21:30')).forEach(w=>c.push({d:w.d,k:'mwb',t:'Reunião de Segunda (MWB)',h:'19h45 às 21h30',ab:'Segunda'}));
 return c.sort((a,b)=>a.d<b.d?-1:1);
}
const proxima=()=>reunioes()[0];
function progCompleto(n){
 const sab=n.k==='sabado',d=n.d;
 const prog=sab?sabBloco(SABADO.find(w=>w.d===d)):mwbBloco(MWB.find(w=>w.d===d));
 return `<p style="margin:16px 2px 4px;font-size:1.05rem;font-weight:700">${esc(n.t)} · ${esc(n.h)}</p>`
  +corW('#3b6fb6',prog+vidBloco(d)+limpBloco(d))+corW('#7c5ab8',sab?hospBloco(d):'')+corW('#2e8b62',pregBloco(d));
}
function home(){
 const n=proxima(),hj=hojeISO();
 let o;
 if(n){const dia=(n.d===hj?'Hoje, ':'')+dcurta(n.d);
  o=`<a class="destaque" href="#/proximas"><small>Próximas reuniões</small><b>${esc(n.t)}</b><span><strong>${esc(dia)}</strong><br>${esc(n.h)}<br><u style="font-weight:700;color:#3b6fb6">Ver programação completa →</u></span></a>`}
 else o=`<div class="destaque"><small>Próximas reuniões</small><b>Programação do próximo mês</b><span>Ainda não publicada. Veja as seções abaixo.</span></div>`;
 o+=`<input id="busca" type="search" placeholder="Buscar: limpeza, grupos, contas..." aria-label="Buscar seção">`;
 for(const [t,c,ks] of SECOES){o+=`<section class="${c}"><h2>${t}</h2><div class="grid">`+ks.map(k=>`<a class="card" href="#/${k}"><img src="${IMG[PAGES[k].img]}" alt=""><span class="tx"><b>${esc(PAGES[k].t)}</b></span></a>`).join('')+'</div></section>'}
 o+='<p id="vazio" class="vazio" hidden style="text-align:center;margin-top:20px">Nenhuma seção encontrada.</p>';
 $('app').innerHTML=o;
 $('busca').oninput=e=>{let t=0;document.querySelectorAll('section').forEach(s=>{let v=0;s.querySelectorAll('.card').forEach(c=>{const ok=norm(c.textContent+s.querySelector('h2').textContent).includes(norm(e.target.value));c.hidden=!ok;if(ok)v++});s.hidden=!v;t+=v});$('vazio').hidden=!!t};
}
function pagina(k){
 const p=PAGES[k];$('app').className='wrap '+p.c;$('app').style.setProperty('--c','');
 window.__jaMarcou=0;$('app').innerHTML=`<div>`+(p.render?p.render():p.abas?tabsPage(k,p.blocos.map(b=>({top:'Anúncio',label:b.tab,html:bloco(b)}))):p.blocos.map(bloco).join(''))+'</div>';
 const cor={azul:'#3b6fb6',verde:'#2e8b62',laranja:'#d0782a',roxo:'#7c5ab8'}[p.c];
 $('app').firstChild.style.setProperty('--c',cor);
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{SEL[k]=+b.dataset.i;pagina(k)});
 {const tb=document.querySelector('.tabs'),sl=document.querySelector('.tabs button[aria-pressed=true]');if(tb&&sl)tb.scrollLeft=sl.offsetLeft-(tb.clientWidth-sl.offsetWidth)/2}
 if(k==='programa'){agDetalhe();document.querySelectorAll('.ag-cell[data-d]').forEach(b=>b.onclick=()=>{agSel=+b.dataset.d;document.querySelectorAll('.ag-cell[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b));agDetalhe()})}
}
function rota(){
 const k=location.hash.replace('#/','');const p=PAGES[k];
 const hd=$('hd');hd.style.backgroundImage=`url(${IMG[p?p.img:'hero']})`;
 $('vb').hidden=!p;
 if(p){$('t1').textContent=p.t;$('t2').textContent=(p.sub?p.sub+' · ':'')+mes;$('app').className='wrap';pagina(k)}
 else{$('t1').innerHTML='QUADRO DE ANÚNCIOS<br>LS PALMARES';$('t2').textContent=mes;$('app').className='wrap';home()}
 scrollTo(0,0);
}
addEventListener('hashchange',rota);rota();
