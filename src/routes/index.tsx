import { createFileRoute } from "@tanstack/react-router";
import { FaWhatsapp } from "react-icons/fa";
import { Star, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Reveal, RevealImage } from "@/components/site/reveal";
import ImageGallery, { type EditorialGalleryImage } from "@/components/ui/image-gallery";
import { photos, whatsapp, mapsUrl, phoneLabel, phoneNumber, openingHours } from "@/lib/marquardt";

export const Route = createFileRoute("/")({
  component: Index,
});

const desktopProjectImages: readonly EditorialGalleryImage[] = [
  {
    src: photos.cozinhaPlanejada,
    alt: "Cozinha branca e amadeirada com ilha e bancadas pretas",
    objectPosition: "32% 60%",
  },
  {
    src: photos.cristaleira,
    alt: "Cristaleira de madeira com duas portas de vidro e prateleiras",
    objectPosition: "50% 50%",
    maxExpandedAspectRatio: 497 / 861,
  },
  {
    src: photos.painelRipado,
    alt: "Painel ripado de madeira com portas integradas e iluminação no teto",
    objectPosition: "60% 53%",
    maxExpandedAspectRatio: 1388 / 635,
  },
  {
    src: photos.estanteMemorias,
    alt: "Estante branca com nichos, livros e porta-retratos",
    objectPosition: "41% 45%",
  },
  {
    src: photos.painelSuspenso,
    alt: "Painel de TV amadeirado com rack suspenso e gavetas claras",
    objectPosition: "65% 50%",
  },
  {
    src: photos.mesaJantar,
    alt: "Mesa de jantar com tampo de vidro e cadeiras de madeira estofadas",
    objectPosition: "55% 60%",
  },
];

const etapas = [
  {
    n: "01",
    t: "Conversa e avaliação",
    d: "Conte o que precisa e envie fotos do móvel ou medidas do ambiente.",
  },
  { n: "02", t: "Planejamento", d: "Conversamos sobre o serviço, os materiais e os acabamentos." },
  {
    n: "03",
    t: "Marcenaria e restauração",
    d: "Fabricação sob medida, reparo ou restauração conforme o serviço combinado.",
  },
  {
    n: "04",
    t: "Entrega e montagem",
    d: "Finalização do trabalho e combinação da entrega ou montagem.",
  },
];

const avaliacoes = [
  {
    texto:
      "Excelente experiência! Precisei de um reparo e fui atendida com muita agilidade, atenção e profissionalismo.",
    autor: "Priscilla Trierweiler",
  },
  {
    texto: "Ótimo atendimento e o serviço. O reparo no meu móvel ficou muito bom!",
    autor: "Johny Klein",
  },
  {
    texto:
      "Um trabalho de excelência, Ótimo serviço atendimento em vários horários super recomendo",
    autor: "Caçador Bicudo.",
  },
];

