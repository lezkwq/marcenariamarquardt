export const photos = {
  painelSala: "/imagens/01-painel-sala.webp",
  mesaJantar: "/imagens/02-mesa-jantar.webp",
  balcaoRustico: "/imagens/03-balcao-madeira.webp",
  espelhoIluminado: "/imagens/04-espelho-iluminado.webp",
  painelComPlanta: "/imagens/05-painel-tv-frontal.webp",
  espelhoMadeira: "/imagens/06-espelho-madeira-frontal.webp",
  cozinhaPlanejada: "/imagens/07-cozinha-bancada-preta.webp",
  painelQuarto: "/imagens/08-painel-quarto.webp",
  estanteMemorias: "/imagens/09-estante-memorias.webp",
  banheiroRustico: "/imagens/10-banheiro-rustico.webp",
  cristaleira: "/imagens/11-cristaleira-madeira.webp",
  painelSuspenso: "/imagens/12-painel-suspenso.webp",
  gabineteBanheiro: "/imagens/13-gabinete-banheiro.webp",
  balcaoEscritorio: "/imagens/15-balcao-escritorio.webp",
  painelRipado: "/imagens/16-painel-ripado.webp",
};

export const phoneNumber = "+5547999150764";
export const phoneLabel = "(47) 99915-0764";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "MARCENARIA MARQUARDT e RESTAURAÇÕES MÓVEIS, R. Elisabeth Steilein Rabock, 39, Barra do Rio Cerro, Jaraguá do Sul, SC, 89260-220",
  );
const wa = (text: string) =>
  `https://wa.me/${phoneNumber.slice(1)}?text=${encodeURIComponent(text)}`;
export const whatsapp = {
  geral: wa(
    "Olá, Marquardt! Gostaria de conversar sobre móveis sob medida ou restauração. Posso enviar fotos e medidas?",
  ),
  projetos: wa(
    "Olá, Marquardt! Vi os trabalhos no site e quero conversar sobre um projeto ou reparo em um móvel. Posso enviar fotos?",
  ),
  ambientes: wa(
    "Olá, Marquardt! Gostaria de conversar sobre móveis sob medida para o meu ambiente. Posso enviar as medidas e referências?",
  ),
};
export const openingHours = [
  { label: "Segunda", hours: "08:00–12:00 · 13:30–18:00" },
  { label: "Terça a quinta", hours: "08:00–12:00 · 13:00–18:00" },
  { label: "Sexta", hours: "08:00–18:00" },
  { label: "Sábado e domingo", hours: "Fechado" },
];
