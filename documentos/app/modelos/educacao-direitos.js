/* Central de Documentos — categorias Educação (5) e Direitos e família (6).
   Educação: ProUni, Fies e cotas têm formulários e regras próprias do MEC e das
   instituições. Estes modelos são apoio escrito, não substituem a inscrição oficial. */
(function (w) {
  'use strict';
  var R = w.PJA_MODELOS = w.PJA_MODELOS || [];
  var REVISAO_DATA = '2026-12-22';
  var L7115 = { nome: 'Lei nº 7.115/1983 (prova documental de declaração escrita)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7115.htm' };
  var PROUNI = { nome: 'Lei nº 11.096/2005 (ProUni)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11096.htm' };
  var FIES = { nome: 'Lei nº 10.260/2001 (Fies)', url: 'https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10260.htm' };
  var COTAS = { nome: 'Lei nº 12.711/2012 (reserva de vagas, cotas)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12711.htm' };
  var MEC = { nome: 'Ministério da Educação (MEC): programas e editais', url: 'https://www.gov.br/mec/pt-br' };
  var CPC98 = { nome: 'Código de Processo Civil, arts. 98 e 99 §3º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm' };
  var CC = { nome: 'Código Civil (Lei nº 10.406/2002)', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm' };
  var LRP = { nome: 'Lei nº 13.726/2018 (reconhecimento de firma e autenticação)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13726.htm' };
  var FIM = 'Modelo gratuito de texto. Não é certidão nem documento oficial. Não substitui o formulário, o edital nem a comprovação exigida pela instituição.';

  // ---------- EDUCAÇÃO ----------
  R.push({
    slug: 'declaracao-de-ausencia-de-renda-para-prouni',
    titulo: 'DECLARAÇÃO DE AUSÊNCIA DE RENDA PARA PROUNI',
    nome: 'Declaração de ausência de renda para ProUni',
    categoria: 'educacao',
    resumo: 'Modelo gratuito para declarar ausência de renda no pedido de bolsa do ProUni. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Apoio escrito para explicar, na inscrição do ProUni, que a pessoa e a família não têm renda de nenhum tipo.',
    quemDeclara: 'O candidato e, quando for o caso, os integrantes da família que moram com ele e não têm renda.',
    quandoPedem: 'Quando o edital do ProUni ou a instituição pede a comprovação da renda familiar e não há documento formal que a comprove.',
    comoPreencher: [
      'Informe quem mora com você e como a família se mantém.',
      'Consulte o edital da bolsa. Ele diz quais documentos são aceitos e quais declarações são exigidas.',
      'Não declare ausência de renda se qualquer pessoa da família recebe algum valor.'
    ],
    complementares: [
      'Documento de identidade e CPF.',
      'Comprovante de residência.',
      'Declaração de composição familiar, quando o edital exigir.',
      'Documentos definidos no edital do ProUni.'
    ],
    faq: [
      { p: 'Essa declaração garante a bolsa do ProUni?', r: 'Não. A concessão depende da análise da inscrição, das regras do edital e da comprovação pedida pela instituição.' },
      { p: 'Preciso declarar a renda de todas as pessoas da casa?', r: 'Sim, quando o edital pedir a renda familiar. A regra exata está no edital do ano.' }
    ],
    referencias: [PROUNI, MEC, L7115],
    relacionados: ['declaracao-de-renda-informal-para-prouni-e-fies', 'declaracao-de-composicao-familiar-para-cotas', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'quem_mora', label: 'Quem mora com você', tipo: 'textarea', obrigatorio: true, ajuda: 'Nome e parentesco de cada pessoa. Inclua você.' },
      { id: 'como_mantem', label: 'Como a família se mantém', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: com a ajuda de parentes que não moram na casa.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', candidato(a) à bolsa do Programa Universidade para Todos (ProUni), declaro, sob as penas da lei, que eu e as pessoas que moram comigo não possuímos nenhuma renda de qualquer natureza.',
        'Moram comigo: ' + h.c('quem_mora') + '.',
        'Nossa família se mantém da seguinte forma: ' + h.c('como_mantem') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar com o edital vigente do ProUni a exigência de declaração de renda familiar e a regra de renda per capita. Não foi possível confirmar regras do edital nesta conferência.' }
  });

  R.push({
    slug: 'declaracao-de-renda-informal-para-prouni-e-fies',
    titulo: 'DECLARAÇÃO DE RENDA INFORMAL PARA PROUNI E FIES',
    nome: 'Declaração de renda informal para ProUni e Fies',
    categoria: 'educacao',
    resumo: 'Modelo gratuito para declarar renda informal (bicos, vendas, ajudas) na inscrição do ProUni ou do Fies. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra a renda que não tem comprovante formal, como bicos e vendas, para a inscrição em ProUni ou Fies.',
    quemDeclara: 'O candidato e os integrantes da família que têm renda informal.',
    quandoPedem: 'Quando o edital ou a instituição pede a renda familiar e parte dela não tem comprovante formal.',
    comoPreencher: [
      'Descreva a atividade que gera a renda e quem a exerce.',
      'Informe uma média mensal aproximada.',
      'Guarde recibos, extratos ou mensagens que mostrem os pagamentos, caso o edital aceite.'
    ],
    complementares: [
      'Extratos bancários dos últimos meses.',
      'Recibos ou comprovantes de pagamento.',
      'Documentos exigidos pelo edital do ProUni ou do Fies.'
    ],
    faq: [
      { p: 'Renda informal é aceita no ProUni e no Fies?', r: 'Depende do edital do ano. Alguns aceitam declaração com a renda; outros pedem comprovantes específicos. Confira o edital e a instituição.' },
      { p: 'A declaração substitui o comprovante formal?', r: 'Só quando o edital disser que sim. Em regra, é um complemento.' }
    ],
    referencias: [PROUNI, FIES, MEC, L7115],
    relacionados: ['declaracao-de-ausencia-de-renda-para-prouni', 'declaracao-de-trabalho-informal', 'declaracao-de-renda-variavel'],
    campos: [
      { id: 'quem_trabalha', label: 'Quem na família tem a renda informal', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'atividade', label: 'Atividade que gera a renda', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: faxinas, vendas de roupas pela internet, entregas.' },
      { id: 'media', label: 'Renda média mensal aproximada', tipo: 'moeda', obrigatorio: true }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, para fins de inscrição no processo seletivo de ' + 'bolsa de estudo ou financiamento (ProUni ou Fies), que ' + h.c('quem_trabalha') + ' tem renda informal, proveniente de: ' + h.c('atividade') + '.',
        'A renda média mensal aproximada é de ' + h.moeda('media') + ', podendo variar.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a regra de renda do ProUni (Lei 11.096/2005) e do Fies (Lei 10.260/2001) no edital vigente. O texto não promete aceitação.' }
  });

  R.push({
    slug: 'declaracao-de-composicao-familiar-para-cotas',
    titulo: 'DECLARAÇÃO DE COMPOSIÇÃO FAMILIAR PARA COTAS',
    nome: 'Declaração de composição familiar para cotas',
    categoria: 'educacao',
    resumo: 'Modelo gratuito para declarar a composição da família na inscrição em cotas de vagas de ensino. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra quem compõe a família e como ela é formada, para a inscrição em reserva de vagas (cotas) em instituições de ensino.',
    quemDeclara: 'O candidato, ou o responsável pela família, que conhece a composição.',
    quandoPedem: 'Quando o edital de cotas pede a composição familiar e a renda por pessoa.',
    comoPreencher: [
      'Liste todas as pessoas que moram na casa, com nome, parentesco e idade.',
      'Informe a renda familiar total, se o edital pedir.',
      'Confira a regra do edital, pois a definição de família varia.'
    ],
    complementares: [
      'Documentos de identidade de todos os listados.',
      'Certidões de nascimento e de casamento, quando o edital pedir.',
      'Comprovantes de renda, conforme o edital.'
    ],
    faq: [
      { p: 'A definição de família é a mesma em todos os editais?', r: 'Não. Cada instituição define o que conta como família e como a renda é medida. Use o edital como guia.' },
      { p: 'Preciso informar pessoas que não moram comigo?', r: 'Em regra, não. A composição considera quem mora na casa, salvo se o edital disser o contrário.' }
    ],
    referencias: [COTAS, MEC, L7115],
    relacionados: ['declaracao-de-composicao-familiar', 'declaracao-de-ausencia-de-renda-para-prouni', 'declaracao-de-dependencia-financeira-do-estudante'],
    campos: [
      { id: 'membros', label: 'Pessoas que moram com você', tipo: 'textarea', obrigatorio: true, ajuda: 'Uma pessoa por linha: nome, parentesco e idade. Inclua você.' },
      { id: 'renda_familiar', label: 'Renda familiar total por mês', tipo: 'moeda', obrigatorio: false, ajuda: 'Opcional. Preencha se o edital pedir.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que a minha família é composta pelas seguintes pessoas, que moram na mesma residência: ' + h.c('membros') + '.',
        h.opc('renda_familiar', function (x) { return 'A renda familiar total declarada é de ' + x + ' por mês.'; }),
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar o uso da Lei 12.711/2012 e a remissão ao edital, em vez de definição própria de família.' }
  });

  R.push({
    slug: 'declaracao-de-dependencia-financeira-do-estudante',
    titulo: 'DECLARAÇÃO DE DEPENDÊNCIA FINANCEIRA DO ESTUDANTE',
    nome: 'Declaração de dependência financeira do estudante',
    categoria: 'educacao',
    resumo: 'Modelo gratuito para declarar que o estudante depende financeiramente de um responsável. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que o estudante depende do sustento de um responsável, para pedidos de bolsa, financiamento ou matrícula.',
    quemDeclara: 'O responsável financeiro pelo estudante.',
    quandoPedem: 'Em pedidos de bolsa, de financiamento e em análises de renda em que o estudante não tem renda própria.',
    comoPreencher: [
      'Informe o nome do estudante, o curso ou a instituição e o nome do responsável.',
      'Descreva como o responsável sustenta o estudante: moradia, alimentação, mensalidade, transporte.',
      'Confira se a informação é verdadeira e atual.'
    ],
    complementares: [
      'Documento de identidade do estudante e do responsável.',
      'Comprovantes das despesas pagas pelo responsável.',
      'Certidão de nascimento, se o estudante for menor de idade.'
    ],
    faq: [
      { p: 'Estudante maior de idade pode ser dependente?', r: 'Pode, se depender financeiramente de alguém. A análise depende do edital ou do programa.' },
      { p: 'Esta declaração substitui a declaração de imposto de renda?', r: 'Não. Ela é apenas um registro escrito da dependência financeira.' }
    ],
    referencias: [L7115, CC, MEC],
    relacionados: ['declaracao-de-dependencia-economica', 'declaracao-de-auxilio-financeiro-de-terceiros-para-estudantes', 'declaracao-de-composicao-familiar-para-cotas'],
    campos: [
      { id: 'estudante', label: 'Nome do estudante', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'instituicao', label: 'Curso ou instituição de ensino', tipo: 'texto', obrigatorio: true, max: 160 },
      { id: 'responsavel', label: 'Nome do responsável financeiro', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'despesas', label: 'Como o responsável sustenta o estudante', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: pago a moradia, a alimentação e a mensalidade.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('responsavel') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que sou responsável financeiro por ' + h.c('estudante') + ', matriculado(a) em ' + h.c('instituicao') + ', e que ele(a) depende de mim economicamente.',
        'Custeio: ' + h.c('despesas') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    assinantes: [{ rotulo: 'Assinatura do responsável financeiro', nome: 'nome', doc: 'cpf' }],
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o texto trata "nome" como responsável financeiro. O campo "Seu nome" é o do responsável. Confirmar o uso do art. 1.694 do CC para o caso de menores.' }
  });

  R.push({
    slug: 'declaracao-de-auxilio-financeiro-de-terceiros-para-estudantes',
    titulo: 'DECLARAÇÃO DE AUXÍLIO FINANCEIRO DE TERCEIROS PARA ESTUDANTES',
    nome: 'Declaração de auxílio financeiro de terceiros para estudantes',
    categoria: 'educacao',
    resumo: 'Modelo gratuito para estudantes declararem a ajuda financeira que recebem de familiares ou amigos para estudar. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra a ajuda financeira que o estudante recebe de outra pessoa para custear os estudos, como mensalidade, material ou transporte.',
    quemDeclara: 'O estudante que recebe a ajuda. Quem ajuda pode assinar, se a instituição pedir.',
    quandoPedem: 'Em pedidos de bolsa, de financiamento e em análises de renda em que o estudante recebe ajuda de terceiros.',
    comoPreencher: [
      'Informe quem ajuda, o valor e a frequência.',
      'Escolha para que a ajuda é usada: mensalidade, material, transporte ou alimentação.',
      'Descreva desde quando a ajuda acontece.'
    ],
    complementares: [
      'Comprovantes de transferências ou pagamentos feitos a você ou à instituição.',
      'Declaração de quem ajuda, se a instituição pedir.'
    ],
    faq: [
      { p: 'Ajuda de familiar para estudar conta como renda?', r: 'Depende do programa e do edital. O modelo registra o valor e a frequência, sem interpretar o efeito na análise.' },
      { p: 'E se a ajuda for pontual?', r: 'Informe a frequência como eventual ou irregular. Não omita a ajuda, porque o edital pode pedir.' }
    ],
    referencias: [MEC, L7115],
    relacionados: ['declaracao-de-dependencia-financeira-do-estudante', 'declaracao-de-auxilio-financeiro-de-terceiros', 'declaracao-de-renda-informal-para-prouni-e-fies'],
    campos: [
      { id: 'quem_ajuda', label: 'Nome de quem ajuda', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'finalidade', label: 'Para que a ajuda é usada', tipo: 'select', obrigatorio: true, opcoes: ['Mensalidade', 'Material escolar', 'Transporte', 'Alimentação', 'Outra'] },
      { id: 'valor', label: 'Valor recebido por mês', tipo: 'moeda', obrigatorio: true },
      { id: 'frequencia', label: 'Com que frequência recebe', tipo: 'select', obrigatorio: true, opcoes: ['Mensal', 'Eventual', 'Irregular'] }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que recebo de ' + h.c('quem_ajuda') + ' ajuda financeira no valor médio de ' + h.moeda('valor') + ', com frequência ' + h.c('frequencia').toLowerCase() + ', destinada a ' + h.c('finalidade').toLowerCase() + ' dos meus estudos.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não trata a ajuda como renda nem como isenção. Confirmar a referência a editais do MEC.' }
  });

  // ---------- DIREITOS E FAMÍLIA ----------
  R.push({
    slug: 'declaracao-de-hipossuficiencia-economica',
    titulo: 'DECLARAÇÃO DE HIPOSSUFICIÊNCIA ECONÔMICA',
    nome: 'Declaração de hipossuficiência econômica',
    categoria: 'direitos',
    resumo: 'Modelo gratuito para declarar que você não tem condições de pagar custas e despesas da Justiça sem prejuízo do sustento. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Declara a insuficiência de recursos para pedir a gratuidade da justiça, conforme o Código de Processo Civil. A declaração de pessoa natural é presumida verdadeira, mas pode ser contestada.',
    quemDeclara: 'A pessoa natural (pessoa física) que não tem recursos para pagar custas e despesas do processo.',
    quandoPedem: 'Ao pedir gratuidade da justiça em um processo judicial, junto com a petição inicial ou em outro momento indicado pelo juiz.',
    comoPreencher: [
      'Descreva sua situação: renda, despesas e quem depende de você.',
      'Seja honesto: a declaração pode ser questionada e, se for falsa, há consequências.',
      'Leve o documento ao advogado ou à Defensoria Pública, que costumam orientar o pedido.'
    ],
    complementares: [
      'Comprovantes de renda e de despesas.',
      'Documento de identidade e CPF.',
      'Comprovante de residência.'
    ],
    faq: [
      { p: 'A declaração garante a gratuidade da justiça?', r: 'Não. O juiz analisa o pedido. Pela regra do Código de Processo Civil, a declaração de pessoa natural presume-se verdadeira, mas pode ser questionada.' },
      { p: 'Quem tem advogado ainda pode pedir?', r: 'Sim, se cumprir a condição de insuficiência de recursos. Para o caso concreto, procure orientação jurídica.' }
    ],
    referencias: [CPC98, L7115],
    relacionados: ['declaracao-de-ausencia-de-renda', 'declaracao-de-composicao-familiar', 'autorizacao-simples'],
    campos: [
      { id: 'situacao', label: 'Explique sua situação financeira', tipo: 'textarea', obrigatorio: true, ajuda: 'Renda, despesas e quem depende de você. Seja específico.' },
      { id: 'renda_familiar', label: 'Renda familiar mensal', tipo: 'moeda', obrigatorio: true }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, para os efeitos do artigo 98 do Código de Processo Civil, que não tenho condições de arcar com as custas e as despesas do processo sem prejuízo do meu sustento e da minha família.',
        'Minha renda familiar mensal é de ' + h.moeda('renda_familiar') + '. Sobre a minha situação: ' + h.c('situacao') + '.',
        'A declaração é feita sob as penas da lei, e as informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar o texto do art. 98 CPC (caput verificado; demais parágrafos não). Confirmar se o modelo deve citar o art. 99 §3º (verificado: presunção de veracidade para pessoa natural). Confirmar se o campo de renda deve existir.' }
  });

  R.push({
    slug: 'declaracao-de-uniao-estavel',
    titulo: 'DECLARAÇÃO DE UNIÃO ESTÁVEL',
    nome: 'Declaração de união estável',
    categoria: 'direitos',
    resumo: 'Modelo gratuito para declarar que você convive em união estável. Preencha online e baixe em PDF ou Word. Para validade plena, leia as orientações antes de usar.',
    finalidade: 'Registra por escrito a convivência pública, contínua e duradoura, com o objetivo de constituir família. A união estável é reconhecida pela lei, mas a prova depende do caso.',
    quemDeclara: 'Os dois companheiros, que convivem como se fossem casados.',
    quandoPedem: 'Em cadastros, pedidos de benefício, matrículas e situações em que o órgão ou a instituição precisa saber a convivência do casal.',
    comoPreencher: [
      'Informe o nome do companheiro e desde quando vocês vivem juntos.',
      'Informe o endereço onde moram.',
      'Confira se a declaração corresponde à realidade. Declarar união estável inexistente é falsidade.'
    ],
    complementares: [
      'Escritura pública de união estável, feita em cartório, quando existir.',
      'Comprovante de residência em nome de um dos companheiros.',
      'Documentos de identidade de ambos.'
    ],
    faq: [
      { p: 'Essa declaração vale como escritura de união estável?', r: 'Não. A escritura pública é feita em cartório. A declaração é um registro escrito que pode servir de apoio, mas não substitui a escritura.' },
      { p: 'Preciso de testemunhas?', r: 'Não há regra única. Alguns órgãos pedem testemunhas ou outros documentos. Confirme antes de usar.' }
    ],
    referencias: [CC, L7115],
    relacionados: ['declaracao-de-separacao-de-fato', 'declaracao-de-estado-civil', 'declaracao-de-coabitacao'],
    campos: [
      { id: 'companheiro', label: 'Nome do companheiro(a)', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'inicio', label: 'Desde quando convivem', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: março de 2019', max: 40 },
      { id: 'endereco', label: 'Endereço onde moram juntos', tipo: 'textarea', obrigatorio: true }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que convivo em união estável com ' + h.c('companheiro') + ', de forma pública, contínua e duradoura, com o objetivo de constituir família, desde ' + h.c('inicio') + '.',
        'Residimos juntos no endereço: ' + h.c('endereco') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    assinantes: [
      { rotulo: 'Assinatura do(a) declarante', nome: 'nome', doc: 'cpf' },
      { rotulo: 'Assinatura do(a) companheiro(a)', nome: 'companheiro' }
    ],
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar os arts. 1.723 e seguintes do CC. Confirmar a necessidade de orientação sobre escritura pública e o alerta contra uso para fins fraudulentos.' }
  });

  R.push({
    slug: 'declaracao-de-estado-civil',
    titulo: 'DECLARAÇÃO DE ESTADO CIVIL',
    nome: 'Declaração de estado civil',
    categoria: 'direitos',
    resumo: 'Modelo gratuito para declarar seu estado civil atual: solteiro, casado, divorciado, viúvo ou outro. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra por escrito o estado civil atual da pessoa. Não substitui a certidão emitida pelo cartório, que é o documento de prova do estado civil.',
    quemDeclara: 'A própria pessoa, sobre o próprio estado civil.',
    quandoPedem: 'Em cadastros, formulários e pedidos em que a pessoa precisa informar o estado civil.',
    comoPreencher: [
      'Escolha o estado civil atual.',
      'Se for casado ou tiver tido casamento, informe o nome do cônjuge.',
      'Use a certidão do cartório quando o órgão pedir prova formal.'
    ],
    complementares: [
      'Certidão de casamento, quando o órgão pedir (emitida pelo cartório).',
      'Certidão de óbito do cônjuge, se viúvo.',
      'Documento de identidade com CPF.'
    ],
    faq: [
      { p: 'Esta declaração serve como certidão de casamento?', r: 'Não. A certidão é emitida pelo cartório de registro civil. Esta declaração é só um registro escrito feito pela própria pessoa.' },
      { p: 'Se eu estiver separado de fato, qual estado civil escolho?', r: 'Estado civil é casado enquanto não houver divórcio. Para a separação de fato, use o modelo específico.' }
    ],
    referencias: [CC, LRP],
    relacionados: ['declaracao-de-separacao-de-fato', 'declaracao-de-uniao-estavel', 'declaracao-de-coabitacao'],
    campos: [
      { id: 'estado', label: 'Seu estado civil', tipo: 'select', obrigatorio: true, opcoes: ['Solteiro(a)', 'Casado(a)', 'Divorciado(a)', 'Viúvo(a)', 'Separado(a) judicialmente', 'Em união estável'] },
      { id: 'conjuge', label: 'Nome do(a) cônjuge ou companheiro(a)', tipo: 'texto', obrigatorio: false, ajuda: 'Opcional. Preencha se for casado, divorciado, viúvo ou em união estável.', max: 120 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que sou ' + h.c('estado').toLowerCase() + '.',
        h.opc('conjuge', function (x) { return 'Meu(minha) cônjuge ou companheiro(a) é ' + x + '.'; }),
        'Esta declaração não substitui a certidão emitida pelo cartório de registro civil. As informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não simula certidão. Confirmar a orientação sobre separação de fato e judicial.' }
  });

  R.push({
    slug: 'declaracao-de-coabitacao',
    titulo: 'DECLARAÇÃO DE COABITAÇÃO',
    nome: 'Declaração de coabitação',
    categoria: 'direitos',
    resumo: 'Modelo gratuito para declarar que você mora na mesma casa com outras pessoas. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que duas ou mais pessoas moram juntas no mesmo endereço, sem definir o tipo de relação entre elas.',
    quemDeclara: 'Um dos moradores, ou todos, que vivem no mesmo endereço.',
    quandoPedem: 'Em cadastros, pedidos de benefício, análises de moradia e situações em que a convivência no mesmo endereço precisa ser informada.',
    comoPreencher: [
      'Liste as pessoas que moram no mesmo endereço, com nome e relação com você.',
      'Informe desde quando vocês moram juntos.',
      'Não use para declarar união estável ou casamento: para isso há modelos próprios.'
    ],
    complementares: [
      'Comprovante de residência em nome de um dos moradores.',
      'Documentos de identidade de todos os listados.'
    ],
    faq: [
      { p: 'Coabitação é o mesmo que união estável?', r: 'Não. Morar junto não prova união estável. A relação entre os moradores deve ser declarada no modelo específico, se for o caso.' },
      { p: 'Essa declaração substitui o comprovante de residência?', r: 'Não. É um complemento escrito, e o órgão pode pedir o comprovante.' }
    ],
    referencias: [LRP, L7115],
    relacionados: ['declaracao-de-residencia', 'declaracao-de-composicao-familiar', 'declaracao-de-uniao-estavel'],
    campos: [
      { id: 'moradores', label: 'Quem mora com você no endereço', tipo: 'textarea', obrigatorio: true, ajuda: 'Nome e relação com você. Uma pessoa por linha.' },
      { id: 'endereco', label: 'Endereço', tipo: 'textarea', obrigatorio: true },
      { id: 'desde', label: 'Desde quando moram juntos', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: janeiro de 2024', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que resido no endereço ' + h.c('endereco') + ', juntamente com as seguintes pessoas: ' + h.c('moradores') + '.',
        'Declaro que moramos juntos desde ' + h.c('desde') + ', e que as informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que a coabitação é tratada apenas como fato de moradia, sem efeito sobre união estável.' }
  });

  R.push({
    slug: 'autorizacao-simples',
    titulo: 'AUTORIZAÇÃO SIMPLES',
    nome: 'Autorização simples',
    categoria: 'direitos',
    resumo: 'Modelo gratuito de autorização simples para outra pessoa agir em um assunto específico, como retirar um documento. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Permite que uma pessoa autorize outra a fazer uma coisa específica em seu nome, sem poderes amplos. Para atos mais complexos, use a procuração.',
    quemDeclara: 'A pessoa que dá a autorização, com o CPF e a assinatura dela.',
    quandoPedem: 'Quando alguém precisa buscar um documento, uma encomenda ou fazer um pedido em nome de outra pessoa, para uma situação pontual.',
    comoPreencher: [
      'Informe quem está autorizado e o CPF dele.',
      'Descreva exatamente o que essa pessoa pode fazer.',
      'Informe a validade, se quiser. Sem prazo, vale até a revogação.'
    ],
    complementares: [
      'Documento de identidade de quem autoriza e de quem recebe a autorização.',
      'Cópia do documento que será retirado, quando for o caso.'
    ],
    faq: [
      { p: 'Autorização simples é a mesma coisa que procuração?', r: 'Não. A autorização serve para um ato específico. A procuração dá poderes mais amplos e tem regras próprias, como forma e prazo.' },
      { p: 'Preciso de firma reconhecida?', r: 'Depende de quem vai receber a autorização. Órgãos públicos muitas vezes dispensam o reconhecimento pela Lei nº 13.726/2018. Terceiros podem pedi-lo.' }
    ],
    referencias: [LRP, CC],
    relacionados: ['procuracao-particular-simples', 'declaracao-de-hipossuficiencia-economica', 'declaracao-de-coabitacao'],
    campos: [
      { id: 'autorizado', label: 'Nome de quem está autorizado', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'cpf_autorizado', label: 'CPF de quem está autorizado', tipo: 'cpf', obrigatorio: true },
      { id: 'finalidade', label: 'O que a pessoa está autorizada a fazer', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: retirar a encomenda de número 123 nos Correios.' },
      { id: 'validade', label: 'Validade da autorização', tipo: 'texto', obrigatorio: false, ajuda: 'Opcional. Ex.: até 31/03/2027.', max: 60 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', autorizo ' + h.c('autorizado') + ', inscrito(a) no CPF nº ' + h.c('cpf_autorizado') + ', a: ' + h.c('finalidade') + '.',
        h.opc('validade', function (x) { return 'Esta autorização vale até ' + x + '.'; }),
        'A autorização se limita ao ato descrito acima e não dá poderes para outros assuntos.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.'
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a distinção com procuração (CC arts. 653 e 654) e a redação sobre limite da autorização.' }
  });

  R.push({
    slug: 'procuracao-particular-simples',
    titulo: 'PROCURAÇÃO PARTICULAR SIMPLES',
    nome: 'Procuração particular simples',
    categoria: 'direitos',
    resumo: 'Modelo gratuito de procuração particular simples, com poderes delimitados e validade. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Dá a outra pessoa poderes específicos para agir em seu nome, em atos delimitados. É um instrumento particular, feito sem cartório.',
    quemDeclara: 'A pessoa que outorga (dá) os poderes, com assinatura própria.',
    quandoPedem: 'Quando alguém precisa agir em nome de outra pessoa, por tempo ou ato definido, e não há cartório disponível ou o caso não exige escritura.',
    comoPreencher: [
      'Informe os dados completos de quem dá os poderes e de quem recebe.',
      'Descreva os poderes com precisão. Poderes amplos ou "para todos os fins" devem ser feitos por procuração pública, em cartório.',
      'Informe a validade. Sem prazo, a procuração vale até ser revogada.'
    ],
    complementares: [
      'Documentos de identidade de quem outorga e de quem recebe os poderes.',
      'Documentos específicos do ato, quando o órgão ou a instituição pedir.',
      'Firma reconhecida, quando a instituição exigir.'
    ],
    faq: [
      { p: 'Procuração particular vale em qualquer lugar?', r: 'Depende da instituição. O Código Civil aceita o instrumento particular, mas terceiros podem exigir firma reconhecida. Alguns atos exigem procuração pública.' },
      { p: 'Posso dar poderes amplos por procuração particular?', r: 'Não é recomendável. Poderes gerais e atos de grande valor costumam exigir procuração pública, feita em cartório.' }
    ],
    referencias: [CC, LRP],
    relacionados: ['autorizacao-simples', 'declaracao-de-uniao-estavel', 'declaracao-de-hipossuficiencia-economica'],
    campos: [
      { id: 'outorgado', label: 'Nome de quem recebe os poderes', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'cpf_outorgado', label: 'CPF de quem recebe os poderes', tipo: 'cpf', obrigatorio: true },
      { id: 'poderes', label: 'Poderes que estão sendo dados', tipo: 'textarea', obrigatorio: true, ajuda: 'Descreva com precisão. Ex.: retirar documentos na escola do meu filho e assinar a ficha de matrícula.' },
      { id: 'validade', label: 'Validade da procuração', tipo: 'texto', obrigatorio: false, ajuda: 'Opcional. Ex.: 6 meses, ou até 31/12/2027.', max: 60 }
    ],
    texto: function (v, h) {
      return [
        'Por este instrumento particular, eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', outorgo a ' + h.c('outorgado') + ', inscrito(a) no CPF nº ' + h.c('cpf_outorgado') + ', poderes específicos para: ' + h.c('poderes') + '.',
        h.opc('validade', function (x) { return 'Esta procuração tem validade de ' + x + '.'; }) || 'Esta procuração vale até ser revogada por mim, por escrito.',
        'Os poderes aqui concedidos limitam-se aos atos descritos acima.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.'
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar arts. 653 e 654 do CC (verificados nos resumos; §§1º e 2º não lidos na íntegra). Confirmar o alerta sobre procuração pública e a referência à firma reconhecida (Lei 13.726/2018 aplica-se só à administração pública).' }
  });
})(window);
