/* Configuração central de acesso e ofertas da área de membros. */
window.MM_ACCESS_CONFIG = Object.freeze({
  // Mantém a Cakto intacta
  endpoint: "https://script.google.com/macros/s/AKfycbwzEjPBMiaYRzKmzgZCkTEHbj5AbWm5GxuKr0N3NBhPmsZpNLTXSKc29FXam-sPfpDSQA/exec",
  // Novo endpoint de teste da Wiapy
  wiapyEndpoint: "https://script.google.com/macros/s/AKfycbxEiLPsP--M1h0w1AkDkBMnTLf6Ux1RDZeIS8DTC4Y6lDKzsULggJ5tzinh1d0jRI9FmQ/exec",
  endpoints: [
    "https://script.google.com/macros/s/AKfycbwzEjPBMiaYRzKmzgZCkTEHbj5AbWm5GxuKr0N3NBhPmsZpNLTXSKc29FXam-sPfpDSQA/exec",
    "https://script.google.com/macros/s/AKfycbxEiLPsP--M1h0w1AkDkBMnTLf6Ux1RDZeIS8DTC4Y6lDKzsULggJ5tzinh1d0jRI9FmQ/exec"
  ],
  adminEmails: ["contato.martelinhomoney@gmail.com"],
  sessionKey: "accessSession",
  products: [
    {
      name: "Martelinho Money – Método PDR do Zero",
      id: "b3ea7878-a05e-4b5d-9d91-9b2bc5134b7a",
      aliases: ["Martelinho Money – Método PDR do Zero"],
      type: "principal",
      purchaseUrl: ""
    }
  ],
  /* Produtos exclusivos da Área VIP */
  offers: [
    {
      name: "Pacote de Atualizações em Português-BR",
      id: "pacote-atualizacoes-ptbr",
      aliases: [
        "Pacote de Atualizações em Português-BR",
        "Atualizações PT-BR",
        "Pacote Atualizações",
        "atualizacoes-ptbr"
      ],
      type: "bonus",
      tag: "Em breve",
      badge: "Português-BR 🇧🇷 · Bônus / Em breve",
      desc: "As aulas em Português-BR ainda não existem e serão produzidas em breve. Quem já adquiriu até o lançamento recebe como bônus assim que saírem; após lançar, passa a ser vendido.",
      purchaseUrl: "#", // Insira aqui o link de venda após o lançamento ou oferta avulsa
      conteudo: "Fique tranquilo! Você já tem esse benefício garantido. Assim que os vídeos em Português-BR forem lançados, o acesso será liberado aqui para você."
    },
    {
      name: "Acelerador de Primeiros Clientes",
      id: "f50f72a5-dc27-4358-b8f9-9451a2f60d4c",
      aliases: [
        "Acelerador de Primeiros Clientes",
        "50% OFF Acelerador de Primeiros Clientes",
        "f50f72a5-dc27-4358-b8f9-9451a2f60d4c"
      ],
      type: "upsell",
      tag: "Upsell",
      badge: "Primeiros Clientes 🚀",
      desc: "Quer destravar seus primeiros serviços e clientes mais rápido sem ficar esperando?",
      copyLocked: "Você ainda não adicionou o Acelerador de Primeiros Clientes à sua conta. Toque para ver os detalhes e garantir o seu acesso direto com o passo a passo para acelerar seus primeiros clientes no Martelinho de Ouro.",
      purchaseUrl: "https://pay.cakto.com.br/qkihyfd_1401660",
      conteudo: "Acesso liberado! O Acelerador de Primeiros Clientes está ativo na sua conta."
    }
  ]
});