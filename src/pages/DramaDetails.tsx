import { Link, useParams } from "react-router-dom";
import { dramas, type Drama } from "@/data/dramas";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ReviewSection from "@/components/ReviewSection";
import FavoriteButton from "@/components/FavoriteButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import DramaCard from "@/components/DramaCard";

const BASE_PATH = "/dorama-blossom-voyage";

type ArticleSection = {
  title: string;
  paragraphs: string[];
};

type FloresArticle = {
  intro: string;
  techDetails: string[];
  sections: ArticleSection[];
};

const joinWithAnd = (items: string[]) => {
  if (items.length === 0) {
    return "";
  }
  if (items.length === 1) {
    return items[0];
  }
  if (items.length === 2) {
    return `${items[0]} e ${items[1]}`;
  }
  const prefix = items.slice(0, -1).join(", ");
  const last = items[items.length - 1];
  return `${prefix} e ${last}`;
};

const buildFloresDoDestinoArticle = (drama: Drama): FloresArticle => {
  const platformNames = joinWithAnd(drama.platforms.map((platform) => platform.name));

  return {
    intro: `Flores do Destino é um dorama coreano que combina o ritmo melodioso das narrativas românticas com a delicadeza visual de Kyoto. Lançado em ${drama.year}, o título acompanha Sakura Yamamoto, uma florista talentosa, e Haruto Tanaka, um fotógrafo solitário, em uma jornada emocional que começa durante o hanami. Cada episódio utiliza cores suaves, planos contemplativos e a presença simbólica das flores de cerejeira para reforçar o tom esperançoso da trama. Mais do que um romance, a série oferece um olhar sensível sobre segundas chances, sobre a importância de olhar para o outro com gentileza e sobre a força que surge quando compartilhamos as próprias cicatrizes. O resultado é uma produção que dialoga com fãs veteranos de K-dramas, mas também conquista novos espectadores com uma história acessível, poética e profundamente humana.`,
    techDetails: [
      `Título original: ${drama.title}`,
      `Episódios: ${drama.episodes}`,
      `Ano de lançamento: ${drama.year}`,
      "Ambientação principal: Kyoto, Japão",
      `Plataformas oficiais: ${platformNames}`,
    ],
    sections: [
      {
        title: "Panorama Geral de Flores do Destino",
        paragraphs: [
          "Desde o primeiro capítulo, Flores do Destino estabelece um equilíbrio cuidadoso entre drama romântico e slice of life, dois gêneros que definem parte do sucesso dos doramas coreanos modernos. A direção aposta em cenas observacionais, mostrando Sakura cuidando da floricultura da família enquanto Haruto percorre Kyoto em busca da fotografia perfeita. A narrativa desacelera os momentos cruciais, permitindo que o espectador absorva cada gesto hesitante, cada sorriso tímido e cada metáfora floral que surge no caminho dos protagonistas. Essa escolha reforça o caráter contemplativo da obra e cria uma sensação de intimidade que torna fácil torcer por esse casal improvável.",
          "A sinopse apresenta a premissa de duas almas que cruzam caminho durante a temporada das cerejeiras, porém a série vai além ao mapear com delicadeza os traumas pessoais que cada um carrega. Sakura perdeu a mãe e tenta preservar o legado da loja de flores, enquanto Haruto vive isolado após um acidente que arruinou sua confiança profissional. Ao longo dos dez episódios, os roteiristas exploram como pequenos encontros, bilhetes deixados nas embalagens de flores e sessões fotográficas improvisadas transformam admiração em cumplicidade. O público acompanha uma história sobre recomeços que não ignora a dor, mas a ressignifica em beleza.",
        ],
      },
      {
        title: "Personagens que Transbordam Emoção",
        paragraphs: [
          "Sakura Yamamoto, vivida com doçura por Kasumi Arimura, é a personificação da perseverança silenciosa. Seu olhar é ao mesmo tempo firme e cheio de ternura, e cada arranjo floral revela o cuidado que ela dedica aos clientes e aos amigos que frequentam a loja. Já Haruto Tanaka ganha camadas profundas na interpretação contida de Takeru Satoh; o fotógrafo observa o mundo atrás das lentes porque teme se ferir novamente, mas encontra em Sakura uma parceira que o inspira a voltar a confiar nos próprios instintos artísticos. Os dois atores entregam uma química que não depende de gestos grandiosos, e sim de conversas sinceras e silêncios confortáveis.",
          "Além do casal central, Flores do Destino investe em personagens de apoio que ampliam o alcance emocional da história. Kenji, vivido por Kento Yamazaki, oferece alívio cômico sem fugir da complexidade, pois lida com suas próprias dúvidas sobre carreira e amizade. Há também a figura sábia da avó de Sakura, responsável por diálogos cheios de tradição, e os clientes habituais que transformam a floricultura em um ponto de encontro comunitário. Cada figura secundária contribui para mostrar como redes de afeto podem curar feridas antigas, reforçando a mensagem otimista do dorama.",
        ],
      },
      {
        title: "Kyoto Como Palco Cinematográfico",
        paragraphs: [
          "Kyoto, com suas ruas históricas e templos repletos de simetria, não é apenas cenário; é personagem atuante em Flores do Destino. A fotografia explora ao máximo o contraste entre as luzes noturnas da cidade e o brilho translúcido das pétalas de cerejeira, criando quadros que poderiam ser pendurados em uma galeria. As sequências externas fazem uso de planos longos e profundidade de campo generosa, convidando o espectador a desacelerar junto com os protagonistas. Essa estética reforça o sentimento de que cada encontro acontece no tempo exato que o destino preparou.",
          "A escolha de situar o enredo no bairro tradicional de Gion e nas margens do rio Kamo também acrescenta camadas simbólicas ao drama. Haruto captura fotografias de lanternas flutuantes enquanto Sakura distribui arranjos inspirados nos festivais locais, unindo tradição e contemporaneidade. O design de produção cuida dos mínimos detalhes, dos quimonos modernizados aos cadernos de esboço, para que a atmosfera cultural seja respeitosa e envolvente. Tudo isso faz da série um convite irresistível para quem aprecia viagens sensoriais através da tela.",
        ],
      },
      {
        title: "Temas que Ressoam com o Mundo",
        paragraphs: [
          "Os temas centrais de Flores do Destino dialogam com experiências universais: luto, solitude, autoaceitação e a esperança de encontrar alguém capaz de enxergar nossas vulnerabilidades. Diferentemente de romances que romantizam o sofrimento, este dorama coreano trata a dor como algo que precisa ser acolhido. Há episódios em que Sakura reconhece o peso de assumir a empresa familiar, enquanto Haruto admite a ansiedade crônica causada por críticas passadas. Essa honestidade emocional aproxima o público das personagens e gera identificação imediata.",
          "A série também discute o poder terapêutico da arte. Os arranjos florais de Sakura atuam como cartas não ditas, traduzindo sentimentos de clientes que não encontram palavras. As fotografias de Haruto registram instantes efêmeros que, quando reunidos, contam histórias de superação. Ao unir essas duas linguagens, Flores do Destino sugere que criar beleza é uma forma de resistência. Não por acaso, muitos fãs relatam sentir vontade de reencontrar hobbies esquecidos após assistir à série, prova de que a narrativa inspira transformações para além da tela.",
        ],
      },
      {
        title: "Por Que Flores do Destino Merece Estar na Sua Lista",
        paragraphs: [
          "Flores do Destino merece entrar na sua lista de maratonas porque oferece uma experiência completa: romance cativante, visuais sofisticados e trilha sonora que mistura baladas coreanas com instrumentos tradicionais japoneses. Cada episódio encerra com cliffhangers suaves, suficientes para manter a curiosidade sem recorrer a reviravoltas artificiais. O drama também dosa bem o tempo de tela para personagens secundários, garantindo que nenhuma subtrama pareça descartável. É uma série perfeita para quem busca conforto, mas não abre mão de profundidade.",
          "Disponível em plataformas como Netflix e Viki, a produção se beneficia de legendas cuidadosas que preservam nuances culturais, tornando a história acessível para públicos de diferentes países. Se você gosta de romances contemplativos, histórias de crescimento pessoal e cenários deslumbrantes, Flores do Destino entrega tudo isso com acabamento primoroso. Prepare o chá, reserve algumas horas e permita-se florescer junto com Sakura e Haruto. Ao final, é provável que você queira compartilhar essa jornada com amigos e revisitar os episódios para descobrir novos detalhes escondidos em cada quadro.",
        ],
      },
    ],
  };
};

