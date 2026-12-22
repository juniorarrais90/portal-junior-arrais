/* Central de Documentos — categoria Benefícios e cadastro (9 modelos).
   Cada modelo: dados da página (SEO), campos do formulário e texto do documento.
   revisao.status: 'pendente' até a revisão jurídica aprovar o texto. */
(function (w) {
  'use strict';
  var R = w.PJA_MODELOS = w.PJA_MODELOS || [];
  var REVISAO_DATA = '2026-12-22';
  var L7115 = { nome: 'Lei nº 7.115/1983 (prova documental de declaração escrita)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7115.htm' };
  var CPC98 = { nome: 'Código de Processo Civil, arts. 98 e 99 §3º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm' };
  var LOAS = { nome: 'Lei nº 8.742/1993 (LOAS), art. 20', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8742compilado.htm' };
  var BF = { nome: 'Lei nº 14.601/2023 (Programa Bolsa Família)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14601.htm' };
  var CC = { nome: 'Código Civil (Lei nº 10.406/2002)', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm' };
  var CADUNICO = { nome: 'Cadastro Único para Programas Sociais (Ministério do Desenvolvimento e Assistência Social)', url: 'https://www.gov.br/mds/pt-br' };
  var FIM = 'Modelo gratuito de texto. Não é certidão nem documento oficial. Antes de usar, confira se o órgão ou a instituição aceita esta declaração.';

  R.push({
    slug: 'declaracao-de-ausencia-de-renda',
    titulo: 'DECLARAÇÃO DE AUSÊNCIA DE RENDA',
    nome: 'Declaração de ausência de renda',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito de declaração de ausência de renda para preencher online e baixar em PDF ou Word. Sem cadastro e sem envio de dados.',
    finalidade: 'Registra por escrito que a pessoa não tem nenhuma renda no momento. Costuma ser pedida em cadastros sociais e em pedidos de benefício quando não há contracheque, CTPS ou outro comprovante de renda.',
    quemDeclara: 'A própria pessoa que não tem renda de nenhum tipo: salário, trabalho informal, benefício, pensão, aluguel ou ajuda regular de terceiros.',
    quandoPedem: 'Em cadastros de assistência social, em pedidos de isenção de taxas e em análises que pedem prova de ausência de renda. Muitas vezes o órgão confere a situação em outra base de dados.',
    comoPreencher: [
      'Informe seu nome completo e CPF, sem abreviações.',
      'Descreva com suas palavras como você se mantém hoje (por exemplo, com ajuda de familiares que não moram com você).',
      'Informe desde quando você está sem renda. Se não souber a data exata, escreva mês e ano aproximados.',
      'Confira a cidade e a data antes de baixar ou imprimir.'
    ],
    complementares: [
      'Cadastro Único atualizado, quando o pedido for de programa social.',
      'Autodeclaração ou comprovante de residência, se pedido pelo órgão.',
      'Documento de identidade com CPF.'
    ],
    faq: [
      { p: 'Ausência de renda é o mesmo que estar desempregado?', r: 'Não. Desemprego é quando a pessoa perdeu um trabalho e busca outro. Ausência de renda é a falta de qualquer rendimento, seja ou não por desemprego. Quem tem renda informal, mesmo pequena, não deve declarar ausência de renda.' },
      { p: 'Essa declaração garante o benefício?', r: 'Não. Ela é apenas um registro escrito. O órgão pode pedir outros documentos ou conferir as informações em bases oficiais.' },
      { p: 'Quem declara falsamente pode ter problemas?', r: 'Sim. A Lei nº 7.115/1983 prevê responsabilidade civil, administrativa e penal de quem declara falsamente, e o Código Penal trata da falsidade ideológica no artigo 299.' }
    ],
    referencias: [L7115, CPC98, BF, CADUNICO],
    relacionados: ['declaracao-de-residencia', 'declaracao-de-composicao-familiar', 'declaracao-de-desemprego', 'declaracao-de-hipossuficiencia-economica'],
    campos: [
      { id: 'como_vive', label: 'Como você se mantém hoje?', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: com ajuda de familiares que não moram comigo.' },
      { id: 'desde', label: 'Desde quando não tem renda', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: março de 2026', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que não possuo nenhuma renda de qualquer natureza, seja salário, trabalho informal, benefício, pensão, aluguel ou ajuda regular de terceiros.',
        'Declaro que estou sem renda desde ' + h.c('desde') + ' e que me mantenho da seguinte forma: ' + h.c('como_vive') + '.',
        'Declaro, ainda, que as informações acima são verdadeiras e que assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a redação de "ausência de renda de qualquer natureza" e a distinção com desemprego. Confirmar o uso da Lei 7.115/1983 e a menção às penas do art. 299 do CP.' }
  });

  R.push({
    slug: 'declaracao-de-residencia',
    titulo: 'DECLARAÇÃO DE RESIDÊNCIA',
    nome: 'Declaração de residência',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito de declaração de residência para preencher online, com endereço e tempo de moradia. Baixe em PDF ou Word.',
    finalidade: 'Registra por escrito o endereço onde a pessoa mora e há quanto tempo. Serve como apoio quando não há conta de luz ou outro comprovante em nome da pessoa.',
    quemDeclara: 'O próprio morador, que mora no endereço informado.',
    quandoPedem: 'Em cadastros, matrículas escolares e pedidos de benefício em que o órgão aceita declaração de residência. Muitas instituições pedem comprovante em nome do morador e só aceitam a declaração em casos específicos.',
    comoPreencher: [
      'Escreva o endereço completo: rua, número, bairro, complemento e CEP.',
      'Informe há quanto tempo você mora nesse endereço.',
      'Confira a cidade e a data antes de baixar.'
    ],
    complementares: [
      'Conta de água, luz ou gás em nome do morador ou de parente próximo, quando existir.',
      'Documento de identidade com o endereço, se estiver atualizado.',
      'Contrato de aluguel, se a moradia for alugada.'
    ],
    faq: [
      { p: 'A declaração de residência substitui a conta de luz?', r: 'Nem sempre. Cada órgão define quais documentos aceita. Quando a conta está em nome de outra pessoa, a declaração pode ser usada como complemento, e não como substituto.' },
      { p: 'Posso declarar residência em um endereço onde não moro?', r: 'Não. Declarar endereço falso é falsidade ideológica e pode gerar responsabilização.' }
    ],
    referencias: [L7115, CADUNICO],
    relacionados: ['declaracao-de-residencia-em-imovel-de-terceiros', 'declaracao-de-coabitacao', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'endereco', label: 'Endereço completo onde você mora', tipo: 'textarea', obrigatorio: true, ajuda: 'Rua, número, complemento, bairro, cidade e CEP.' },
      { id: 'tempo', label: 'Há quanto tempo mora nesse endereço', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: 3 anos', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que resido no endereço: ' + h.c('endereco') + '.',
        'Declaro que moro neste endereço há ' + h.c('tempo') + ' e que as informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a menção à aceitação parcial pelos órgãos, sem prometer aceitação geral.' }
  });

  R.push({
    slug: 'declaracao-de-residencia-em-imovel-de-terceiros',
    titulo: 'DECLARAÇÃO DE RESIDÊNCIA EM IMÓVEL DE TERCEIROS',
    nome: 'Declaração de residência em imóvel de terceiros',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar que você mora em casa ou apartamento de outra pessoa, como parente ou amigo. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Explica que a moradia é em imóvel de outra pessoa, cedido de forma gratuita ou por acordo, sem contrato de aluguel.',
    quemDeclara: 'A pessoa que mora no imóvel cedido. O dono do imóvel pode assinar um termo de ciência, se o órgão pedir.',
    quandoPedem: 'Quando a pessoa mora na casa de familiar ou de amigo e não tem conta em seu nome nem contrato de aluguel.',
    comoPreencher: [
      'Informe o endereço do imóvel e o nome do proprietário.',
      'Escolha como você mora ali (cedido por parente, cedido por amigo, alugado de terceiro ou outra forma).',
      'Informe há quanto tempo você mora ali.'
    ],
    complementares: [
      'Documento de identidade do proprietário, se o órgão pedir.',
      'Conta de água, luz ou gás em nome do proprietário.',
      'Contrato de aluguel, quando o imóvel for alugado.'
    ],
    faq: [
      { p: 'Preciso da assinatura do dono do imóvel?', r: 'Depende do órgão. Alguns pedem a ciência do proprietário. Nesse caso, leve o documento dele e uma cópia da conta de consumo do imóvel.' },
      { p: 'Se eu pagar aluguel, posso usar este modelo?', r: 'Se houver aluguel pago, o mais seguro é um contrato de locação. Este modelo é para moradia cedida.' }
    ],
    referencias: [L7115, CADUNICO],
    relacionados: ['declaracao-de-residencia', 'declaracao-de-coabitacao', 'declaracao-de-composicao-familiar'],
    campos: [
      { id: 'endereco', label: 'Endereço do imóvel', tipo: 'textarea', obrigatorio: true, ajuda: 'Rua, número, complemento, bairro, cidade e CEP.' },
      { id: 'proprietario', label: 'Nome do dono do imóvel', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'relacao', label: 'Como você mora ali', tipo: 'select', obrigatorio: true, opcoes: ['Cedido por parente', 'Cedido por amigo', 'Alugado de terceiro', 'Outra forma'] },
      { id: 'tempo', label: 'Há quanto tempo mora ali', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: 2 anos', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que resido no imóvel localizado em ' + h.c('endereco') + ', de propriedade de ' + h.c('proprietario') + '.',
        'Declaro que moro no imóvel há ' + h.c('tempo') + ', na condição de: ' + h.c('relacao').toLowerCase() + '.',
        'Declaro, ainda, que as informações são verdadeiras e que assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não trata cessão gratuita como locação e que a opção "Alugado de terceiro" orienta para contrato.' }
  });

  R.push({
    slug: 'declaracao-de-composicao-familiar',
    titulo: 'DECLARAÇÃO DE COMPOSIÇÃO FAMILIAR',
    nome: 'Declaração de composição familiar',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar quem mora na sua casa, com nome, parentesco e idade. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Lista as pessoas que moram na mesma casa e compartilham despesas. Ajuda a comprovar quantas pessoas compõem a família.',
    quemDeclara: 'A pessoa responsável pela casa, que conhece quem mora ali.',
    quandoPedem: 'Em cadastros sociais, na inscrição de programas e em pedidos de vaga ou de cotas, quando o órgão pergunta quem compõe a família.',
    comoPreencher: [
      'Liste todas as pessoas que moram na casa, incluindo você, com nome, parentesco e idade.',
      'Use uma linha para cada pessoa.',
      'Confira se a lista bate com o que está no Cadastro Único, se você tiver um.'
    ],
    complementares: [
      'Cadastro Único atualizado, para programas do governo federal.',
      'Certidões de nascimento dos filhos, quando o órgão pedir.',
      'Comprovante de residência.'
    ],
    faq: [
      { p: 'Quem entra na composição familiar?', r: 'Em regra, as pessoas que moram na mesma casa e dividem despesas. A regra exata depende do programa. Para programas sociais, o conceito de núcleo familiar está na Lei nº 14.601/2023.' },
      { p: 'Essa declaração é o mesmo que o Cadastro Único?', r: 'Não. O Cadastro Único é um cadastro oficial feito em órgão de assistência social. A declaração apenas registra a composição informada.' }
    ],
    referencias: [BF, CADUNICO, L7115],
    relacionados: ['declaracao-de-ausencia-de-renda', 'declaracao-de-coabitacao', 'declaracao-de-composicao-familiar-para-cotas'],
    campos: [
      { id: 'membros', label: 'Pessoas que moram com você', tipo: 'textarea', obrigatorio: true, ajuda: 'Uma pessoa por linha: nome, parentesco e idade. Inclua você.' },
      { id: 'endereco', label: 'Endereço da casa', tipo: 'textarea', obrigatorio: false, ajuda: 'Opcional. Ajuda a identificar o domicílio.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que na residência ' + h.opc('endereco', function (x) { return 'situada em ' + x; }) + ' moram as seguintes pessoas, que compõem a minha família e dividem as despesas da casa:',
        h.c('membros'),
        'As informações acima são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que a definição de família e o termo "núcleo familiar" seguem a Lei 14.601/2023 e não geram conflito com o Cadastro Único.' }
  });

  R.push({
    slug: 'declaracao-de-separacao-de-fato',
    titulo: 'DECLARAÇÃO DE SEPARAÇÃO DE FATO',
    nome: 'Declaração de separação de fato',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar que você está separado(a) de fato do cônjuge, sem divórcio. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que o casal vive em casas diferentes, sem vida em comum, mesmo sem divórcio ou separação judicial. Não encerra o casamento.',
    quemDeclara: 'A pessoa casada que vive separada do cônjuge, sem vida em comum.',
    quandoPedem: 'Em cadastros que consideram a renda ou a composição familiar, em pedidos de benefício e em situações em que o órgão quer saber se o casal ainda vive junto.',
    comoPreencher: [
      'Informe o nome do cônjuge e desde quando vocês vivem separados.',
      'Confira se a declaração corresponde à realidade: separação de fato exige que vocês não vivam sob o mesmo teto.',
      'Se houver processo de divórcio ou separação judicial, mencione-o nas observações ou use o documento judicial.'
    ],
    complementares: [
      'Comprovante de residência em nome de cada um, se houver.',
      'Certidão de casamento, quando o órgão pedir.',
      'Decisão judicial, se houver separação ou divórcio formal.'
    ],
    faq: [
      { p: 'Separação de fato é a mesma coisa que divórcio?', r: 'Não. No divórcio, o casamento acaba por decisão judicial ou em cartório. Na separação de fato, o casal apenas deixa de viver junto, e o casamento continua valendo no papel.' },
      { p: 'A declaração resolve a questão da pensão?', r: 'Não. Pensão, partilha e guarda dependem de acordo ou decisão judicial. A declaração não altera esses direitos.' }
    ],
    referencias: [CC, L7115],
    relacionados: ['declaracao-de-estado-civil', 'declaracao-de-coabitacao', 'declaracao-de-uniao-estavel'],
    campos: [
      { id: 'conjuge', label: 'Nome do(a) cônjuge', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'desde', label: 'Desde quando vivem separados', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: junho de 2025', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que estou separado(a) de fato de ' + h.c('conjuge') + ' desde ' + h.c('desde') + '.',
        'Declaro que, desde essa data, nós não vivemos sob o mesmo teto nem mantemos vida em comum, cada um com sua própria residência e suas próprias despesas.',
        'Esta declaração não equivale a divórcio nem a separação judicial, e as informações são verdadeiras.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a redação conforme o art. 1.723 §1º do CC: separação de fato não é divórcio. Revisar se o modelo deve sugerir o cartório ou a Justiça para formalizar.' }
  });

  R.push({
    slug: 'declaracao-de-dependencia-economica',
    titulo: 'DECLARAÇÃO DE DEPENDÊNCIA ECONÔMICA',
    nome: 'Declaração de dependência econômica',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar que uma pessoa depende financeiramente de você. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra por escrito que uma pessoa depende do sustento de outra. É usada como apoio em pedidos em que a dependência precisa ser demonstrada.',
    quemDeclara: 'A pessoa que sustenta a outra e tem conhecimento direto das despesas dela.',
    quandoPedem: 'Em pedidos de benefício, em cadastros e em situações escolares ou fiscais em que a dependência econômica precisa ser informada.',
    comoPreencher: [
      'Informe o nome e o parentesco da pessoa dependente.',
      'Descreva como você ajuda: aluguel, comida, remédios, escola e outras despesas.',
      'Seja específico. Quanto mais detalhado e verdadeiro, mais útil será o documento.'
    ],
    complementares: [
      'Comprovantes das despesas pagas (recibos, transferências, contas).',
      'Documento de identidade da pessoa dependente.',
      'Certidão que prove o parentesco, quando exigida.'
    ],
    faq: [
      { p: 'Esta declaração prova sozinha a dependência?', r: 'Normalmente não. Ela é um registro escrito que ganha força quando acompanhada de comprovantes de despesas.' },
      { p: 'Quem declara responde pelo que escreve?', r: 'Sim. A Lei nº 7.115/1983 prevê responsabilidade pelo que é declarado falsamente.' }
    ],
    referencias: [L7115, CC],
    relacionados: ['declaracao-de-composicao-familiar', 'declaracao-de-auxilio-financeiro-de-terceiros', 'declaracao-de-dependencia-financeira-do-estudante'],
    campos: [
      { id: 'dependente', label: 'Nome da pessoa que depende de você', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'parentesco', label: 'Parentesco ou vínculo', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: filha', max: 60 },
      { id: 'despesas', label: 'Como você ajuda essa pessoa', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: pago o aluguel, a alimentação e os remédios.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que ' + h.c('dependente') + ', ' + h.c('parentesco') + ', depende economicamente de mim.',
        'Declaro que custeio as despesas dela, como: ' + h.c('despesas') + '.',
        'As informações acima são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o modelo não promete prova de dependência para INSS ou IR, que exigem documentos próprios.' }
  });

  R.push({
    slug: 'declaracao-de-auxilio-financeiro-de-terceiros',
    titulo: 'DECLARAÇÃO DE AUXÍLIO FINANCEIRO RECEBIDO DE TERCEIROS',
    nome: 'Declaração de auxílio financeiro recebido de terceiros',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar a ajuda em dinheiro que você recebe de familiares ou amigos. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa recebe ajuda financeira regular de outra, sem vínculo de trabalho. Pode ser usada em cadastros e pedidos em que essa ajuda precisa aparecer.',
    quemDeclara: 'A pessoa que recebe a ajuda. Quem ajuda também pode assinar, se o órgão pedir.',
    quandoPedem: 'Em cadastros sociais, pedidos de benefício e análises de renda que perguntam sobre ajuda recebida de outras pessoas.',
    comoPreencher: [
      'Informe quem ajuda, o parentesco e o valor recebido.',
      'Escolha a frequência: mensal, eventual ou irregular.',
      'Diga desde quando a ajuda acontece.'
    ],
    complementares: [
      'Comprovantes de transferências ou depósitos.',
      'Declaração de quem ajuda, quando o órgão pedir.',
      'Documento de identidade de ambos.'
    ],
    faq: [
      { p: 'Ajuda de familiar entra como renda?', r: 'Depende do programa. Em alguns cadastros a ajuda conta como renda familiar; em outros, não. Por isso, o modelo registra o valor e a frequência, sem interpretar.' },
      { p: 'Preciso informar ajuda eventual?', r: 'Se a ajuda é pontual, informe a frequência como eventual. Omitir informação pedida pelo órgão pode gerar problemas.' }
    ],
    referencias: [BF, L7115],
    relacionados: ['declaracao-de-dependencia-economica', 'declaracao-de-ausencia-de-renda', 'declaracao-de-recebimento-de-pensao-alimenticia'],
    campos: [
      { id: 'quem_ajuda', label: 'Nome de quem ajuda', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'parentesco', label: 'Parentesco ou vínculo', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: irmão', max: 60 },
      { id: 'valor', label: 'Valor recebido (em média)', tipo: 'moeda', obrigatorio: true, ajuda: 'Digite só os números; o R$ aparece sozinho.' },
      { id: 'frequencia', label: 'Com que frequência recebe', tipo: 'select', obrigatorio: true, opcoes: ['Mensal', 'Eventual', 'Irregular'] },
      { id: 'desde', label: 'Desde quando recebe', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: janeiro de 2026', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que recebo de ' + h.c('quem_ajuda') + ', ' + h.c('parentesco') + ', ajuda financeira no valor médio de ' + h.moeda('valor') + ', com frequência ' + h.c('frequencia').toLowerCase() + ', desde ' + h.c('desde') + '.',
        'Declaro que a ajuda serve para o meu sustento e não constitui salário nem vínculo de trabalho.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar a neutralidade sobre contar ou não como renda. Revisar a expressão "não constitui salário".' }
  });

  R.push({
    slug: 'declaracao-de-recebimento-de-pensao-alimenticia',
    titulo: 'DECLARAÇÃO DE RECEBIMENTO DE PENSÃO ALIMENTÍCIA',
    nome: 'Declaração de recebimento de pensão alimentícia',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar que você recebe pensão alimentícia, com valor, forma e periodicidade. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra o valor e a forma de pagamento da pensão recebida. Ajuda a informar essa renda em cadastros e pedidos que a consideram.',
    quemDeclara: 'A pessoa que recebe a pensão, ou o responsável legal pelo filho que recebe.',
    quandoPedem: 'Em cadastros sociais, análises de renda e pedidos de benefício que perguntam sobre pensão recebida.',
    comoPreencher: [
      'Informe o nome de quem paga a pensão e o valor recebido.',
      'Escolha a periodicidade e a forma de pagamento.',
      'Liste os beneficiários, como os filhos, com nome e idade.'
    ],
    complementares: [
      'Acordo ou decisão judicial que fixou a pensão.',
      'Comprovantes de depósito ou transferência.',
      'Certidão de nascimento dos filhos.'
    ],
    faq: [
      { p: 'Esta declaração substitui a decisão judicial?', r: 'Não. A pensão nasce de acordo ou de sentença. A declaração apenas informa o que é recebido.' },
      { p: 'O que fazer se o valor atrasou?', r: 'Declare o valor efetivamente recebido nos últimos meses e guarde os comprovantes. Para cobrar atrasados, procure a Defensoria Pública ou um advogado.' }
    ],
    referencias: [CC, BF],
    relacionados: ['declaracao-de-nao-recebimento-de-pensao-alimenticia', 'declaracao-de-auxilio-financeiro-de-terceiros', 'declaracao-de-separacao-de-fato'],
    campos: [
      { id: 'alimentante', label: 'Nome de quem paga a pensão', tipo: 'texto', obrigatorio: true, max: 120 },
      { id: 'valor', label: 'Valor recebido por mês', tipo: 'moeda', obrigatorio: true },
      { id: 'frequencia', label: 'Periodicidade', tipo: 'select', obrigatorio: true, opcoes: ['Mensal', 'Quinzenal', 'Semanal', 'Outra'] },
      { id: 'forma', label: 'Forma de pagamento', tipo: 'select', obrigatorio: true, opcoes: ['Depósito em conta', 'Pix', 'Dinheiro', 'Desconto em folha', 'Outra'] },
      { id: 'beneficiarios', label: 'Quem recebe a pensão', tipo: 'textarea', obrigatorio: true, ajuda: 'Nome e idade de cada filho ou dependente.' }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que recebo pensão alimentícia de ' + h.c('alimentante') + ', no valor de ' + h.moeda('valor') + ', paga de forma ' + h.c('frequencia').toLowerCase() + ', por meio de ' + h.c('forma').toLowerCase() + '.',
        'A pensão é destinada a: ' + h.c('beneficiarios') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar os fundamentos dos arts. 1.694 e seguintes do CC e a menção a acordo ou decisão judicial.' }
  });

  R.push({
    slug: 'declaracao-de-nao-recebimento-de-pensao-alimenticia',
    titulo: 'DECLARAÇÃO DE NÃO RECEBIMENTO DE PENSÃO ALIMENTÍCIA',
    nome: 'Declaração de não recebimento de pensão alimentícia',
    categoria: 'beneficios',
    resumo: 'Modelo gratuito para declarar que você não recebe pensão alimentícia, mesmo tendo direito a ela. Preencha online e baixe em PDF ou Word.',
    finalidade: 'Registra que a pessoa não recebe pensão alimentícia, com a explicação da situação. Útil em cadastros que perguntam sobre essa fonte de renda.',
    quemDeclara: 'A pessoa que deveria receber a pensão, ou o responsável legal pelo filho.',
    quandoPedem: 'Em cadastros sociais e análises de renda que perguntam sobre pensão alimentícia, mesmo quando ela não é paga.',
    comoPreencher: [
      'Explique a situação com clareza: se há ou não acordo, se a pensão foi fixada e por que não é paga.',
      'Informe desde quando você não recebe.',
      'Se há processo na Justiça, mencione-o e guarde o número.'
    ],
    complementares: [
      'Acordo ou decisão judicial que fixou a pensão, se houver.',
      'Cópia do processo ou protocolo da Defensoria Pública, se houver.',
      'Certidão de nascimento dos filhos.'
    ],
    faq: [
      { p: 'Não receber pensão me tira o direito a ela?', r: 'Não. O direito continua. Para cobrar, é preciso procurar a Defensoria Pública ou um advogado.' },
      { p: 'Essa declaração serve para cobrar a pensão?', r: 'Não. Ela só registra a situação. A cobrança é feita pela via judicial ou por acordo.' }
    ],
    referencias: [CC, BF],
    relacionados: ['declaracao-de-recebimento-de-pensao-alimenticia', 'declaracao-de-separacao-de-fato', 'declaracao-de-ausencia-de-renda'],
    campos: [
      { id: 'situacao', label: 'Explique a situação', tipo: 'textarea', obrigatorio: true, ajuda: 'Ex.: há acordo, mas a pensão não é paga desde determinado mês.' },
      { id: 'desde', label: 'Desde quando não recebe', tipo: 'texto', obrigatorio: true, placeholder: 'Ex.: outubro de 2025', max: 40 }
    ],
    texto: function (v, h) {
      return [
        'Eu, ' + h.c('nome') + ', inscrito(a) no CPF nº ' + h.c('cpf') + ', declaro, sob as penas da lei, que não recebo pensão alimentícia desde ' + h.c('desde') + '.',
        'Sobre a situação: ' + h.c('situacao') + '.',
        'As informações são verdadeiras, e assumo a responsabilidade por elas.',
        FIM
      ];
    },
    revisao: { status: 'pendente', ultimaRevisao: REVISAO_DATA, pontos: 'Confirmar que o texto não sugere renúncia ao direito de cobrar pensão.' }
  });
})(window);
