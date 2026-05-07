import { useTranslation } from "react-i18next";
import { Typography } from "../../components/Typography";
import { ThemeSelector } from "../../components/ThemeSelector";
import { LanguageSelector } from "../../components/LanguageSelector";
import { Surface } from "../../components/Surface";

export const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen bg-background text-neutral transition-colors duration-300 overflow-hidden">
      {/* 🟢 Elementos Decorativos de Fundo (Para testar o Liquid Glass) */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-600/40 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/4 -right-40 w-[400px] h-[400px] bg-purple-600/40 rounded-full blur-[100px]" />
      <div className="absolute bottom-10 left-1/2 w-[300px] h-[300px] bg-pink-500/30 rounded-full blur-[80px]" />
      {/* Conteúdo Principal (z-10 para ficar acima do fundo) */}
      <div className="relative z-10 flex flex-col items-center p-6 md:p-10">
        {/* 🟢 CABEÇALHO (Navbar Simplificada) com Liquid Glass */}
        <header className="w-full max-w-7xl mb-12">
          <Surface
            variant="glass"
            rounded="xl"
            padding="md"
            className="flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center gap-3">
              {/* Logo ou Ícone do Sistema */}
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                <Typography variant="h2" className="text-white">
                  DS
                </Typography>
              </div>
              <Typography
                variant="h2"
                font="roboto"
                className="text-primary tracking-tight font-bold"
              >
                {t("home.appTitle")}
              </Typography>
            </div>

            <div className="flex gap-4">
              {/* Seletores usando Surface internamente */}
              <LanguageSelector />
              <ThemeSelector />
            </div>
          </Surface>
        </header>

        {/* 🟢 CORPO DA PÁGINA */}
        <main className="w-full max-w-7xl flex flex-col gap-10">
          {/* SEÇÃO 1: Introdução */}
          <section className="flex flex-col gap-4 text-center items-center max-w-3xl mx-auto">
            <Typography
              variant="caption"
              className="uppercase font-bold text-tertiary tracking-widest"
            >
              {t("home.introCaption")}
            </Typography>
            <Typography
              variant="h1"
              font="roboto"
              className="text-5xl font-extrabold tracking-tighter leading-tight text-neutral"
            >
              {t("home.introTitle")}
            </Typography>
            <Typography
              variant="body"
              className="text-lg text-secondary max-w-2xl"
            >
              {t("home.introDesc")}
            </Typography>
          </section>

          {/* SEÇÃO 2: Testes de Tipografia e Cores */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bloco 1: Escala Tipográfica */}
            <Surface
              variant="solid"
              rounded="xl"
              padding="lg"
              className="flex flex-col gap-5 border border-neutral/5"
            >
              <Typography
                variant="h3"
                className="border-b border-neutral/10 pb-2 mb-2 text-primary"
              >
                {t("home.typoSection")}
              </Typography>
              <Typography variant="h1">{t("home.typo.h1")}</Typography>
              <Typography variant="h2">{t("home.typo.h2")}</Typography>
              <Typography variant="h3">{t("home.typo.h3")}</Typography>
              <Typography variant="body">{t("home.typo.body")}</Typography>
              <Typography variant="caption">
                {t("home.typo.caption")}
              </Typography>
            </Surface>

            {/* Bloco 2: Variações de Fonte e Pesos */}
            <Surface
              variant="solid"
              rounded="xl"
              padding="lg"
              className="flex flex-col gap-6"
            >
              <Typography
                variant="h3"
                className="border-b border-neutral/10 pb-2 mb-2 text-primary"
              >
                {t("home.fontSection")}
              </Typography>

              <div className="flex flex-col gap-2">
                <Typography variant="caption" className="text-tertiary">
                  Inter (Sans)
                </Typography>
                <Typography variant="body" font="sans" className="font-light">
                  Font Weight Light (300)
                </Typography>
                <Typography variant="body" font="sans" className="font-regular">
                  Font Weight Regular (400)
                </Typography>
                <Typography variant="body" font="sans" className="font-medium">
                  Font Weight Medium (500)
                </Typography>
                <Typography variant="body" font="sans" className="font-bold">
                  Font Weight Bold (700)
                </Typography>
                <Typography
                  variant="body"
                  font="sans"
                  className="italic font-regular"
                >
                  Font Style Italic (True)
                </Typography>
              </div>

              <div className="flex flex-col gap-2 border-t border-neutral/10 pt-4">
                <Typography variant="caption" className="text-tertiary">
                  Roboto
                </Typography>
                <Typography
                  variant="h3"
                  font="roboto"
                  className="font-bold tracking-tight text-3xl"
                >
                  Roboto Bold H3
                </Typography>
                <Typography
                  variant="body"
                  font="roboto"
                  className="font-regular"
                >
                  Roboto Body Texto.
                </Typography>
              </div>
            </Surface>
          </section>

          {/* SEÇÃO 3: Testes de Surface (Liquid Glass vs Solid) */}
          <section className="flex flex-col gap-6">
            <Typography variant="h3" className="text-primary">
              {t("home.surfaceSection")}
            </Typography>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Exemplo Solid (Padrão) */}
              <Surface variant="solid" padding="lg">
                <Typography variant="h3" className="font-bold mb-2">
                  Sólido
                </Typography>
                <Typography variant="body" className="text-secondary">
                  Fundo opaco (`bg-surface`). Ideal para leitura clara e
                  performance. Reage suavemente à troca de tema.
                </Typography>
              </Surface>

              {/* Exemplo Liquid Glass (Sobre o Fundo Decorativo) */}
              <Surface variant="glass" padding="lg" className="border-white/20">
                <Typography
                  variant="h3"
                  className="font-bold mb-2 text-neutral"
                >
                  Liquid Glass
                </Typography>
                <Typography variant="body" className="text-secondary/80">
                  Fundo semi-transparente com `backdrop-blur`. Cria profundidade
                  sobre elementos coloridos.
                </Typography>
              </Surface>

              {/* Exemplo Ghost */}
              <Surface variant="ghost" padding="lg">
                <Typography variant="h3" className="font-bold mb-2">
                  Ghost
                </Typography>
                <Typography variant="body" className="text-secondary">
                  Sem fundo ou borda. Útil para organizar conteúdo sem criar
                  barreiras visuais.
                </Typography>
              </Surface>
            </div>
          </section>

          {/* SEÇÃO 4: Exemplo de Componentes Reais (Dashboard Card) */}
          <section className="flex flex-col gap-6 mb-16">
            <Typography variant="h3" className="text-primary">
              {t("home.componentsSection")}
            </Typography>

            <div className="w-full md:w-1/2">
              <Surface
                variant="glass"
                padding="lg"
                className="shadow-2xl shadow-primary/10 border-white/20"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <Typography
                      variant="h2"
                      font="roboto"
                      className="font-extrabold text-3xl text-neutral"
                    >
                      €12.450,80
                    </Typography>
                    <div className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold">
                      +5.2%
                    </div>
                  </div>
                  <Typography variant="body" className="text-secondary">
                    {t("home.cardExampleDesc")}
                  </Typography>
                  <button className="w-full p-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">
                    {t("home.cardExampleButton")}
                  </button>
                </div>
              </Surface>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
