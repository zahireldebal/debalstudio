import type { LegalContent } from './types';

/**
 * Textos legais em português do Brasil. Descrevem apenas o que o site faz de verdade.
 * Fontes e pontos a validar com um profissional: ver PENDIENTES.md.
 */
const legal: LegalContent = {
  privacy: {
    description: 'Quais dados o site do Debal Studio coleta, para que são usados, com quem são compartilhados e como exercer seus direitos (LGPD).',
    intro:
      'Esta política explica, em linguagem clara, quais informações recebemos quando você usa este site, para que as usamos e quais são os seus direitos. Em resumo: só recebemos os dados que você escreve no formulário de contato, e apenas se decidir enviá-lo.',
    sections: [
      {
        id: 'controlador',
        title: 'Quem é o controlador',
        blocks: [
          'Debal Studio é o nome comercial com o qual Zahir Alfonso El Debal Mora presta serviços de design e desenvolvimento web. Atuamos no Brasil (Manaus) e na Venezuela.',
          'Zahir Alfonso El Debal Mora é o controlador dos dados recebidos por este site e o canal de contato para qualquer solicitação sobre os seus dados pessoais: {email}.',
        ],
      },
      {
        id: 'dados',
        title: 'Quais dados coletamos',
        blocks: [
          'Apenas os dados do formulário de contato, e só se você enviá-lo:',
          [
            'Nome (obrigatório).',
            'País e serviço de que você precisa (obrigatórios).',
            'Negócio ou empresa, prazo desejado, plano de interesse e se já tem site ou domínio (opcionais).',
            'Seu e-mail (opcional; só se quiser resposta por e-mail).',
            'A mensagem que você escrever.',
          ],
          'Se você enviar a consulta por e-mail, são incluídos automaticamente a data e a hora do envio, o idioma do site e a versão desta política que você aceitou. Essas informações são o registro do seu consentimento.',
          'Se escolher o WhatsApp, o site apenas abre o seu aplicativo com a mensagem pronta: o envio é feito por você, da sua conta, e a mensagem chega até nós como qualquer outra conversa.',
          'Não usamos cookies de rastreamento nem de publicidade (ver a Política de Cookies). Se o site medir visitas, usa o Cloudflare Web Analytics, que não usa cookies e mostra apenas números agregados.',
        ],
      },
      {
        id: 'finalidade',
        title: 'Para que usamos os dados',
        blocks: [
          'Usamos os seus dados apenas para responder à sua consulta e, se você solicitar, preparar uma proposta e um orçamento. Não os usamos para enviar publicidade, não os vendemos e não os cedemos a terceiros para fins comerciais.',
        ],
      },
      {
        id: 'base-legal',
        title: 'Base legal (LGPD)',
        blocks: [
          'O tratamento segue a Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018), com estas bases legais:',
          [
            'Art. 7º, inciso I: "mediante o fornecimento de consentimento pelo titular", dado ao marcar a caixa "Aceito a Política de Privacidade" e enviar o formulário.',
            'Art. 7º, inciso V: "quando necessário para a execução de contrato ou de procedimentos preliminares relacionados a contrato do qual seja parte o titular, a pedido do titular dos dados": responder à sua consulta e preparar um orçamento.',
          ],
          'Você pode revogar o seu consentimento a qualquer momento, sem afetar o que foi feito antes.',
        ],
      },
      {
        id: 'venezuela',
        title: 'Se você está na Venezuela',
        blocks: [
          'A Venezuela não tem, até o momento, uma lei geral de proteção de dados pessoais. Para quem está lá, esta política se baseia na Constituição da República Bolivariana da Venezuela: o artigo 28 (habeas data: acesso aos seus dados, conhecimento do uso e da finalidade, e pedido de atualização, retificação ou destruição) e o artigo 60 (proteção da honra, da vida privada e da intimidade, com limites ao uso da informática), além da Lei Especial contra os Delitos Informáticos (2001).',
        ],
      },
      {
        id: 'retencao',
        title: 'Por quanto tempo guardamos',
        blocks: [
          [
            'Se a sua consulta não resultar em contratação, guardamos os seus dados por até 12 meses desde o último contato e depois os eliminamos.',
            'Se trabalharmos juntos, guardamos enquanto durar a relação e pelos prazos exigidos pela lei aplicável (por exemplo, para fins fiscais), conforme os artigos 15 e 16 da LGPD.',
          ],
          'Você pode pedir a eliminação antes a qualquer momento (ver "Seus direitos").',
        ],
      },
      {
        id: 'terceiros',
        title: 'Com quem são compartilhados',
        blocks: [
          'Para o site funcionar, usamos estes fornecedores, que tratam apenas o necessário para prestar o serviço:',
          [
            'Web3Forms (Web3Creative, Índia): recebe o formulário quando você escolhe "Enviar por e-mail" e o encaminha para nós por e-mail. Segundo a documentação, não guarda o conteúdo dos formulários, seus servidores ficam nos Estados Unidos e os registros técnicos, que podem incluir dados como o endereço IP, são apagados periodicamente.',
            'Gmail (Google): é o nosso provedor de e-mail. Recebe e armazena as mensagens que você nos envia por e-mail e as nossas respostas.',
            'WhatsApp (Meta): só se você escolher esse canal. A mensagem é enviada por você, pelo seu aplicativo, sob as condições do WhatsApp.',
            'Cloudflare: hospeda o site e, se estiver ativa, fornece a análise de visitas sem cookies (ver a Política de Cookies).',
          ],
        ],
      },
      {
        id: 'transferencia',
        title: 'Transferência internacional de dados',
        blocks: [
          'Web3Forms, Google e Cloudflare podem tratar dados fora do Brasil e da Venezuela, por exemplo nos Estados Unidos. Essas transferências são necessárias para receber e responder à sua consulta.',
          'Elas são feitas nos termos do art. 33 da LGPD, em especial quando necessárias para os procedimentos preliminares de um contrato pedidos por você (inciso IX, combinado com o art. 7º, inciso V), e apenas com fornecedores dedicados a prestar esses serviços com segurança.',
        ],
      },
      {
        id: 'direitos',
        title: 'Seus direitos',
        blocks: [
          'Pelo art. 18 da LGPD, você pode pedir a qualquer momento:',
          [
            'Confirmação da existência de tratamento e acesso aos dados.',
            'Correção de dados incompletos, inexatos ou desatualizados.',
            'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD.',
            'Portabilidade dos dados.',
            'Eliminação dos dados tratados com o seu consentimento.',
            'Informação sobre com quem os dados foram compartilhados e sobre a possibilidade de não dar consentimento e suas consequências.',
            'Revogação do consentimento.',
          ],
          'Para exercer esses direitos, escreva para {email} a partir do e-mail que você usou ou informando os dados da sua consulta. Respondemos nos prazos previstos na lei aplicável.',
          'Se entender que o seu pedido não foi bem atendido, você pode apresentar uma reclamação à Autoridade Nacional de Proteção de Dados (ANPD).',
        ],
      },
      {
        id: 'seguranca',
        title: 'Segurança',
        blocks: [
          'O site funciona sempre com conexão criptografada (HTTPS) e o acesso às consultas é restrito ao controlador.',
        ],
      },
      {
        id: 'menores',
        title: 'Menores de idade',
        blocks: ['Este site é voltado a negócios e profissionais. Não coletamos intencionalmente dados de menores de 18 anos.'],
      },
      {
        id: 'mudancas',
        title: 'Mudanças nesta política',
        blocks: [
          'Se mudarmos esta política, publicamos a nova versão nesta página com número e data. Versão vigente: {version} ({date}).',
        ],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento é informativo e não substitui assessoria jurídica.'],
      },
    ],
  },

  cookies: {
    description: 'O site do Debal Studio não usa cookies de rastreamento nem de publicidade. O que fica salvo no seu dispositivo e por que não há banner de cookies.',
    intro:
      'Curto e claro: este site não usa cookies de rastreamento nem de publicidade. Ele só guarda no seu navegador alguns dados essenciais para funcionar bem, e esses dados não saem do seu dispositivo.',
    sections: [
      {
        id: 'o-que-nao-usamos',
        title: 'O que não usamos',
        blocks: ['Não usamos Google Analytics, Google Tag Manager, pixels de redes sociais nem cookies de publicidade ou de perfilamento.'],
      },
      {
        id: 'armazenamento',
        title: 'O que fica salvo no seu dispositivo',
        blocks: [
          'O site usa o armazenamento local do navegador (não são cookies e não são enviados a nenhum servidor) apenas para isto:',
          [
            'debal:locale (armazenamento local): o idioma que você escolheu, para mostrar o site nesse idioma da próxima vez.',
            'debal:contact-draft (armazenamento local): o rascunho do formulário de contato, para você não perder o que escreveu. É apagado ao enviar a consulta.',
            'debal:intro (armazenamento de sessão): indica que você já viu a animação do logo, para não repeti-la. É apagado ao fechar a aba.',
          ],
        ],
      },
      {
        id: 'analise',
        title: 'Análise de visitas sem cookies',
        blocks: [
          'Se o site medir visitas, usa o Cloudflare Web Analytics. Segundo a documentação da Cloudflare, ele não usa cookies nem armazenamento local, e não identifica nem rastreia pessoas. Mostra apenas números agregados, como quantidade de visitas, páginas mais vistas, país, tipo de dispositivo ou navegador.',
        ],
      },
      {
        id: 'banner',
        title: 'Por que não há banner de cookies',
        blocks: [
          'O que fica salvo é essencial para funções que você usa (idioma, rascunho e intro) e a análise de visitas não usa cookies. Por isso não é preciso pedir consentimento com um banner de cookies.',
        ],
      },
      {
        id: 'apagar',
        title: 'Como apagar esses dados',
        blocks: [
          'Você pode apagá-los a qualquer momento nas configurações do navegador ("Limpar dados de navegação" ou "Dados de sites"). O site continua funcionando normalmente.',
        ],
      },
      {
        id: 'contato-cookies',
        title: 'Contato',
        blocks: ['Se tiver dúvidas sobre esta política, escreva para {email}.'],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento é informativo e não substitui assessoria jurídica.'],
      },
    ],
  },

  terms: {
    description: 'Condições de uso do site do Debal Studio: uso, propriedade intelectual, orçamentos, responsabilidade e lei aplicável.',
    intro: 'Ao usar este site, você aceita estas condições. São poucas e escritas para serem entendidas.',
    sections: [
      {
        id: 'uso',
        title: 'Uso do site',
        blocks: [
          'Este site apresenta os serviços do Debal Studio, o estúdio de design e desenvolvimento web de Zahir Alfonso El Debal Mora. Você pode navegar livremente e usar o formulário para fazer consultas. Pedimos que não o use para enviar conteúdo ilegal, ofensivo ou automatizado (spam).',
        ],
      },
      {
        id: 'propriedade',
        title: 'Propriedade intelectual',
        blocks: [
          'Os textos, o design, o logo e a marca Debal Studio, as ilustrações e o código deste site pertencem ao Debal Studio, salvo indicação em contrário. Não é permitido copiá-los ou reutilizá-los sem autorização por escrito.',
        ],
      },
      {
        id: 'informacao',
        title: 'Informação orientativa e orçamentos',
        blocks: [
          'As informações do site sobre serviços, planos e prazos são orientativas. Cada projeto tem orçamento sob medida: escopo, prazos, preço e condições de pagamento são combinados por escrito com cada cliente antes de começar. O que está publicado neste site não é uma oferta vinculante.',
        ],
      },
      {
        id: 'links',
        title: 'Serviços e links de terceiros',
        blocks: [
          'O site pode abrir serviços de terceiros, como o WhatsApp, ou ter links para outros sites. Esses serviços têm suas próprias condições e o Debal Studio não é responsável pelo conteúdo nem pelo funcionamento deles.',
        ],
      },
      {
        id: 'responsabilidade',
        title: 'Limitação de responsabilidade',
        blocks: [
          'Fazemos o possível para que o site funcione bem e as informações estejam corretas, mas não podemos garantir que esteja sempre disponível ou livre de erros.',
          'Na medida permitida pela lei, o Debal Studio não responde por danos decorrentes do uso do site ou da impossibilidade de usá-lo, salvo em casos de dolo ou culpa grave. Isso não limita os direitos que a lei reconhece a você como consumidor.',
        ],
      },
      {
        id: 'lei',
        title: 'Lei aplicável',
        blocks: [
          'Estas condições são regidas pelas leis da República Federativa do Brasil, sem prejuízo dos direitos garantidos pelas normas de proteção ao consumidor do seu país: no Brasil, o Código de Defesa do Consumidor (Lei nº 8.078/1990); na Venezuela, a legislação vigente sobre o acesso das pessoas a bens e serviços.',
        ],
      },
      {
        id: 'mudancas-termos',
        title: 'Mudanças e contato',
        blocks: ['Podemos atualizar estas condições; a data da última versão aparece acima. Para qualquer dúvida, escreva para {email}.'],
      },
      {
        id: 'nota',
        title: 'Nota',
        blocks: ['Este documento é informativo e não substitui assessoria jurídica.'],
      },
    ],
  },
};

export default legal;
