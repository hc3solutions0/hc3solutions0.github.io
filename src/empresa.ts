// Dados da empresa usados no layout, na página inicial e nas políticas.
// Dados legais conforme o cartão CNPJ (emitido em 11/12/2026). Eles aparecem no rodapé de todas as
// páginas (SITE-10) e precisam ser iguais aos do cadastro da empresa na Meta. Enquanto houver "A PREENCHER", `npm test` falha e nada é publicado
// (SITE-12).
export const PENDENTE = 'A PREENCHER';

export const EMPRESA = {
  nome: 'HC3 Solutions',
  razaoSocial: 'HC3 SOLUTIONS DESENVOLVIMENTO DE SOFTWARE LTDA',
  cnpj: '46.379.464/0001-51',
  endereco: 'Rua José Pacheco, 226, Bosque, CEP 48970-000',
  cidade: 'Senhor do Bonfim/BA',
  telefone: '(74) 9126-6060',
  email: 'hc3solutions0@gmail.com',
} as const;
