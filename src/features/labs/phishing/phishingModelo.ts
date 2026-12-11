/**
 * Laboratório didático de phishing: e-mails 100% fictícios, com trechos que o aluno
 * marca como suspeitos. Nada é enviado e nenhum site real é acessado.
 */

export interface Trecho {
  id: string;
  /** Texto mostrado. */
  texto: string;
  /** Este trecho é um sinal de golpe? */
  sinal: boolean;
  /** Explicação mostrada na revelação (para sinais e para trechos legítimos). */
  porque: string;
  /** Se for um link, o destino real. */
  destino?: string;
}

export interface Email {
  id: string;
  nome: string;
  descricao: string;
  phishing: boolean;
  de: Trecho;
  assunto: Trecho;
  /** Corpo: texto simples (string) intercalado com trechos marcáveis. */
  corpo: (string | Trecho)[];
}

export const EMAILS: Email[] = [
  {
    id: 'banco',
    nome: 'Conta bloqueada',
    descricao: 'Um e-mail "do banco" com urgência.',
    phishing: true,
    de: {
      id: 'de',
      texto: 'Suporte <suporte@banc0-seguro.com>',
      sinal: true,
      porque:
        'O domínio imita o banco trocando a letra "o" pelo número 0 (banc0). Domínio parecido não é o domínio oficial.',
    },
    assunto: {
      id: 'assunto',
      texto: 'URGENTE: sua conta será bloqueada em 24 horas',
      sinal: true,
      porque: 'Urgência e ameaça são a isca clássica: tiram o tempo de pensar e de checar.',
    },
    corpo: [
      {
        id: 'saudacao',
        texto: 'Prezado cliente,',
        sinal: true,
        porque: 'Saudação genérica: um banco de verdade costuma usar seu nome.',
      },
      ' detectamos um acesso suspeito. Para evitar o bloqueio, acesse ',
      {
        id: 'link',
        texto: 'www.meubanco.com.br/verificar',
        sinal: true,
        destino: 'http://meubanco.verifica-conta.xyz/login',
        porque:
          'O texto do link mostra um endereço, mas o destino real é outro site (.xyz). Sempre confira para onde o link leva.',
      },
      ' e ',
      {
        id: 'pede',
        texto: 'informe sua senha e o código recebido por SMS',
        sinal: true,
        porque:
          'Nenhuma empresa séria pede senha ou código de verificação por e-mail. Esses dados dão acesso à sua conta.',
      },
      '. ',
      {
        id: 'assinatura',
        texto: 'Atenciosamente, Equipe de Segurança',
        sinal: false,
        porque: 'Assinatura comum: sozinha não prova nada, nem a favor nem contra.',
      },
    ],
  },
  {
    id: 'extrato',
    nome: 'Extrato mensal',
    descricao: 'Um aviso comum e legítimo.',
    phishing: false,
    de: {
      id: 'de',
      texto: 'Meu Banco <avisos@meubanco.com.br>',
      sinal: false,
      porque: 'Domínio oficial, igual ao do site do banco. Sem letras trocadas.',
    },
    assunto: {
      id: 'assunto',
      texto: 'Seu extrato de novembro está disponível',
      sinal: false,
      porque: 'Assunto informativo, sem urgência nem ameaça.',
    },
    corpo: [
      {
        id: 'saudacao',
        texto: 'Olá, Ricardo,',
        sinal: false,
        porque: 'Trata você pelo nome. Não garante nada sozinho, mas é coerente com um aviso real.',
      },
      ' o extrato já está no aplicativo. ',
      {
        id: 'link',
        texto: 'meubanco.com.br/extrato',
        sinal: false,
        destino: 'https://meubanco.com.br/extrato',
        porque: 'O destino real é o mesmo domínio que aparece no texto do link.',
      },
      ' ',
      {
        id: 'aviso',
        texto: 'Nunca pedimos sua senha por e-mail.',
        sinal: false,
        porque: 'Um aviso de segurança correto, não um pedido de dados.',
      },
    ],
  },
  {
    id: 'rh',
    nome: 'Folha de pagamento',
    descricao: 'Um "RH" com anexo.',
    phishing: true,
    de: {
      id: 'de',
      texto: 'RH Empresa <rh@empresa-beneficios.net>',
      sinal: true,
      porque:
        'O RH da empresa escreveria do domínio da própria empresa, não de um domínio de "benefícios" externo.',
    },
    assunto: {
      id: 'assunto',
      texto: 'Seu holerite de dezembro',
      sinal: false,
      porque: 'O assunto em si é plausível; o problema está em quem envia e no anexo.',
    },
    corpo: [
      'Segue o documento. ',
      {
        id: 'anexo',
        texto: 'Anexo: folha_pagamento.pdf.exe',
        sinal: true,
        porque: 'Extensão dupla: o arquivo é um programa executável (.exe) disfarçado de PDF.',
      },
      ' ',
      {
        id: 'prazo',
        texto: 'Abra hoje para não perder o benefício.',
        sinal: true,
        porque: 'Prazo curto para forçar a abertura sem conferir.',
      },
      ' ',
      {
        id: 'obrigado',
        texto: 'Obrigado!',
        sinal: false,
        porque: 'Fechamento educado, irrelevante para a análise.',
      },
    ],
  },
];

export function trechosDe(e: Email): Trecho[] {
  return [e.de, e.assunto, ...e.corpo.filter((x): x is Trecho => typeof x !== 'string')];
}

export interface Avaliacao {
  acertou: boolean;
  /** Marcados corretamente. */
  certos: string[];
  /** Marcados que eram legítimos. */
  falsos: string[];
  /** Sinais que ficaram sem marca. */
  perdidos: string[];
  decisaoCerta: boolean;
  perfeito: boolean;
}

export function avaliarEmail(
  e: Email,
  marcas: string[],
  decisao: 'phishing' | 'legitimo' | null,
): Avaliacao {
  const t = trechosDe(e);
  const set = new Set(marcas);
  const certos = t.filter((x) => x.sinal && set.has(x.id)).map((x) => x.id);
  const falsos = t.filter((x) => !x.sinal && set.has(x.id)).map((x) => x.id);
  const perdidos = t.filter((x) => x.sinal && !set.has(x.id)).map((x) => x.id);
  const decisaoCerta = decisao === (e.phishing ? 'phishing' : 'legitimo');
  const perfeito = decisaoCerta && falsos.length === 0 && perdidos.length === 0;
  return { acertou: decisaoCerta, certos, falsos, perdidos, decisaoCerta, perfeito };
}

export function avaliarDesafioPhishing(perfeitos: Record<string, boolean>): {
  ok: boolean;
  feedback: string;
} {
  const faltam = EMAILS.filter((e) => !perfeitos[e.id]);
  if (faltam.length === 0)
    return {
      ok: true,
      feedback:
        'Correto: você decidiu certo nos três e-mails, marcou todos os sinais e não acusou nada legítimo. Na dúvida: confira o domínio de quem envia, o destino real dos links e desconfie de urgência e de pedidos de senha.',
    };
  return {
    ok: false,
    feedback: `Ainda falta analisar com perfeição: ${faltam.map((e) => `"${e.nome}"`).join(', ')}. Marque todos os sinais, sem marcar o que é legítimo, e decida corretamente.`,
  };
}
