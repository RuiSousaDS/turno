/* TURNO — Ajuda por aplicação e tickets (incluído no index.html pelo build) */
(function () {
'use strict';
const AJUDA = {
  'TURNO': [
    ['Entrar pela primeira vez', 'Carregue em "Primeiro acesso ou esqueceu a palavra-passe?", escreva o seu número mecanográfico e carregue em "Enviar código". O código chega ao email que o administrador associou ao seu número e é válido durante 10 minutos. Depois crie a palavra-passe: mínimo 8 caracteres, com letras e números.'],
    ['Esqueci-me da palavra-passe', 'Faça o mesmo que no primeiro acesso: peça um código novo e crie outra palavra-passe.'],
    ['A sessão terminou sozinha', 'Por segurança, a sessão termina depois de 1 hora sem utilização. Volte a entrar com o seu número e palavra-passe.'],
    ['Como adicionar ao ecrã', 'A TURNO pode ficar com ícone próprio, como uma aplicação normal, e abre em janela própria.\n\n📱 ANDROID (Chrome)\n1. Abra ruisousads.github.io/turno no Chrome.\n2. Toque no menu ⋮ (canto superior direito).\n3. Toque em "Adicionar ao ecrã principal" ou "Instalar aplicação" e confirme em "Instalar".\n4. Abra a TURNO pelo ícone que aparece no ecrã.\n\n🍎 IPHONE / IPAD (Safari)\n1. Abra ruisousads.github.io/turno no Safari (tem de ser o Safari).\n2. Toque no botão Partilhar (quadrado com seta para cima).\n3. Deslize e toque em "Adicionar ao ecrã principal" e depois em "Adicionar".\n4. Abra sempre a TURNO pelo ícone (é necessário para as notificações; iOS 16.4 ou mais recente).\n\n💻 COMPUTADOR — Google Chrome\n1. Abra ruisousads.github.io/turno no Chrome.\n2. Na barra de endereço, à direita, carregue no ícone de instalar (monitor com seta) e em "Instalar". Se não o vir: menu ⋮ → "Transmitir, guardar e partilhar" → "Instalar página como app…" → "Instalar".\n3. A TURNO abre na sua própria janela e fica no menu Iniciar (Windows) ou nas Aplicações (Mac).\n4. Para a ter sempre à mão: no Windows, com a TURNO aberta, clique com o botão direito no ícone da barra de tarefas → "Afixar na barra de tarefas". Pode também criar atalho no ambiente de trabalho em chrome://apps (botão direito na TURNO → "Criar atalhos").\n\n💻 COMPUTADOR — Microsoft Edge\n1. Abra ruisousads.github.io/turno no Edge.\n2. Menu … → "Aplicações" → "Instalar este site como uma aplicação" → "Instalar".\n3. Escolha se quer afixar na barra de tarefas, no menu Iniciar ou criar atalho no ambiente de trabalho.\n\nPara desinstalar: no telemóvel, mantenha o dedo no ícone e escolha remover; no computador, abra a TURNO, menu ⋮ da janela → "Desinstalar TURNO".'],
    ['Sem internet', 'Depois de entrar, os Formulários Droga, DROGAS e o INFOCEST funcionam sem rede, e as Fichas podem ser consultadas com a cópia guardada no aparelho (uma ficha criada sem rede fica "Por enviar"). As Ocorrências, os Alertas, as Suspeitas, as Escalas, o Fecho de Guias, a Localização e os tickets precisam de internet.'],
    ['Receber a versão mais recente', 'Feche a TURNO e volte a abri-la. Se não mudar, feche também o separador ou a app no telemóvel e abra de novo.'],
    ['Notificações no telemóvel', 'No ecrã principal da TURNO, em "Notificações neste aparelho", carregue em "Ativar notificações" e aceite. Recebe um aviso quando: é criado um alerta novo; o indicam numa ocorrência nova; lhe dão acesso a uma suspeita ou acrescentam informação a uma suspeita a que tem acesso; é gravada ou alterada uma escala; lhe pedem uma troca de serviço ou passagem de gratificado, ou respondem a um pedido seu. No iPhone (iOS 16.4 ou mais recente) primeiro adicione a TURNO ao ecrã principal (Partilhar → "Adicionar ao ecrã principal") e ative a partir do ícone. O aviso só diz o tipo (ex.: "Novo alerta: Procurado"); ao tocar no aviso abre-se esse alerta ou essa ocorrência na TURNO (se a sessão tiver terminado, entra primeiro e segue logo para lá). Use "Testar" para confirmar.'],
    ['Voltar ao menu', 'Em qualquer aplicação, carregue no botão "TURNO" no topo do ecrã.'],
    ['Perfis', 'Utilizador, Secretaria, Comando e Administrador. A Secretaria tem o mesmo acesso de um Utilizador, com estas diferenças: não vê as Suspeitas; nas Fichas não tem a base de fichas e só abre uma ficha pesquisando um dado completo (n.º do documento, matrícula, NUIPC ou nome completo), mas pode criar fichas, acrescentar dados e ver a lista de Alertas; não insere escalas; no Fecho de Guias só vê a Verificação de guias, sem alterar. No Registo de Autos, a Secretaria vê também o Histórico de Autos Elaborados (só consulta).'],
    ['O que há no menu', 'Alertas do Comando: mensagens urgentes do Comando (últimos 5 dias).\nOcorrências: registo, mapa e direções GPS.\nHistórico de Ocorrências (Comando e Administrador): resolvidas por ano e mês, com PDF.\nFichas e Alertas: fichas de indivíduos e viaturas, consulta de pessoas e veículos com alerta.\nFormulários Droga: Cadeia de Custódia, TCD Modelo A e B.\nDROGAS: tabela, cálculo de doses, procedimento e contactos CDT.\nSuspeitas: situações suspeitas com pessoas, matrículas e local.\nEscalas: o seu serviço do dia, escala completa, trocas; Inserir escala (Comando e Administrador).\nFecho de Guias de Patrulha: viatura e quilómetros do serviço de patrulha.\nRegisto de Autos: Modelo B (relação dos autos elaborados no dia) e, para a Secretaria, o Comando e o Administrador, o Histórico de Autos Elaborados.\nLocalização: mapa com a posição de quem está a partilhar.\nINFOCEST: pedido de informação sobre cidadão estrangeiro.\nAdministração (Administrador): nomes, nº de ordem e acessos.\nEm cada aplicação, a Ajuda tem um separador próprio.']
  ],
  'Administração': [
    ['Quem vê', 'Só o Administrador. Está no menu principal, no botão "Administração".'],
    ['Nomes', 'Toque no utilizador para escrever o primeiro e o último nome. O nome aparece no cabeçalho da TURNO. Os nomes ficam também na folha "Perfis".'],
    ['Ligar / desligar acesso', 'Cada utilizador tem um interruptor. Desligado: a sessão termina e não consegue voltar a entrar. Os Administradores ficam sempre com acesso.'],
    ['Sem email', 'Quem está nos Autorizados sem email aparece na lista com "Ainda sem email" e sem interruptor: ainda não consegue entrar. Quando o email for escrito na folha Autorizados, o interruptor aparece e o militar pode fazer o "Primeiro acesso".'],
    ['Nº de ordem (Escalas)', 'Toque no utilizador e escreva o nº de ordem: o número que aparece na escala de serviço (não é o número mecanográfico). Sem ele, o militar não vê o seu serviço nas Escalas. Cada nº de ordem só pode pertencer a um militar. Fica na folha "Perfis", coluna "Nº de ordem".'],
    ['Perfil', 'Toque no utilizador e escolha o perfil: Utilizador, Secretaria ou Comando. O perfil de Administrador só se altera na folha "Autorizados". A mudança vale logo no servidor; no telemóvel do militar o menu atualiza-se na próxima vez que abrir a TURNO.'],
    ['Acesso geral', 'O interruptor de cima desliga todos de uma vez (exceto Administradores). Ao voltar a ligar, quem estava desligado individualmente continua desligado.']
  ],
  'Ocorrências': [
    ['Registar uma ocorrência', 'Carregue em "+ Nova ocorrência". Preencha o tipo, a situação (Normal, Médio perigo, Perigo ou Acidente de Viação), uma breve descrição sem nomes, a data e hora e a localização. Pode escrever a morada e carregar em Procurar, colar coordenadas ou tocar no mapa. O marcador pode ser arrastado.'],
    ['Em resolução', 'Quando alguém abre uma ocorrência ativa, ela passa para o separador "Em resolução" (com o número de quem a abriu) enquanto estiver aberta. Se fechar sem a marcar como resolvida, volta sozinha a "Ativas" (também volta se a app deixar de estar aberta durante uns minutos).'],
    ['Histórico de Ocorrências', 'Só para Comando e Administrador: botão "Histórico de Ocorrências" no menu da TURNO (ou "Histórico" no topo das Ocorrências). As ocorrências resolvidas ficam organizadas por ano e mês; ao abrir um mês vê todas as ocorrências desse mês e pode "Emitir PDF do mês". O histórico não guarda dados pessoais, só o nome dos suspeitos com ficha, e não é apagado com a limpeza automática das resolvidas.'],
    ['Notificar militares', 'Ao registar uma ocorrência escolha quantos militares (1, 2 ou 3) e, em cada caixa, o militar da lista (nº de ordem, nome e número mecanográfico, conforme as Escalas). Se o militar não constar da lista ou for de outro Posto, escolha "Outro" e escreva o número mecanográfico. O primeiro é obrigatório. Recebem no telemóvel o aviso "Nova ocorrência registada" (se tiverem as notificações ativas na TURNO).'],
    ['Lista, mapa e filtros', 'A lista mostra as ocorrências ativas com a cor da situação. No telemóvel o mapa está no separador "Mapa". Pode filtrar por data e hora e procurar por texto.'],
    ['Ir ao local (GPS)', 'Abra a ocorrência e carregue em "Direções (Google Maps)" ou "Direções (Waze)".'],
    ['Fechar (resolver) uma ocorrência', 'Abra a ocorrência e carregue em "Marcar como resolvida". Escreva a conclusão e responda se o local da ocorrência está correto (se não estiver, indique o local certo pela morada, coordenadas, toque no mapa ou \"Usar a minha localização\"). Se houver intervenientes, indique quantos e, para cada um, a qualidade, as fotografias da frente e do verso do documento, a morada e o telefone. Pode dar acesso aos intervenientes a outro utilizador e enviar ao escalão superior.'],
    ['Fotografias dos documentos', 'Em cada quadrado escolha "Câmara" para fotografar ou "Galeria / ficheiro" para usar uma fotografia ou digitalização já guardada.'],
    ['Acidente de Viação', 'Ao criar a ocorrência escolha a situação "Acidente de Viação" (aparece no mapa com o ícone 🚗 a roxo). Ao marcar como resolvida, em vez do NUIPC indique o NPAV (opcional, formato número/ano, ex.: 145/26). Em cada interveniente escolha Condutor, Peão ou Testemunha. Condutor: veículo (Veículo 1, 2, …), Doc. Identificação, Carta de Condução e Certificado de Matrícula (frente e verso), Seguro, Inspeção, até 2 fotografias dos danos, álcool detetado no aparelho qualitativo (Sim/Não e, se Sim, a TAS de 0,01 a 6,00) e declarações. Peão: Doc. Identificação, álcool e declarações. Testemunha: Doc. Identificação e declarações. Nenhuma fotografia é obrigatória; morada e telefone são. O PDF dos intervenientes e o email ao escalão superior levam tudo, com as fotografias.'],
    ['Corrigir o local', 'Ao marcar como resolvida (ou em "Editar fecho") é obrigatório responder se o local está correto. Se carregar em "Não", indique o local certo: escreva a morada e carregue em Procurar, cole coordenadas, toque no mapa ou carregue em "Usar a minha localização" para usar o GPS do telemóvel (na primeira vez o telemóvel pede autorização). O mapa e o histórico passam a mostrar o local corrigido; o local inicial fica nos detalhes como "Localização inicial", com quem corrigiu e quando. O botão "Usar a minha localização" também existe ao criar uma ocorrência.'],
    ['NUIPC', 'Na janela "Marcar como resolvida" escreva o NUIPC, se tiver sido atribuído. Fica visível para todos os utilizadores na ocorrência e pode ser corrigido pelo Comando ou Administrador em "Editar fecho".'],
    ['Fichas dos suspeitos', 'Ao fechar uma ocorrência com suspeitos, a app lê os documentos e mostra os dados para confirmar. Ao guardar, cada suspeito fica com ficha na base comum de fichas (vista por todos), com o documento (frente e verso) e a ocorrência no histórico de interações. Se já tiver ficha, os dados juntam-se à existente. Se não guardar logo, use o botão "Fichas dos suspeitos" na ocorrência resolvida.'],
    ['Descarregar dados de intervenientes (PDF)', 'Na ocorrência resolvida, carregue em "Descarregar dados de intervenientes". A app lê os documentos, mostra os dados para confirmar e corrigir e cria um PDF com texto que se pode copiar. Na primeira utilização precisa de internet.'],
    ['Reabrir uma ocorrência', 'Ao reabrir não se apaga nada: a conclusão, o NUIPC, o acesso adicional e os intervenientes (com as fotografias) mantêm-se. Ao carregar outra vez em "Marcar como resolvida", o formulário abre já preenchido e é quem resolve que decide o que altera, acrescenta ou retira. Quem não tem acesso aos intervenientes já registados vê só quantos são; esses mantêm-se e pode acrescentar novos. Quem resolveu antes continua a ter acesso.'],
    ['Quem pode fazer o quê', 'Todos veem e registam ocorrências. Editar, reabrir e apagar: quem criou, o Comando ou o Administrador. Os dados dos intervenientes só são vistos por quem fechou, pelo utilizador indicado no fecho, pelo Comando e pelo Administrador.'],
    ['Avisos de novas ocorrências', 'Com a aplicação aberta, quando outro utilizador regista uma ocorrência aparece um aviso com som (3 bips se for Perigo).'],
    ['Ocorrências resolvidas', 'Passam para o separador "Ocorrências resolvidas" e são apagadas automaticamente 10 dias depois, com as fotografias.']
  ],
  'Fichas e Alertas': [
    ['Base comum de fichas', 'As fichas ficam numa base comum: todos os utilizadores veem todas as fichas. O aparelho guarda uma cópia, por isso pode consultar sem internet. Uma ficha criada sem rede fica "Por enviar" e segue sozinha quando houver ligação.'],
    ['Pessoa que já tem ficha', 'Se criar uma ficha de alguém que já existe (mesmo n.º de documento, ou mesmo nome e data de nascimento), os dados novos são juntos à ficha existente e os antigos ficam no histórico. Se só o nome for igual, a app pergunta se é a mesma pessoa.'],
    ['Guardar uma ficha', 'Ao carregar em "Guardar" abre a caixa "Guardar a ficha e sair?". OK guarda a ficha na base e volta à lista das fichas. Cancelar não guarda e deixa-o continuar a carregar dados. Depois de guardada, só o Comando ou o Administrador a podem alterar: os restantes usam "Acrescentar dados". Se sair da app sem guardar (por exemplo para tirar uma fotografia), o que escreveu fica como rascunho só no telemóvel e não vai para a base até carregar em Guardar e OK.'],
    ['Acrescentar dados a uma ficha', 'Abra a ficha e carregue em "Acrescentar dados": escreva só o que é novo (fotografias, viatura, NUIPC…) e guarde. Só o Comando e o Administrador editam ou apagam fichas diretamente e veem o histórico.'],
    ['Histórico de interações', 'Antes das Observações, a ficha mostra as ocorrências em que a pessoa foi registada como suspeito: dia e hora, local, tipo de crime ou situação e NUIPC. É preenchido automaticamente no fecho das ocorrências (a partir da versão 1.3.0).'],
    ['Fotografias', 'Até 3 fotografias do indivíduo e 1 de cada uma das restantes (documento frente e verso, viatura, tatuagem e complementar). Se a ficha já tiver 3 fotografias do indivíduo, essas mantêm-se.'],
    ['Fichas antigas', 'As fichas criadas antes da base comum não passam para a base: continuam no aparelho, na app Fichas antiga.'],
    ['Ler o documento por fotografia', 'Na ficha, fotografe a frente e o verso do documento. A app lê o código MRZ (linhas <<<) e propõe nome, data de nascimento, nacionalidade e n.º. Confirme sempre com o documento.'],
    ['Consultar pessoa (alertas)', 'Em "Consultar pessoa" escreva o nome e a data de nascimento, ou o n.º do documento, ou fotografe o documento. Se constar algum alerta ativo aparece um aviso vermelho com som. Confirme sempre em sistema oficial.'],
    ['Desaparecidos', 'Em "Desaparecidos" vê as pessoas desaparecidas com fotografia. Se localizar a pessoa, carregue em "Pessoa localizada — concluir" e escreva o que foi feito.'],
    ['Criar e gerir alertas (Comando / Administrador)', 'Em "Alertas" → "+ Novo alerta". Motivos: Mandado de Detenção e Condução (Tribunal ou Est. Prisional), Inibição de conduzir, Notificação Pendente, Procurado e Desaparecido. Pode fotografar ou escolher vários ficheiros (imagens ou PDF) e a app preenche os campos que conseguir ler.'],
    ['Inibição de conduzir', 'Indique o trânsito em julgado e a duração: a app calcula o "Até", que pode alterar. Depois dessa data o alerta deixa de aparecer nas pesquisas.'],
    ['Procurado', 'Indique o motivo da procura, por exemplo "Falar com militar …".'],
    ['Consultar veículo', 'Em "Consultar veículo" escreva a matrícula. Se constar como furtado, para apreensão ou com outro alerta, aparece um aviso vermelho com som. Mostra também as fichas da base com essa matrícula.'],
    ['Alertas de veículos (Comando / Administrador)', 'Em "Alertas" → "+ Novo alerta de veículo": matrícula, se é portuguesa (se não for, indique o país), marca, modelo e cor, e o motivo: furtado, para apreensão ou outro.'],
    ['Concluir um alerta', 'Qualquer utilizador pode marcar um alerta como concluído, com um breve texto. Fica registado com o seu número, data e hora.']
  ],
  'Formulários Droga': [
    ['O que emite', 'Cadeia de Custódia da Prova, Formulário TCD Modelo A, um Modelo B por interveniente e, se escolher, o Formulário de Quesitos. Os documentos são criados em Word (.docx) no próprio aparelho.'],
    ['NUIPC', 'Escreva só o número no formato 245/26.7. A sigla (GESLV por defeito) está ao lado e pode ser alterada se o autuante for de outra unidade.'],
    ['Dados do funcionário', 'Nome, posto/categoria, NIP e local onde presta serviço. Marque "Lembrar dados" para não ter de escrever da próxima vez.'],
    ['Artigos apreendidos', 'Para cada artigo indique a droga, o peso, a quantidade, o acondicionamento e a quem foi apreendido. A descrição da Cadeia é escrita automaticamente e preenche o Modelo A.'],
    ['Verificar e Emitir', 'Carregue em "Verificar": os erros ficam assinalados. Depois de corrigir, carregue em "Emitir" para descarregar os documentos.'],
    ['Funciona sem internet', 'Depois de entrar na TURNO, os Formulários Droga funcionam mesmo sem rede.']
  ],
  'Suspeitas': [
    ['O que é', 'Registo de situações suspeitas: título (é o nome que aparece na lista), quando ocorreu, local (pin no mapa), descrição, pessoas identificadas e matrículas. Sem fotografias nesta versão.'],
    ['Quem vê', 'Cada militar vê as que criou e aquelas a que lhe deram acesso. O Comando e o Administrador veem todas.'],
    ['Dar acesso', 'Ao criar (ou depois, em "👥 Acesso") indique até 4 militares. Eles recebem uma notificação e podem acrescentar informação.'],
    ['Acrescentar informação', 'Dentro da situação, carregue em "+ Acrescentar informação": texto e, se quiser, mais pessoas ou matrículas. Quem tem acesso recebe uma notificação.'],
    ['Localização da informação', 'Ao acrescentar informação, em "Adicionar localização?" escolha Sim para indicar onde foi: escreva a morada (e carregue em Procurar) ou toque no mapa para marcar o ponto. A localização aparece junto dessa informação, com o botão 🧭 Direções, e no mapa da situação como um ponto laranja com o número da informação (o ponto vermelho "S" é a suspeita original). Quem a escreveu, o Comando e o Administrador podem corrigi-la depois em "✎ Corrigir localização".'],
    ['Apagar uma informação', 'Quem escreveu a informação, o Comando e o Administrador podem apagá-la em "🗑 Apagar informação". Pede confirmação e não pode ser desfeito; fica registado no Registo quem apagou e o conteúdo apagado. As informações seguintes passam a ter o número seguinte mais baixo.'],
    ['Alertas', 'Ao guardar, as pessoas e matrículas são confrontadas com os alertas ativos. Se constar alguma, aparece um aviso vermelho. Confirme sempre em sistema oficial.']
  ],
  'DROGAS': [
    ['O que tem', 'Seis separadores: Tabela (mapa da Portaria n.º 94/96), Drogas (ficha de cada substância), Calcular doses, Histórico, Procedimento e Contactos CDT. Funciona sem internet.'],
    ['Calcular doses', 'Carregue no botão + e escolha a substância, o peso em gramas e, se quiser, observações. Pode juntar várias substâncias. A app soma as doses e indica "ATÉ 10 DOSES — CONSUMO" (contraordenação, expediente para a CDT) ou "MAIS DE 10 DOSES — PROCESSO-CRIME". Toque numa substância para a corrigir ou no caixote para a apagar.'],
    ['Guardar e partilhar', '"Guardar no histórico" guarda o cálculo só neste aparelho; abra-o mais tarde no separador Histórico. "Partilhar" envia o resultado em texto (WhatsApp, email…).'],
    ['Cocaína: cloridrato ou base?', 'Sem exame laboratorial não se distinguem. Por ser mais favorável ao detentor, calcule como cloridrato.'],
    ['LSD e THC', 'Os limites são tão pequenos que o número real de doses só se conhece por exame laboratorial. Registe o número de selos ou unidades.'],
    ['Lei n.º 55/2023', 'Acima de 10 doses há indício de que não é só para consumo. Segue o procedimento de processo-crime; se se provar que é só para consumo, a autoridade judiciária arquiva e encaminha para a CDT.'],
    ['Contactos CDT', 'Lista das 18 Comissões para a Dissuasão da Toxicodependência do continente (Faro aparece primeiro). Toque no telefone para ligar ou no email para escrever.']
  ],
  'Escalas': [
    ['O que mostra', 'A "Consulta de escala" abre no dia de hoje e mostra, em letra grande, o seu serviço com o horário (ex.: Atendimento 08h–16h). Se tiver serviço remunerado (Gratificado) nesse dia, aparece por baixo, a vermelho. Use as setas (ou deslize o dedo) para ver o dia anterior ou o seguinte.'],
    ['Cabeçalho', 'No menu principal e na Consulta de escala, por baixo do nome, aparece em letra pequena o serviço de hoje (e o Gratificado a vermelho). Se ainda não houver escala para hoje, a linha não aparece.'],
    ['Sem serviço / sem nº de ordem', '"Sem serviço atribuído": o seu nº de ordem não consta da escala desse dia (as linhas Secretaria, Comandante do Posto, Inquéritos e Adjunto Cmdt Posto não contam como serviço na Consulta). "Nº de ordem não registado": peça ao Administrador para o registar na Administração.'],
    ['Verificação por militar', 'Só para o Comando e o Administrador. No separador "Verificação por militar" das Escalas escolha o militar, o ano e o mês: aparecem todos os dias do mês seguidos, com o serviço e o horário de cada dia e, se houver, o gratificado (💶) com o horário e a descrição. As trocas e passagens aceites já estão aplicadas e assinaladas com 🔁. "Sem serviço" quer dizer que há escala nesse dia mas o militar não está nela; "Sem escala" quer dizer que a escala desse dia não foi inserida (ou já foi apagada, ao fim de 18 meses).'],
    ['Remunerados', 'No separador "Remunerados" das Escalas escolha o ano e o mês para ver os gratificados que fez nesse mês: dia, horário, horas e missão, com o total de gratificados e de horas no fim. Contam as passagens de gratificado aceites (para quem fez o serviço). Cada militar só vê os seus. O Comando e o Administrador podem escolher "Os meus", "Todos os militares" (tabela com os totais de cada um; toque num militar para ver a lista) ou um militar. O botão "Descarregar PDF" cria o relatório do que está no ecrã. Só há dados enquanto as escalas existirem (18 meses).'],
    ['Ver escala completa', 'O botão "Ver escala completa" abre a fotografia ou o PDF original da escala desse dia. A fotografia ou PDF original é apagado 30 dias depois da data da escala (fica a escala lida); a escala e as trocas desse dia são apagadas 18 meses depois. Mais abaixo, "Escala completa do dia" mostra a escala organizada por serviços, com o nome de cada militar e o seu número destacado. Não aparecem as linhas Secretaria, Comandante do Posto, Inquéritos e Adjunto Cmdt Posto (também não aparecem como serviço do militar). Só serve para consultar: ali ninguém altera nada. Já inclui as trocas aceites: o número que estava na escala aparece riscado e, ao lado, quem faz o serviço, com a palavra "troca".'],
    ['Trocar serviço', '1. No dia da troca, carregue em "Trocar serviço".\n2. Escolha o seu serviço (se tiver dois), o militar com quem troca e o serviço dele que fica para si. Se ele estiver de descanso, licença ou sem serviço, fica com isso.\n3. O outro militar recebe uma notificação e tem de carregar em "Aceitar". Só depois a troca vale: cada um passa a ver o serviço do outro, com "Troca com nº …" por baixo.\nPode fazer mais trocas depois de uma. O Comando e o Administrador podem pedir trocas em nome de qualquer militar.'],
    ['Passar gratificado', 'Carregue em "Passar gratificado", escolha o gratificado e o militar que o vai fazer. Depois de ele aceitar, o gratificado deixa de lhe aparecer e passa a aparecer a esse militar.'],
    ['Aprovação pelo Comando', 'Se o militar a quem foi pedida a troca não responde ou a recusou, o Comando ou o Administrador pode carregar em "✔ Aprovar (Comando)" e escrever o motivo (obrigatório). A troca fica aceite e aplicada à escala, como se o militar a tivesse aceitado, e na troca aparece quem a aprovou, quando e porquê. Os dois militares recebem uma notificação. O Comando e o Administrador não podem recusar em nome do militar; para anular uma troca, apagam-na.'],
    ['Trocas deste dia', 'Lista, para todos, as trocas aceites do dia. Os pedidos ainda por aceitar e os recusados só os veem os dois militares, o Comando e o Administrador. Os dois militares, o Comando e o Administrador podem Editar (volta a precisar de ser aceite) ou Apagar (cada um volta ao serviço da escala). Se a escala do dia for gravada de novo, as trocas mantêm-se; se o serviço trocado deixar de existir, a troca fica "A rever".'],
    ['Inserir escala (Comando e Administrador)', '1. Escolha o dia.\n2. Tire a fotografia à escala ou escolha uma fotografia/PDF. Fotografe a folha inteira, direita, com boa luz e sem sombras.\n3. A TURNO lê a escala (pode demorar até 1 minuto) e preenche o formulário.\n4. Confirme TODOS os números com a escala em papel e corrija o que for preciso. A vermelho: números que não pertencem a nenhum militar registado — por baixo aparece "Será… [Usar 382]?" com os militares registados parecidos; carregue no botão para trocar (a TURNO não troca nada sozinha). A amarelo: números lidos com pouca certeza — confirme-os. Se aparecer a caixa vermelha "Número repetido", corrija antes de gravar.\n5. Carregue em "Gravar escala". Todos os que ativaram as notificações recebem o aviso.'],
    ['Alterar uma escala', 'Em "Inserir escala", escolha o dia: se já houver escala gravada, os campos aparecem preenchidos com ela. Altere o que for preciso e carregue em "Gravar escala". A fotografia ou PDF guardado mantém-se, a não ser que carregue outro (que volta a ser lido e preenche os campos). As trocas desse dia mantêm-se.'],
    ['Números repetidos', 'Ao ler a escala, ao alterar um número e ao abrir uma escala já gravada, a TURNO verifica se algum militar está em dois serviços. Se estiver, aparece no passo 3 uma caixa vermelha com o número e os serviços (ex.: "446 — Baixa / Convalescença e Adjunto Cmdt Posto") e esses campos ficam a vermelho; também apanha o mesmo número escrito duas vezes no mesmo serviço. Não contam o Gratificado (serviço a mais) nem o Comandante do Posto. O aviso desaparece quando corrigir. Se gravar com repetidos, a TURNO pergunta "Gravar mesmo assim?".'],
    ['A leitura errou', 'A leitura automática é uma ajuda e pode trocar ou falhar números, sobretudo com fotografias tortas, escuras ou com sombras. Os números de todos os militares devem estar registados na Administração (Nº de ordem): um número não registado aparece sempre a vermelho. O Comandante do Posto fica sempre só com um número: se a leitura encontrar mais números nessa linha, passam para os Inquéritos S.I., a amarelo, com o aviso "Confirme os Inquéritos S.I.". A revisão antes de gravar é obrigatória.']
  ],
  'Fecho de Guias': [
    ['Quem usa', 'Todos os utilizadores, no botão "Fecho de Guias de Patrulha" do menu principal. A guia só existe para os serviços de Patrulha, Patrulha às Ocorrências e Notificações, conforme a escala do dia (já com as trocas aceites). Os outros serviços não têm guia.'],
    ['Fechar a guia', '1. Em "Fecho da Guia", escolha o dia (hoje ou um dia anterior; use as setas ou o calendário).\n2. Aparece o seu serviço e os militares que o fazem consigo.\n3. Escolha a viatura (L-2746, AA-46-VL, L-2119 ou "Outro veículo", que abre um campo para escrever qual).\n4. Escreva os KM Iniciais e os KM Finais. Os KM Iniciais aparecem já preenchidos com os KM Finais da última guia dessa viatura: confirme e altere se for preciso.\n5. Carregue em "Fechar guia".'],
    ['Mais do que uma viatura', 'Se mudaram de viatura durante o serviço, carregue em "+ Acrescentar viatura" e preencha os KM de cada uma. "Remover" tira uma viatura antes de gravar.'],
    ['Quem vê e quem edita', 'Cada serviço tem uma só guia. Fechada por um militar, aparece logo aos colegas do mesmo serviço, que a podem editar ("✏️ Editar"). O Comando e o Administrador também podem. Os restantes militares não a veem. A guia mostra quem a fechou e, se foi editada, quem a alterou e quando.'],
    ['KM', 'Só algarismos. Os KM Finais não podem ser menores do que os KM Iniciais. A app mostra os quilómetros percorridos.'],
    ['Verificação de guias (Comando e Administrador)', 'No separador "Verificação de guias", escolha o dia: aparecem todos os serviços de patrulha desse dia, com a guia fechada (viaturas e KM) ou "Por fechar". Pode fechar ou editar qualquer uma.']
  ],
  'Localização': [
    ['O que é', 'Mapa com a posição, em tempo real, dos militares que ligaram a partilha da localização. Todos os utilizadores da TURNO veem o mapa. Cada ponto mostra o nº de ordem; ao tocar aparece o nome, o serviço de hoje e há quanto tempo foi atualizado. A linha tracejada é o percurso dos últimos 15 minutos visto enquanto tem a página aberta (não é guardado).'],
    ['Partilhar a minha localização', 'Carregue em "📍 Mostrar a minha localização" e autorize a localização. A posição é enviada a cada 15 a 30 segundos. Para parar, carregue em "⏹ Deixar de mostrar": a sua posição é apagada logo. A partilha desliga-se sozinha ao fim de 12 horas.'],
    ['Manter a TURNO aberta', 'Enquanto partilha, a TURNO mantém o ecrã ligado. A posição só é atualizada com a TURNO aberta nesta página: se bloquear o telemóvel ou mudar de aplicação, deixa de atualizar e, ao fim de 10 minutos sem atualizar, deixa de aparecer no mapa. Ao voltar à página, continua sozinha. Leve carregador: o GPS com o ecrã ligado gasta bastante bateria.'],
    ['Modo bolso', 'Põe o ecrã todo preto para gastar menos bateria e evitar toques sem querer; a posição continua a ser enviada. Para sair, mantenha o dedo no ecrã cerca de 2 segundos.'],
    ['Cores', 'Azul: a sua posição. Verde: atualizada há menos de 2 minutos. Cinzento: atualizada há mais de 2 minutos.'],
    ['Dados guardados', 'Só fica guardada a última posição de quem está a partilhar, sem histórico de percursos. Ao desligar, a posição é apagada.']
  ],
  'Alertas do Comando': [
    ['O que é', 'Mensagens urgentes do Comando para todos os militares. Quando o Comando envia um alerta, aparece a notificação "🔴 ALERTA" com o assunto. Ao tocar, abre o alerta com o texto completo e as fotografias.'],
    ['Faixa vermelha', 'Enquanto tiver um alerta por ler, aparece no topo do menu da TURNO uma faixa vermelha. Toque nela, leia o alerta e carregue em "Tomei conhecimento". Assim, mesmo quem não tem as notificações ativas vê o alerta.'],
    ['Tomei conhecimento', 'Cada alerta tem o botão "Tomei conhecimento". O Comando e o Administrador veem a quantos militares foi enviado, quem já leu (com dia e hora) e quem ainda não leu.'],
    ['Enviar um alerta (Comando e Administrador)', 'Carregue em "+ Novo alerta", escreva o Assunto (aparece na notificação) e o Texto, e junte até 3 fotografias se quiser. Em "Enviar a", o interruptor "Todos" liga ou desliga todos de uma vez e cada militar tem o seu interruptor (com pesquisa por nome ou número); ao abrir estão todos ligados. Os Administradores recebem sempre. Quem estiver desligado não recebe o alerta nem o vê no histórico. Antes de enviar, a TURNO pede confirmação com o número de militares.'],
    ['5 dias', 'Os alertas ficam no histórico durante 5 dias e depois são apagados para sempre, com as fotografias. O Comando e o Administrador podem apagar um alerta antes disso (por exemplo, enviado por engano).'],
    ['Notificação no telemóvel', 'Só recebe a notificação quem ativou as notificações na TURNO. No Android e no computador o alerta fica no ecrã até ser tocado e vibra mais tempo; no iPhone aparece como as outras notificações. A cor da notificação é decidida pelo telemóvel.']
  ],
  'Registo de Autos': [
    ['O que é', 'Registo dos Autos de Contraordenação elaborados por cada militar. Cada militar tem um Modelo B por dia ("Relação dos autos elaborados no dia"), onde vai juntando os autos ao longo do dia, e pode gerar o PDF do Modelo B para imprimir.'],
    ['Dia do Modelo B', 'Ao abrir aparece o Modelo B de hoje. Para outro dia, mude o Dia, o Mês ou o Ano no topo. O botão "Mudar o dia deste Modelo B" passa todos os autos para outro dia (só pode haver um Modelo B por dia).'],
    ['Acrescentar um auto', 'Carregue em "+ Acrescentar auto". Pode fotografar o auto inteiro (ou escolher a fotografia da galeria): a TURNO lê o nº do auto nos 3 sítios onde aparece (canto superior direito, Referência MB e Código do Auto), o nome do arguido e o campo "Código" (1.º algarismo 1 = Leve, 2 = Grave, 3 = Muito Grave). O que é lido fica a amarelo: confirme sempre e corrija se for preciso. O nome e o código são escritos à mão no auto, por isso a leitura falha mais vezes.'],
    ['Nº do auto', 'Tem sempre 9 algarismos e aparece como no auto (ex.: 2 25251604). Não é possível guardar dois autos com o mesmo número: a TURNO diz quem já o registou e em que dia.'],
    ['Legislação abrangida', 'Escolha uma opção em cada grupo: Diploma (C.E., Leg. Regul., Leg. Comple.), Gravidade (Leve, Grave, Muito Grave) e Matéria (Cinto, Seguro, Telem., Álcool, Ilum., Inf. pneus, Estac. e paragem, IPO, Outras, Desob. sinal paragem). Toque outra vez para desmarcar. Ao escolher IPO, ficam marcados também Leg. Regul. e Leve (pode alterar).'],
    ['Nome do infractor', 'Vem da leitura do auto ou da carta de condução portuguesa (botões "Ler carta de condução" ou "Carta da galeria"), só com o primeiro nome e o último apelido. Pode sempre escrever ou corrigir à mão.'],
    ['Outros campos', 'Doc. em anexo: escreva o documento. Dinheiro em anexo: só o valor em euros (ex.: 60 ou 60,50). Nº autuante: vem com o seu nº de ordem; pode escolher o nº de ordem de outro militar. O Nº ID (SIIOP T) e as assinaturas ficam em branco no PDF, para preencher à mão.'],
    ['Alterar ou apagar', 'Quem registou o auto pode alterá-lo ou apagá-lo durante 12 horas. Depois disso, só o Comando ou o Administrador o pode alterar ou eliminar, sempre com motivo obrigatório; fica registado quem foi, quando, o que mudou e o motivo, e um auto eliminado continua no histórico marcado como Eliminado.'],
    ['Modelos B', 'Em baixo estão os seus Modelos B; toque num para o abrir. O Comando e o Administrador podem ver os Modelos B de todos os militares.'],
    ['Histórico de Autos Elaborados', 'Só para a Secretaria, o Comando e o Administrador. Escolha o ano e o mês: aparece uma linha por auto, com o dia, o nº de ordem e o nome do militar e todos os dados do Modelo B, os totais (autos por diploma, gravidade, matéria e militar, e o dinheiro em anexo) e o botão "PDF da listagem". Pode procurar por militar, nº do auto ou nome do infrator. Ficam guardados o ano atual e o ano anterior.'],
    ['Leitura das fotografias', 'É feita no próprio telemóvel, com o mesmo leitor das Fichas; as fotografias não são enviadas nem guardadas. Na primeira leitura pode ser preciso internet para preparar o leitor.']
  ],
  'INFOCEST': [
    ['Ler o documento', 'Fotografe a frente e o verso do documento (no passaporte basta a página da fotografia). A app lê o código MRZ e preenche nome, data de nascimento, nacionalidade, n.º e tipo de documento. Filiação e morada preenchem-se à mão.'],
    ['Verificar', 'Os erros ficam a vermelho e os avisos a amarelo. Toque numa linha da lista para ir diretamente ao campo.'],
    ['Emitir e enviar', 'Carregue em "Emitir PDF". Envie o PDF para os dois destinatários: use "Abrir email com destinatários" (anexe o PDF) ou, no telemóvel, "Partilhar / Enviar".'],
    ['Entidade e contactos', 'A entidade, o telefone e o email da unidade podem ficar guardados no aparelho com a opção "Lembrar".']
  ]
};
const MODULOS = Object.keys(AJUDA);
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let tab = 'TURNO';

function abrir(inicio) {
  tab = inicio || tab;
  $('#m-ajuda').hidden = false;
  desenhar();
}
function fechar() { $('#m-ajuda').hidden = true; }

function desenhar() {
  $('#aj-tabs').innerHTML = MODULOS.map(m => `<button type="button" class="aj-tab${m === tab ? ' on' : ''}" data-t="${esc(m)}">${esc(m)}</button>`).join('') +
    `<button type="button" class="aj-tab tk${tab === 'ticket' ? ' on' : ''}" data-t="ticket">🎫 Abrir ticket</button>`;
  const c = $('#aj-corpo');
  if (tab !== 'ticket') {
    c.innerHTML = AJUDA[tab].map(([t, x]) => `<details class="aj-top"><summary>${esc(t)}</summary><p>${esc(x)}</p></details>`).join('') +
      `<div class="aj-nao"><span>Não encontrou a resposta?</span><button type="button" class="btn" data-tk="${esc(tab)}">🎫 Abrir ticket</button></div>`;
    return;
  }
  c.innerHTML = `<form id="f-ticket" class="aj-tk" novalidate>
    <p class="dica" style="margin-top:0">Descreva o problema ou a sugestão. O ticket é enviado por email ao administrador da TURNO, com o seu número, para poder ser contactado.</p>
    <label class="campo">Aplicação
      <select id="tk-mod">${MODULOS.map(m => `<option${m === ajModulo ? ' selected' : ''}>${esc(m)}</option>`).join('')}<option${ajModulo === 'Outro' ? ' selected' : ''}>Outro</option></select></label>
    <label class="campo">Assunto *<input id="tk-ass" maxlength="150" placeholder="Ex.: Não consigo ler o documento" required></label>
    <label class="campo">Descrição *<textarea id="tk-desc" rows="6" maxlength="4000" placeholder="O que estava a fazer, o que aconteceu e o que esperava que acontecesse." required></textarea></label>
    <p class="msg" id="tk-msg"></p>
    <button type="submit" class="btn largo" id="tk-env">Enviar ticket</button>
  </form>`;
  $('#f-ticket').onsubmit = enviar;
}
let ajModulo = 'TURNO';

async function enviar(e) {
  e.preventDefault();
  const msg = (t, tipo) => { const m = $('#tk-msg'); m.textContent = t; m.className = 'msg ' + (tipo || ''); };
  const d = { modulo: $('#tk-mod').value, assunto: $('#tk-ass').value.trim(), descricao: $('#tk-desc').value.trim(),
    aparelho: (navigator.userAgent || '').slice(0, 280) };
  if (d.assunto.length < 3) return msg('Escreva o assunto.', 'erro');
  if (d.descricao.length < 10) return msg('Descreva o problema (pelo menos 10 caracteres).', 'erro');
  if (navigator.onLine === false) return msg('Sem internet: o ticket só pode ser enviado com rede.', 'erro');
  const b = $('#tk-env'); b.disabled = true; msg('A enviar…');
  try {
    await window.TURNO_chamar('ticket', d);
    $('#aj-corpo').innerHTML = `<div class="aj-ok"><b>✔ Ticket enviado.</b><p>Obrigado. O administrador recebeu o seu pedido por email e pode responder-lhe para o email associado ao seu número.</p>
      <button type="button" class="btn sec" data-fim="1">Fechar</button></div>`;
  } catch (er) { msg(er.message, 'erro'); b.disabled = false; }
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-t]');
  if (t && t.closest('#aj-tabs')) { tab = t.dataset.t; if (tab !== 'ticket') ajModulo = tab; desenhar(); return; }
  const tk = e.target.closest('[data-tk]');
  if (tk) { ajModulo = tk.dataset.tk; tab = 'ticket'; desenhar(); return; }
  if (e.target.closest('[data-fim]') || e.target.closest('#aj-fechar')) fechar();
  if (e.target.id === 'm-ajuda') fechar();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#m-ajuda').hidden) fechar(); });
window.TURNO_ajuda = abrir;
})();
