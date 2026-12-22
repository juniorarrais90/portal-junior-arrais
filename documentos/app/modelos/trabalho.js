/* Central de Documentos — categoria Trabalho e renda (10 modelos).
   Atenção à revisão jurídica: desemprego, ausência de emprego formal,
   ausência de atividade remunerada e ausência de renda são situações
   diferentes e não devem ser tratadas como equivalentes. */
(function (w) {
  'use strict';
  var R = w.PJA_MODELOS = w.PJA_MODELOS || [];
  var REVISAO_DATA = '2026-12-22';
  var L7115 = { nome: 'Lei nº 7.115/1983 (prova documental de declaração escrita)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7115.htm' };
  var CLT = { nome: 'Consolidação das Leis do Trabalho (CLT)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm' };
  var CC = { nome: 'Código Civil (Lei nº 10.406/2002), arts. 319 e 593 e seguintes', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm' };
  var CTPS = { nome: 'Carteira de Trabalho Digital (Ministério do Trabalho e Emprego)', url: 'https://www.gov.br/trabalho-e-emprego/pt-br' };
  var CADUNICO = { nome: 'Cadastro Único para Programas Sociais (Ministério do Desenvolvimento e Assistência Social)', url: 'https://www.gov.br/mds/pt-br' };
  var FIM = 'Modelo gratuito de texto. Não é certidão nem documento oficial. Não substitui a carteira de trabalho, o contrato, o termo de rescisão nem o seguro-desemprego.';

  R.push({
    slug: 'declaracao-de-desemprego',
    titulo: 'DECLARAÇÃO DE DESEMPREGO',
    nome: 'Declaração de desemprego',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito de declaração de desemprego para preencher online: último emprego, data de saída e motivo. Baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa está sem emprego neste momento, perdeu o último trabalho e busca nova colocação. Não é o pedido do seguro-desemprego.',
    quemDeclara: 'A pessoa que perdeu o último emprego e está procurando trabalho.',
    quandoPedem: 'Em cadastros de programas sociais, em pedidos de benefício e em análises de renda em que a pessoa precisa explicar a falta de trabalho.',
    comoPreencher: [
      'Informe o último emprego (empresa e função) e o mês em que saiu.',
      'Escolha o motivo da saída, do jeito que aconteceu.',
      'Não declare desemprego se você tem renda, mesmo informal. Nesse caso, use o modelo de trabalho informal.'
    ],
    complementares: [
      'Termo de rescisão ou carta de demissão.',
      'Extrato do FGTS, quando houver.',
      'Carteira de trabalho ou comprovante do último vínculo.',
      'Comprovantes de busca de trabalho, como currículos enviados.'
    ],
    faq: [
      { p: 'Desemprego é o mesmo que não ter renda?', r: 'Não. Desemprego é perder um trabalho e procurar outro. Quem não tem renda de nenhum tipo pode usar o modelo de ausência de renda. As duas situações são diferentes.' },
      { p: 'Essa declaração dá direito ao seguro-desemprego?', r: 'Não. O seguro-desemprego tem regras e pedido próprios, feitos pelo canal oficial do governo federal. Esta declaração serve para outros cadastros.' },
      { p: 'Posso declarar desemprego se fiz bico nesse período?', r: 'Não sem explicar. Bicos são trabalho informal e devem ser informados. Declarar o contrário pode ser considerado falsidade.' }
    ],
    referencias: [L7115, CLT, CTPS],
    relacionados: ['declaracao-de-ausencia-de-vinculo-formal-de-emprego', 'declaracao-de-trabalho-informal', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'ultimo_emprego', label: 'Último emprego (empresa e função)', tipo: 'texto', obrigatorio: true, max: 160 },
      { id: 'data_saida', label: 'Mês e ano da saída', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: agosto de 2026', max: 40 },
      { id: 'motivo', label: 'Motivo da saída', tipo: 'select', obrigatorio: true, opcoes: ['Demissão sem justa causa', 'Fim de contrato', 'Pedido de demissão', 'Encerramento da empresa', 'Outro'] }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que estou desempregado(a) desde ' + h.c('data_saida') + ', quando deixei de exercer o cargo em ' + h.c('ultimo_emprego') + ', por ' + h.c('motivo').toLowerCase() + '.',
        'Declaro que, desde então, não tenho vínculo de emprego ativo e que procuro nova colocação no mercado de trabalho.',
        'Declaro, ainda, que não exerço atividade remunerada no momento, salvo se informado em outro documento.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o texto distingue desemprego de ausência de emprego formal e de ausência de renda. Confirmar a frase sobre atividade remunerada e a relação com o seguro-desemprego (Lei 7.998/1990, não verificada).' }
  });

  R.push({
    slug: 'declaracao-de-ausencia-de-vinculo-formal-de-emprego',
    titulo: 'DECLARAÇÃO DE AUSÊNCIA DE VÍNCULO FORMAL DE EMPREGO',
    nome: 'Declaração de ausência de vínculo formal de emprego',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar que você não tem carteira assinada nem contrato formal de emprego. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa não tem vínculo de emprego formal (carteira assinada ou contrato registrado). Não diz nada sobre ter ou não renda.',
    quemDeclara: 'A pessoa que não tem emprego com registro formal, seja desempregada ou trabalhando por conta própria ou informalmente.',
    quandoPedem: 'Em cadastros que perguntam se a pessoa tem carteira assinada, e em pedidos em que a renda vem de atividades sem registro.',
    comoPreencher: [
      'Explique em uma frase o que você faz para se manter hoje. Se não faz nada remunerado, escreva "nenhuma atividade remunerada".',
      'Confira se a declaração não diz que você não tem renda: ela trata só do vínculo formal.',
      'Se você não tem renda, o modelo certo é o de ausência de renda.'
    ],
    complementares: [
      'Carteira de trabalho ou extrato do CNIS, se houver.',
      'Comprovantes da atividade informada, quando existirem.'
    ],
    faq: [
      { p: 'Não ter carteira assinada significa não ter renda?', r: 'Não. Muita gente tem renda sem vínculo formal. Por isso a declaração trata só do vínculo, e a atividade que a pessoa exerce deve ser escrita com clareza.' },
      { p: 'É a mesma coisa que estar desempregado?', r: 'Não. Quem nunca teve carteira assinada não está desempregado, e quem está desempregado pode já ter tido vínculo formal.' }
    ],
    referencias: [L7115, CLT, CTPS],
    relacionados: ['declaracao-de-desemprego', 'declaracao-de-trabalho-informal', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'atividade', label: 'O que você faz para se manter hoje', tipo: 'textarea', obrigatorio: true, ajuda: 'Se não faz nada remunerado, escreva "nenhuma atividade remunerada".' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que não possuo vínculo formal de emprego, ou seja, não tenho carteira de trabalho assinada nem contrato de trabalho registrado.',
        'Declaro que, no momento, minha atividade é: ' + h.c('atividade') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a distinção de "vínculo formal" e "atividade remunerada". Não tratar como renda zero.' }
  });

  R.push({
    slug: 'declaracao-de-trabalho-informal',
    titulo: 'DECLARAÇÃO DE TRABALHO INFORMAL',
    nome: 'Declaração de trabalho informal',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar que você trabalha sem registro formal, como bicos, faxinas e vendas. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra uma atividade de trabalho sem carteira ou contrato, com a descrição do serviço e a renda média. Serve para dar transparência a uma renda que não tem comprovante formal.',
    quemDeclara: 'A pessoa que trabalha sem registro formal: faz bicos, presta serviços esporádicos ou vende produtos sem CNPJ.',
    quandoPedem: 'Em cadastros sociais, pedidos de benefício e análises de renda que perguntam sobre atividade informal.',
    comoPreencher: [
      'Descreva a atividade com clareza: o que faz, para quem e onde.',
      'Informe uma média de renda mensal. Se a renda muda muito, use o modelo de renda variável.',
      'Diga desde quando faz esse trabalho.'
    ],
    complementares: [
      'Recibos, mensagens ou registros de pagamento de clientes.',
      'Declaração de quem contratou, quando houver.',
      'Cadastro de MEI, se a atividade já tiver CNPJ (nesse caso, use o modelo de trabalhador autônomo).'
    ],
    faq: [
      { p: 'Trabalho informal precisa ser declarado?', r: 'Quando um órgão pergunta sobre renda, sim. Omitir renda que o órgão pede pode gerar problemas. Informar a atividade é o caminho mais seguro.' },
      { p: 'Bico conta como desemprego?', r: 'Não. Quem faz bico tem atividade remunerada e deve informá-la como trabalho informal.' }
    ],
    referencias: [L7115, CLT],
    relacionados: ['declaracao-de-renda-de-trabalhador-autonomo', 'declaracao-de-renda-variavel', 'declaracao-de-ausencia-de-vinculo-formal-de-emprego'],
    campos: [
      { id: 'atividade', label: 'Atividade que você exerce', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: faxinas em residências, entregas com bicicleta, venda de salgados.' },
      { id: 'desde', label: 'Desde quando exerce essa atividade', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: março de 2025', max: 40 },
      { id: 'renda_media', label: 'Renda média mensal aproximada', tipo: 'moeda', obrigatorio: false, ajuda: 'Opcional. Se preferir, deixe em branco.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que exerço atividade de trabalho informal, sem registro formal, desde ' + h.c('desde') + ', consistente em: ' + h.c('atividade') + '.',
        h.opc('renda_media', function (x) { return 'Declaro que a minha renda média mensal aproximada com essa atividade é de ' + x + ', podendo variar conforme os serviços prestados.'; }),
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o texto não afirma regularidade tributária nem previdenciária da atividade.' }
  });

  R.push({
    slug: 'declaracao-de-renda-de-trabalhador-autonomo',
    titulo: 'DECLARAÇÃO DE RENDA DE TRABALHADOR AUTÔNOMO',
    nome: 'Declaração de renda de trabalhador autônomo',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar a renda de quem trabalha por conta própria, com ou sem CNPJ. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra a profissão, o tempo de atividade e a renda média mensal de quem trabalha por conta própria.',
    quemDeclara: 'O trabalhador por conta própria, como cabeleireiro, pedreiro, motorista de aplicativo, costureira ou prestador de serviços.',
    quandoPedem: 'Em análises de renda, cadastros de programas, financiamentos e pedidos que exigem a renda de quem não tem holerite.',
    comoPreencher: [
      'Informe a profissão e há quanto tempo exerce.',
      'Se tiver CNPJ (como MEI), escreva o número. Se não tiver, deixe em branco.',
      'Informe a renda média dos últimos meses.'
    ],
    complementares: [
      'Extrato da conta usada para receber os pagamentos.',
      'Comprovante de contribuição ao INSS, se houver.',
      'Certificado MEI ou cartão CNPJ, quando existirem.'
    ],
    faq: [
      { p: 'Autônomo precisa de CNPJ para declarar renda?', r: 'Não. O CNPJ é útil em alguns casos, mas quem trabalha sem ele também pode declarar a renda.' },
      { p: 'A declaração substitui o extrato bancário?', r: 'Não. Muitas instituições pedem extratos. A declaração é um complemento escrito.' }
    ],
    referencias: [L7115, CC],
    relacionados: ['declaracao-de-trabalho-informal', 'declaracao-de-renda-variavel', 'declaracao-de-renda-informal-para-prouni-e-fies'],
    campos: [
      { id: 'profissao', label: 'Profissão ou atividade', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: eletricista', max: 100 },
      { id: 'desde', label: 'Desde quando trabalha por conta própria', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: 2019', max: 40 },
      { id: 'cnpj', label: 'CNPJ, se tiver (ex.: MEI)', tipo: 'texto', obrigatorio: false, ajuda: 'Opcional. Digite só os números.', max: 18 },
      { id: 'renda', label: 'Renda média mensal', tipo: 'moeda', obrigatorio: true, ajuda: 'Média aproximada dos últimos meses.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que trabalho por conta própria como ' + h.c('profissao') + ', desde ' + h.c('desde') + '.',
        h.opc('cnpj', function (x) { return 'Possuo inscrição de CNPJ nº ' + x + '.'; }),
        'Declaro que minha renda média mensal, obtida com essa atividade, é de ' + h.moeda('renda') + ', podendo variar conforme os serviços prestados.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a neutralidade quanto a contribuição previdenciária e regularização de MEI.' }
  });

  R.push({
    slug: 'declaracao-de-renda-variavel',
    titulo: 'DECLARAÇÃO DE RENDA VARIÁVEL',
    nome: 'Declaração de renda variável',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar renda que muda de mês para mês, como comissões, vendas e diárias. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra a renda que oscila e mostra a média dos últimos meses, em vez de um valor fixo.',
    quemDeclara: 'Quem recebe comissões, diárias, vendas ou serviços em volumes diferentes a cada mês.',
    quandoPedem: 'Em análises de renda, cadastros e pedidos de crédito ou benefício em que a renda não é fixa.',
    comoPreencher: [
      'Informe a atividade que gera a renda variável.',
      'Escreva os valores aproximados recebidos nos últimos três meses.',
      'A média é calculada por você. Confira se bate com os valores escritos.'
    ],
    complementares: [
      'Extratos bancários dos últimos três meses.',
      'Recibos ou comprovantes de pagamento de comissões.',
      'Declaração de quem contrata, quando houver.'
    ],
    faq: [
      { p: 'Como calcular a média?', r: 'Some os valores dos meses e divida pelo número de meses. Por exemplo: R$ 900 + R$ 1.200 + R$ 1.500 = R$ 3.600, dividido por 3, dá R$ 1.200 de média.' },
      { p: 'Renda variável é renda formal?', r: 'Depende do tipo de vínculo. Comissões de empresa com carteira são formais; vendas e serviços por conta própria, normalmente não.' }
    ],
    referencias: [L7115, CLT],
    relacionados: ['declaracao-de-renda-de-trabalhador-autonomo', 'declaracao-de-trabalho-informal', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'atividade', label: 'Atividade que gera a renda', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: comissões de vendas de seguros; diárias de pedreiro.' },
      { id: 'valores', label: 'Valores recebidos nos últimos 3 meses', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: outubro R$ 900; novembro R$ 1.200; dezembro R$ 1.500.' },
      { id: 'media', label: 'Média mensal aproximada', tipo: 'moeda', obrigatorio: true }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que tenho renda variável, proveniente de: ' + h.c('atividade') + '.',
        'Nos últimos três meses, os valores recebidos foram: ' + h.c('valores') + '.',
        'Declaro que a média mensal aproximada é de ' + h.moeda('media') + ', e que as informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar o exemplo de cálculo da média na FAQ e a diferença entre renda formal e informal.' }
  });

  R.push({
    slug: 'declaracao-de-atividade-do-lar',
    titulo: 'DECLARAÇÃO DE ATIVIDADE DO LAR',
    nome: 'Declaração de atividade do lar',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar que você se dedica às tarefas da casa e aos cuidados da família, sem renda. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa se dedica às tarefas domésticas e aos cuidados da família, sem remuneração. Explica por que ela não tem renda própria.',
    quemDeclara: 'A pessoa que cuida da casa e da família sem receber remuneração por isso.',
    quandoPedem: 'Em cadastros sociais, pedidos de benefício e análises que perguntam a ocupação de quem não tem renda própria.',
    comoPreencher: [
      'Informe quem depende dos seus cuidados, se for o caso (filhos, pais, outros familiares).',
      'Diga desde quando você se dedica a essas atividades.',
      'Não declare atividade do lar se você recebe alguma remuneração. Nesse caso, use o modelo correspondente.'
    ],
    complementares: [
      'Cadastro Único atualizado, se o pedido for de programa social.',
      'Certidões de nascimento dos filhos.'
    ],
    faq: [
      { p: 'Atividade do lar é um tipo de trabalho?', r: 'É uma ocupação. Por ser não remunerada, a pessoa não tem renda própria, e isso precisa ser dito com clareza.' },
      { p: 'Essa declaração dá direito a algum benefício?', r: 'Não automaticamente. Cada programa define os requisitos. A declaração apenas registra a ocupação.' }
    ],
    referencias: [L7115, CADUNICO],
    relacionados: ['declaracao-de-ausencia-de-renda', 'declaracao-de-composicao-familiar', 'declaracao-de-dependencia-economica'],
    campos: [
      { id: 'cuidados', label: 'Quem depende dos seus cuidados', tipo: 'textarea', obrigatorio: false, ajuda: 'Opcional. Ex.: dois filhos menores e minha mãe.' },
      { id: 'desde', label: 'Desde quando você se dedica ao lar', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: 2022', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que me dedico às atividades do lar e aos cuidados da família desde ' + h.c('desde') + ', sem receber remuneração por essas atividades.',
        h.opc('cuidados', function (x) { return 'Cuido de: ' + x + '.'; }),
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não equipara atividade do lar a vínculo de emprego nem a ausência de renda.' }
  });

  R.push({
    slug: 'declaracao-de-primeiro-emprego',
    titulo: 'DECLARAÇÃO DE PRIMEIRO EMPREGO',
    nome: 'Declaração de primeiro emprego',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito para declarar que você nunca teve um emprego com carteira assinada. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa está entrando pela primeira vez no mercado de trabalho formal, ou que nunca teve vínculo formal.',
    quemDeclara: 'A pessoa que nunca teve vínculo de emprego com registro formal.',
    quandoPedem: 'Em processos seletivos, programas de primeiro emprego e cadastros que perguntam se a pessoa já trabalhou com carteira assinada.',
    comoPreencher: [
      'Confirme que você nunca teve carteira de trabalho assinada. Se já teve, não use este modelo.',
      'Informe o que faz hoje, se algo, como estudar ou fazer bicos.',
      'Confira a cidade e a data.'
    ],
    complementares: [
      'Carteira de trabalho digital ou física, para confirmar que não há registros anteriores.',
      'Documento de identidade com CPF.'
    ],
    faq: [
      { p: 'Estudante que faz bico pode declarar primeiro emprego?', r: 'Pode, desde que a declaração seja verdadeira. O bico é trabalho informal e pode ser escrito na parte da atividade atual.' },
      { p: 'Quem já teve carteira assinada pode usar este modelo?', r: 'Não. Nesse caso, a declaração ficaria falsa. Use o modelo de desemprego ou de vínculo formal, conforme a situação.' }
    ],
    referencias: [L7115, CLT, CTPS],
    relacionados: ['declaracao-de-ausencia-de-vinculo-formal-de-emprego', 'declaracao-de-desemprego', 'declaracao-de-atividade-do-lar'],
    campos: [
      { id: 'atividade_atual', label: 'O que você faz hoje, se algo', tipo: 'textarea', obrigatorio: false, ajuda: 'Opcional. Ex.: estudo de manhã e faço bicos nos fins de semana.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que esta é a minha primeira experiência de trabalho com vínculo formal: nunca tive carteira de trabalho assinada nem contrato de emprego registrado.',
        h.opc('atividade_atual', function (x) { return 'Atualmente, minha atividade é: ' + x + '.'; }),
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não sugere programa de primeiro emprego específico nem regras de contratação.' }
  });

  R.push({
    slug: 'carta-de-pedido-de-demissao',
    titulo: 'CARTA DE PEDIDO DE DEMISSÃO',
    nome: 'Carta de pedido de demissão',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito de carta para pedir demissão do emprego, com cargo, empresa e último dia. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Comunica por escrito à empresa que você quer encerrar o contrato de trabalho, com a data do último dia.',
    quemDeclara: 'O próprio empregado, que pede demissão por vontade própria.',
    quandoPedem: 'Quando a empresa exige o pedido por escrito, ou quando a pessoa quer registrar a data de saída.',
    comoPreencher: [
      'Informe o nome da empresa, o cargo e a data do último dia de trabalho.',
      'Não é preciso dar motivo. Se quiser, use o campo de observações.',
      'Guarde uma cópia com protocolo ou recibo de entrega.'
    ],
    complementares: [
      'Carteira de trabalho, para conferir o cargo e a data de admissão.',
      'Termo de rescisão, que a empresa deve entregar no fim do contrato.',
      'Comprovante de quitação das verbas, quando a empresa exigir.'
    ],
    faq: [
      { p: 'Preciso de homologação para pedir demissão?', r: 'Depende do tempo de trabalho e de regras da categoria. O artigo 477 da CLT trata disso, e a sua situação deve ser conferida com o RH, o sindicato ou um advogado antes da saída.' },
      { p: 'Pedido de demissão dá direito ao seguro-desemprego?', r: 'Em regra, não. Esse benefício tem regras próprias e não depende desta carta.' }
    ],
    referencias: [CLT, CC],
    relacionados: ['declaracao-de-desemprego', 'recibo-simples-de-pagamento', 'declaracao-de-ausencia-de-vinculo-formal-de-emprego'],
    campos: [
      { id: 'empresa', label: 'Nome da empresa', tipo: 'texto', obrigatorio: true, max: 160 },
      { id: 'cargo', label: 'Seu cargo', tipo: 'texto', obrigatorio: true, max: 100 },
      { id: 'ultimo_dia', label: 'Último dia de trabalho', tipo: 'data', obrigatorio: true, ajuda: 'Use dia/mês/ano.' },
      { id: 'observacao', label: 'Observação', tipo: 'textarea', obrigatorio: false, ajuda: 'Opcional. Não é obrigatório explicar o motivo.' }
    ],
    texto: function (v, h) {
      return [
        'Venho, por meio desta carta, comunicar que peço demissão do cargo de ' + h.c('cargo') + ' na empresa ' + h.c('empresa') + ', com último dia de trabalho em ' + h.ext('ultimo_dia') + '.',
        h.opc('observacao', function (x) { return 'Observação: ' + x; }),
        'Coloco-me à disposição para tratar da rescisão e para entregar os documentos necessários.',
        'Atenciosamente,'
      ];
    },
    assinantes: [{ rotulo: 'Assinatura do empregado', nome: 'nome', doc: 'cpf' }],
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Conferir o art. 477 da CLT, §1º, com a redação da Lei 13.467/2017: a leitura desse dispositivo não foi confirmada na conferência inicial. Confirmar se a homologação ainda é exigida nos casos previstos e se o texto deve mencioná-la.' }
  });

  R.push({
    slug: 'recibo-simples-de-pagamento',
    titulo: 'RECIBO SIMPLES DE PAGAMENTO',
    nome: 'Recibo simples de pagamento',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito de recibo simples de pagamento, com valor, motivo e forma de pagamento. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que uma pessoa recebeu um valor de outra, com a finalidade do pagamento. É um comprovante simples entre duas pessoas.',
    quemDeclara: 'Quem recebeu o pagamento assina o recibo. Quem pagou também assina, para registrar as duas partes.',
    quandoPedem: 'Em pagamentos de serviços, vendas, aluguéis ou ajudas combinadas entre particulares.',
    comoPreencher: [
      'Informe quem pagou, o valor e o motivo do pagamento.',
      'Escolha a forma de pagamento: dinheiro, Pix, transferência ou outra.',
      'Assine apenas depois de conferir todos os dados.'
    ],
    complementares: [
      'Comprovante da transferência, quando o pagamento for por Pix ou depósito.',
      'Contrato, quando o pagamento se referir a um acordo maior.'
    ],
    faq: [
      { p: 'Recibo serve como comprovante de pagamento?', r: 'Sim, entre as partes. Ele registra que o valor foi recebido. Em alguns casos, a Justiça pode pedir mais provas.' },
      { p: 'Preciso de firma reconhecida?', r: 'Em regra, não. Para uso com órgãos públicos, a Lei nº 13.726/2018 dispensa reconhecimento de firma na relação com a administração pública em muitos casos.' }
    ],
    referencias: [CC, L7115],
    relacionados: ['recibo-de-prestacao-de-servicos', 'declaracao-de-auxilio-financeiro-de-terceiros', 'carta-de-pedido-de-demissao'],
    campos: [
      { id: 'pagador', label: 'Nome de quem pagou', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'pagador_doc', label: 'CPF de quem pagou', tipo: 'cpf', obrigatorio: false, ajuda: 'Opcional.', cpfObrigatorio: false },
      { id: 'valor', label: 'Valor recebido', tipo: 'moeda', obrigatorio: true },
      { id: 'referente', label: 'Referente a', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: pagamento de conserto de geladeira.' },
      { id: 'forma', label: 'Forma de pagamento', tipo: 'select', obrigatorio: true, opcoes: ['Dinheiro', 'Pix', 'Transferência bancária', 'Depósito', 'Outra'] }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro ter recebido de ' + h.c('pagador') + ' a quantia de ' + h.moeda('valor') + ', referente a: ' + h.c('referente') + '.',
        'O pagamento foi feito por ' + h.c('forma').toLowerCase() + '. Dou, por isso, plena quitação do valor recebido.',
        'Eu, ' + h.c('pagador') + ', confirmo o pagamento acima.'
      ];
    },
    assinantes: [
      { rotulo: 'Assinatura de quem recebeu', nome: 'nome', doc: 'cpf' },
      { rotulo: 'Assinatura de quem pagou', nome: 'pagador', doc: 'pagador_doc' }
    ],
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar o art. 319 do CC (quitação) e a redação da quitação plena.' }
  });

  R.push({
    slug: 'recibo-de-prestacao-de-servicos',
    titulo: 'RECIBO DE PRESTAÇÃO DE SERVIÇOS',
    nome: 'Recibo de prestação de serviços',
    categoria: 'trabalho',
    resumo: 'Modelo gratuito de recibo de prestação de serviços, com descrição do trabalho, valor e prazo. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que um serviço foi prestado por uma pessoa a outra, com a descrição, o valor e a forma de pagamento. Não cria vínculo de emprego.',
    quemDeclara: 'Quem prestou o serviço e quem contratou assinam o recibo.',
    quandoPedem: 'Em serviços pontuais, como reformas, aulas particulares, fotografias ou consertos, quando o pagamento precisa de comprovante.',
    comoPreencher: [
      'Informe quem prestou o serviço e quem contratou.',
      'Descreva o serviço com detalhes: o que foi feito, quando e onde.',
      'Informe o valor e o prazo do pagamento.'
    ],
    complementares: [
      'Orçamento ou proposta aceita.',
      'Comprovante do pagamento, quando feito.',
      'Nota fiscal, quando a atividade for empresarial e exigir.'
    ],
    faq: [
      { p: 'Recibo de serviço cria vínculo de emprego?', r: 'Não. Um serviço pontual, prestado sem subordinação, é relação de prestação de serviços, e não emprego.' },
      { p: 'Preciso emitir nota fiscal?', r: 'Depende da atividade e da lei municipal. Para quem tem CNPJ ou atua como empresa, a emissão de nota costuma ser obrigatória. Confira com a prefeitura.' }
    ],
    referencias: [CC, CLT],
    relacionados: ['recibo-simples-de-pagamento', 'declaracao-de-renda-de-trabalhador-autonomo', 'declaracao-de-trabalho-informal'],
    campos: [
      { id: 'tomador', label: 'Nome de quem contratou', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'servico', label: 'Descrição do serviço', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: pintura de duas salas, com duas demãos de tinta.' },
      { id: 'valor', label: 'Valor do serviço', tipo: 'moeda', obrigatorio: true },
      { id: 'prazo', label: 'Forma e prazo do pagamento', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: à vista, por Pix', max: 120 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro ter prestado a ' + h.c('tomador') + ' o seguinte serviço: ' + h.c('servico') + '.',
        'O valor combinado foi de ' + h.moeda('valor') + ', pago da seguinte forma: ' + h.c('prazo') + '. Dou plena quitação do valor recebido pelo serviço descrito.',
        'Esta prestação de serviço é feita de forma autônoma e pontual, sem vínculo de emprego entre as partes.'
      ];
    },
    assinantes: [
      { rotulo: 'Assinatura de quem prestou o serviço', nome: 'nome', doc: 'cpf' },
      { rotulo: 'Assinatura de quem contratou', nome: 'tomador' }
    ],
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar os arts. 593 e seguintes do CC. O campo "Seu nome" é o de quem presta o serviço.' }
  });
})(window);