const DramaDetails = () => {
  const { id } = useParams();
  const drama = dramas.find((item) => item.id === id);

  if (!drama) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Dorama não encontrado</h1>
          <Button asChild>
            <Link to="/catalog">Voltar ao catálogo</Link>
          </Button>
        </div>
      </div>
    );
  }

  const heroImageUrl = `${BASE_PATH}${drama.image}`;
  const relatedDramas = dramas.filter((item) => item.id !== drama.id && item.country === drama.country).slice(0, 3);
  const floresArticle = drama.id === "flores-do-destino" ? buildFloresDoDestinoArticle(drama) : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 sm:pt-24">
        <section className="relative h-[50vh] sm:h-[60vh] overflow-hidden rounded-b-[2.5rem]">
          <img src={heroImageUrl} alt={drama.title} className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <FavoriteButton dramaId={drama.id} className="absolute top-6 right-6" />
        </section>

        <div className="container mx-auto px-4 sm:px-6 -mt-24 sm:-mt-32 pb-16 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-6 hover:bg-accent/60 w-full sm:w-auto justify-start">
              <Link to="/catalog" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Voltar ao catálogo
              </Link>
            </Button>

            <Card className="rounded-3xl border border-border/60 bg-card/95 backdrop-blur-sm shadow-elegant">
              <CardContent className="p-6 sm:p-10 space-y-8">
                <header className="space-y-4 text-center sm:text-left">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-foreground">
                    {drama.title}
                  </h1>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-muted-foreground">
                    <span>{drama.country}</span>
                    <span className="text-border">•</span>
                    <span>{drama.year}</span>
                    <span className="text-border">•</span>
                    <span>{drama.episodes} episódios</span>
                  </div>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {drama.genre.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full bg-accent text-accent-foreground px-4 py-1 text-sm font-medium tracking-wide"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-playfair font-bold text-foreground">Sinopse</h2>
                  <p className="text-foreground/80 leading-relaxed">{drama.synopsis}</p>
                </section>

                {floresArticle && (
                  <article className="space-y-8 border border-border/50 rounded-3xl bg-background/60 p-6 sm:p-8 shadow-card">
                    <header className="space-y-4">
                      <h2 className="text-2xl font-playfair font-bold text-foreground">Artigo Especial</h2>
                      <p className="text-foreground/80 leading-relaxed">{floresArticle.intro}</p>
                      <ul className="grid gap-2 text-sm text-foreground/70 sm:grid-cols-2">
                        {floresArticle.techDetails.map((detail) => (
                          <li key={detail} className="rounded-lg bg-accent/40 px-4 py-2">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </header>
                    {floresArticle.sections.map((section) => (
                      <section key={section.title} className="space-y-4">
                        <h3 className="text-xl font-semibold text-foreground">{section.title}</h3>
                        {section.paragraphs.map((paragraph, index) => (
                          <p key={index} className="text-foreground/80 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </section>
                    ))}
                  </article>
                )}

                <section className="space-y-4">
                  <h2 className="text-2xl font-playfair font-bold text-foreground">Elenco Principal</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {drama.cast.map((actor) => (
                      <div
                        key={actor.name}
                        className="flex items-center gap-3 rounded-2xl bg-accent/30 p-4 shadow-inner"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-romantic text-lg font-bold text-white">
                          {actor.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{actor.name}</p>
                          <p className="text-sm text-muted-foreground">{actor.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-playfair font-bold text-foreground">Onde Assistir</h2>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {drama.platforms.map((platform) => (
                      <Button
                        key={platform.name}
                        asChild
                        className="flex-1 min-w-[220px] rounded-full gradient-romantic text-base font-semibold text-white shadow-soft hover:opacity-90"
                      >
                        <a
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          Assistir no {platform.name}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    ))}
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 min-w-[220px] rounded-full border-border/70 text-base font-semibold"
                    >
                      <a href={drama.trailerUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <Play className="h-4 w-4" />
                        Ver trailer
                      </a>
                    </Button>
                  </div>
                </section>
              </CardContent>
            </Card>

            <div className="mt-10">
              <ReviewSection dramaId={drama.id} />
            </div>

            {relatedDramas.length > 0 && (
              <section className="mt-16 mb-8">
                <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-foreground mb-6">
                  Você também pode gostar de...
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                  {relatedDramas.map((relatedDrama) => (
                    <DramaCard key={relatedDrama.id} drama={relatedDrama} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DramaDetails;