function Index() {
  return (
    <div className="w-full overflow-x-hidden bg-offwhite">
      <SiteHeader />
      <main className="w-full">
        <Hero />

        {/* INTRODUÇÃO DE MARCA E NÚMEROS */}
        <section className="w-full border-t border-border bg-softwhite py-20 md:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <div className="grid gap-12 md:grid-cols-12 md:gap-16">
              <RevealImage
                src={photos.mesaJantar}
                alt="Mesa de jantar com cadeiras estofadas e orquídeas amarelas"
                className="md:col-span-7 aspect-[4/5] md:aspect-[4/3]"
                position="60% 50%"
                eager
              />
              <div className="md:col-span-5 md:pt-6">
                <Reveal>
                  <h2 className="display-lg text-foreground">
                    Feito para o seu espaço.
                    <br />
                    Cuidado em cada móvel.
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-8 max-w-[46ch] leading-relaxed text-muted-foreground">
                    A Marquardt trabalha com móveis sob medida, reparos e restauração em Jaraguá do
                    Sul, SC. Da cozinha ao móvel antigo, cada trabalho começa por entender o que
                    você precisa.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="mt-20 grid border-t border-border md:mt-28 md:grid-cols-3">
              {[
                { v: "Sob medida", l: "Marcenaria e restauração" },
                { v: "4,8 / 5", l: "12 avaliações no Google" },
                { v: "Jaraguá do Sul", l: "Santa Catarina" },
              ].map((item, i) => (
                <Reveal
                  key={item.v}
                  delay={i * 0.08}
                  className="border-b border-border py-10 md:border-b-0 md:py-14 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-10"
                >
                  <p className="font-editorial text-[clamp(2.4rem,4.5vw,4rem)] text-foreground">
                    {item.v}
                  </p>
                  <p className="label-tech mt-4 text-muted-foreground">{item.l}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="w-full bg-offwhite py-20 md:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <Reveal>
              <p className="label-tech text-muted-foreground">Acervo</p>
              <h2 className="display-lg mt-6 text-foreground">
                Projetos
                <br />
                para viver e conservar.
              </h2>
            </Reveal>

            <ImageGallery images={desktopProjectImages} className="mt-24" />

            <div className="mt-14 grid gap-4 md:mt-24 md:hidden md:grid-cols-12 md:gap-6">
              <figure className="md:col-span-8">
                <RevealImage
                  src={photos.cozinhaPlanejada}
                  alt="Cozinha branca e amadeirada com ilha e bancadas pretas"
                  className="aspect-[4/5] md:aspect-[16/10]"
                  position="50% 62%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">Cozinha</figcaption>
              </figure>
              <figure className="md:col-span-4 md:pt-16">
                <RevealImage
                  src={photos.cristaleira}
                  alt="Cristaleira de madeira com duas portas de vidro e prateleiras"
                  className="aspect-[3/4]"
                  position="50% 32%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">
                  Cristaleira
                </figcaption>
              </figure>
              <figure className="md:col-span-7">
                <RevealImage
                  src={photos.painelRipado}
                  alt="Painel ripado de madeira com portas integradas e iluminação no teto"
                  className="aspect-[4/5] md:aspect-[16/10]"
                  position="45% 58%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">Estar</figcaption>
              </figure>
              <figure className="md:col-span-5 md:pt-20">
                <RevealImage
                  src={photos.estanteMemorias}
                  alt="Estante branca com nichos, livros e porta-retratos"
                  className="aspect-[4/5]"
                  position="52% 45%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">Estante</figcaption>
              </figure>
              <figure className="md:col-span-4 md:col-start-2">
                <RevealImage
                  src={photos.painelSuspenso}
                  alt="Painel de TV amadeirado com rack suspenso e gavetas claras"
                  className="aspect-[4/5]"
                  position="42% 50%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">Estar</figcaption>
              </figure>
              <figure className="md:col-span-5 md:pt-12">
                <RevealImage
                  src={photos.banheiroRustico}
                  alt="Banheiro com espelho iluminado e gabinete rústico de madeira"
                  className="aspect-[4/3]"
                  position="60% 50%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">Banheiro</figcaption>
              </figure>
              <figure className="md:col-span-7">
                <RevealImage
                  src={photos.painelQuarto}
                  alt="Painel de TV e rack amadeirados com gavetas claras no quarto"
                  className="aspect-[4/5] md:aspect-[16/10]"
                  position="55% 62%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">
                  Painel de TV
                </figcaption>
              </figure>
              <figure className="md:col-span-5 md:pt-16">
                <RevealImage
                  src={photos.mesaJantar}
                  alt="Mesa de jantar com tampo de vidro e cadeiras de madeira estofadas"
                  className="aspect-[4/5] md:aspect-[4/3]"
                  position="55% 60%"
                />
                <figcaption className="label-tech mt-3 text-muted-foreground">
                  Ambiente integrado
                </figcaption>
              </figure>
            </div>

            <Reveal className="mt-14 border-t border-border pt-8">
              <a
                href={whatsapp.projetos}
                target="_blank"
                rel="noreferrer"
                className="label-tech inline-flex items-center gap-3 border border-foreground px-6 py-4 text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
              >
                <FaWhatsapp className="size-4" aria-hidden="true" />
                Conversar sobre um ambiente
              </a>
            </Reveal>
          </div>
        </section>

        {/* DETALHE DE MARCENARIA */}
        <section className="w-full bg-charcoal py-20 text-softwhite md:py-32">
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 md:grid-cols-12 md:items-center md:gap-16 md:px-10">
            <div className="md:col-span-5">
              <Reveal>
                <h2 className="display-lg">
                  O acabamento
                  <br />
                  continua por dentro.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-[44ch] leading-relaxed text-warmgray">
                  Medida, encaixe, ferragem, montagem. É no uso diário que o móvel precisa continuar
                  funcionando bem.
                </p>
              </Reveal>
            </div>
            <RevealImage
              src={photos.gabineteBanheiro}
              alt="Gabinete de banheiro amadeirado com gavetas e bancada de pedra"
              className="md:col-span-7 aspect-[4/5] md:aspect-[3/2]"
              position="55% 55%"
            />
          </div>

          <div className="mx-auto mt-12 grid w-full max-w-[1440px] gap-4 px-5 md:mt-20 md:grid-cols-12 md:gap-6 md:px-10">
            <figure className="md:col-span-4 md:col-start-3">
              <RevealImage
                src={photos.espelhoMadeira}
                alt="Espelho com moldura de madeira, prateleira e quatro pontos de luz"
                className="aspect-[4/3]"
                position="50% 42%"
              />
              <figcaption className="label-tech mt-3 text-warmgray">Espelho em madeira</figcaption>
            </figure>
            <figure className="md:col-span-3 md:col-start-8 md:pt-16">
              <RevealImage
                src={photos.painelComPlanta}
                alt="Painel de TV de madeira com rack, portas claras e planta ao lado"
                className="aspect-[3/4]"
                position="50% 50%"
              />
              <figcaption className="label-tech mt-3 text-warmgray">Painel de TV</figcaption>
            </figure>
          </div>
        </section>

        {/* PROCESSO */}
        <section id="processo" className="w-full bg-softwhite py-20 md:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <Reveal>
              <h2 className="display-lg text-foreground">
                Da primeira conversa
                <br />à instalação.
              </h2>
            </Reveal>
            <div className="mt-14 border-t border-border md:mt-24">
              {etapas.map((e, i) => (
                <Reveal
                  key={e.n}
                  delay={i * 0.06}
                  className="grid gap-3 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-12"
                >
                  <p className="font-editorial text-[clamp(2rem,3.2vw,3rem)] text-taupe md:col-span-2">
                    {e.n}
                  </p>
                  <h3 className="label-tech text-foreground md:col-span-4">{e.t}</h3>
                  <p className="max-w-[48ch] leading-relaxed text-muted-foreground md:col-span-6">
                    {e.d}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* MÓVEIS SOB MEDIDA */}
        <section className="w-full border-y border-border bg-offwhite py-20 md:py-28">
          <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:grid-cols-12 md:items-end md:px-10">
            <Reveal className="md:col-span-7">
              <h2 className="display-lg text-foreground">
                Feito sob medida
                <br />
                para o seu espaço.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-5">
              <p className="max-w-[40ch] leading-relaxed text-muted-foreground">
                Armários, nichos e gavetas planejados para aproveitar o espaço e facilitar a rotina.
              </p>
            </Reveal>
          </div>
        </section>

        {/* AMBIENTES */}
        <section className="w-full bg-softwhite py-20 md:py-32">
          <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 md:grid-cols-12 md:items-center md:gap-16 md:px-10">
            <RevealImage
              src={photos.cozinhaPlanejada}
              alt="Cozinha planejada com armários brancos, nichos de madeira e bancada preta"
              className="md:col-span-7 aspect-[4/3]"
              position="45% 50%"
            />
            <div className="md:col-span-5">
              <Reveal>
                <p className="label-tech text-muted-foreground">Ambientes planejados</p>
                <h2 className="display-md mt-6 text-foreground">
                  Da cozinha ao banheiro.
                  <br />
                  Cada espaço tem sua medida.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-[44ch] leading-relaxed text-muted-foreground">
                  Cozinhas, painéis de TV, estantes e gabinetes feitos para a rotina da casa. Também
                  cuidamos do reparo e da restauração dos móveis que você quer conservar.
                </p>
                <a
                  href={whatsapp.ambientes}
                  target="_blank"
                  rel="noreferrer"
                  className="label-tech mt-10 inline-flex items-center gap-3 border border-foreground px-6 py-4 text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
                >
                  <FaWhatsapp className="size-4" aria-hidden="true" />
                  Planejar meu ambiente
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="w-full bg-offwhite py-20 md:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <div className="grid gap-12 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-5 md:pt-10">
                <Reveal>
                  <h2 className="display-lg text-foreground">
                    Sobre a Marquardt
                    <br />
                    Marcenaria e restaurações.
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-8 max-w-[46ch] leading-relaxed text-muted-foreground">
                    Na Barra do Rio Cerro, em Jaraguá do Sul, a Marquardt reúne marcenaria sob
                    medida e restauração de móveis. Um projeto novo, um reparo ou uma peça antiga: o
                    cuidado começa na conversa.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="label-tech mt-10 text-muted-foreground">
                    <span className="block">Empresa de empreendedoras.</span>
                    <span className="block">Móveis sob medida.</span>
                    <span className="block">Jaraguá do Sul, SC.</span>
                  </p>
                </Reveal>
              </div>
              <RevealImage
                src={photos.balcaoRustico}
                alt="Balcão de madeira em L com painéis verticais e prateleiras ao fundo"
                className="md:col-span-7 aspect-[4/5] md:aspect-[4/3]"
                position="50% 30%"
              />
            </div>

            <Reveal className="mt-20 border-t border-border pt-12 md:mt-28">
              <p className="display-md max-w-[24ch] text-warmbrown">
                Novos projetos. Móveis com história.
              </p>
            </Reveal>
          </div>
        </section>

        {/* AVALIAÇÕES */}
        <section className="w-full border-t border-border bg-softwhite py-20 md:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <Reveal className="md:col-span-7">
                <h2 className="display-lg text-foreground">
                  Quem recebe
                  <br />
                  percebe o cuidado.
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="md:col-span-5">
                <div className="flex items-baseline gap-4">
                  <p className="font-editorial text-[clamp(2.2rem,3.4vw,3.2rem)] text-foreground">
                    4,8 / 5
                  </p>
                  <span className="flex gap-1 text-taupe" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3" fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                </div>
                <p className="label-tech mt-3 text-muted-foreground">12 avaliações no Google</p>
              </Reveal>
            </div>

            <div className="mt-16 grid border-t border-border md:mt-24 md:grid-cols-3">
              {avaliacoes.map((a, i) => (
                <Reveal
                  key={a.autor}
                  delay={i * 0.08}
                  className="border-b border-border py-10 md:border-b-0 md:py-14 md:pr-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-10"
                >
                  <p className="font-editorial text-[clamp(1.35rem,1.8vw,1.7rem)] leading-snug text-foreground">
                    {a.texto}
                  </p>
                  <p className="label-tech mt-6 text-muted-foreground">{a.autor}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LOCALIZAÇÃO */}
        <section className="w-full border-t border-border bg-offwhite py-20 md:py-28">
          <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 md:grid-cols-12 md:items-end md:gap-16 md:px-10">
            <RevealImage
              src={photos.balcaoEscritorio}
              alt="Balcão de atendimento com gavetas e armários claros em escritório"
              className="md:col-span-8 aspect-[4/3] md:aspect-[16/9]"
              imgClassName="md:origin-left"
              position="50% 50%"
            />
            <Reveal delay={0.1} className="md:col-span-4">
              <p className="label-tech text-muted-foreground">Encontre a Marquardt</p>
              <address className="mt-6 not-italic leading-relaxed text-foreground">
                R. Elisabeth Steilein Rabock, 39
                <br />
                Barra do Rio Cerro
                <br />
                Jaraguá do Sul, SC · 89260-220
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block underline underline-offset-4"
                >
                  Ver no Google Maps
                </a>
              </address>
            </Reveal>
          </div>
        </section>

        {/* CTA FINAL */}
        <section id="contato" className="w-full bg-charcoal py-24 text-softwhite md:py-40">
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <Reveal>
              <h2 className="display-xl">
                Tem um ambiente
                <br />
                para resolver?
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-[42ch] leading-relaxed text-warmgray">
                Conte para a Marquardt sobre seu projeto, reparo ou restauração.
              </p>
              <a
                href={whatsapp.geral}
                target="_blank"
                rel="noreferrer"
                className="label-tech mt-12 inline-flex items-center gap-3 bg-softwhite px-7 py-5 text-charcoal transition-opacity hover:opacity-85"
              >
                <FaWhatsapp className="size-4" aria-hidden="true" />
                Falar sobre meu projeto
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-offwhite py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <img
              src="/imagens/logo-marquardt.webp"
              alt="Marquardt"
              width={280}
              height={78}
              loading="lazy"
              className="mb-4 h-auto w-[250px] max-w-full"
            />
            <p className="label-tech mt-2 text-muted-foreground">Marcenaria e restaurações</p>
          </div>
          <address className="not-italic md:col-span-3">
            <p className="leading-relaxed text-muted-foreground">
              R. Elisabeth Steilein Rabock, 39
              <br />
              Barra do Rio Cerro
              <br />
              Jaraguá do Sul, SC · 89260-220
            </p>
          </address>
          <div className="md:col-span-2">
            <p className="leading-relaxed text-muted-foreground">
              Atendimento
              <br />
              <a href={`tel:${phoneNumber}`} className="hover:text-foreground">
                {phoneLabel}
              </a>
            </p>
          </div>
          <div className="md:col-span-3">
            <dl
              className="mb-8 space-y-3 text-sm leading-relaxed text-muted-foreground"
              aria-label="Horários de atendimento"
            >
              {openingHours.map(({ label, hours }) => (
                <div key={label}>
                  <dt className="font-medium text-foreground">{label}</dt>
                  <dd>{hours}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center gap-5">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Localização da Marquardt no Google Maps"
                className="text-foreground transition-colors hover:text-taupe"
              >
                <MapPin className="size-5" />
              </a>
              <a
                href={whatsapp.geral}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp da Marquardt"
                className="text-foreground transition-colors hover:text-taupe"
              >
                <FaWhatsapp className="size-5" />
              </a>
            </div>
            <a
              href={whatsapp.geral}
              target="_blank"
              rel="noreferrer"
              className="label-tech mt-8 inline-block border border-foreground px-5 py-3 text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
            >
              Iniciar conversa
            </a>
          </div>
        </div>
        <div className="mx-auto mt-14 w-full max-w-[1440px] border-t border-border px-5 pt-6 md:px-10">
          <p className="label-tech text-muted-foreground">
            Marquardt Marcenaria e Restaurações, Jaraguá do Sul, SC
          </p>
        </div>
      </footer>
    </div>
  );
}
