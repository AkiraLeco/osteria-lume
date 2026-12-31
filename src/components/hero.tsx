import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, RestaurantInfo } from "@/lib/types";
import { LanguageLink } from "./language-link";
import { OpenStatus } from "./open-status";
import { ThemeToggle } from "./theme-toggle";
import { Topo } from "./topo";

type Props = { restaurant: RestaurantInfo; locale: Locale; dict: Dictionary; from: number };

export function Hero({ restaurant, locale, dict, from }: Props) {
  const { hero } = dict;
  return (
    <>
      <p className="aviso">{dict.footer.demo}</p>
      <Topo
        marca={restaurant.name}
        rotulo="Menu"
        links={[[dict.header.info, "#info"]]}
        acao={[dict.hero.seeMenu, "#cardapio"]}
      >
        <div className="flex items-center">
          <LanguageLink target={locale === "pt" ? "en" : "pt"} label={dict.header.switchLanguage} />
          <ThemeToggle labels={{ light: dict.header.themeLight, dark: dict.header.themeDark }} />
        </div>
      </Topo>
      <header className="capa" id="inicio">
        <Image src="/images/dishes/hero.jpg" alt="" width={1920} height={1440} priority sizes="(max-width: 959px) 250vw, 70vw" className="capa-foto" />
        <div className="capa-texto">
          <OpenStatus hours={restaurant.openingHours} labels={{ open: hero.openNow, closed: hero.closedNow }} />
          <h1 className="capa-titulo">
            {locale === "pt" ? "Massas frescas e pizzas" : "Fresh pasta and pizza"} <span>{locale === "pt" ? "de fermentação lenta" : "with slow fermentation"}</span>
          </h1>
          <p className="capa-frase">{restaurant.about[locale]}</p>
          <p className="capa-preco">{locale === "pt" ? "Pratos a partir de" : "Dishes from"} <strong>R$ {from}</strong></p>
          <div className="capa-botoes">
            <a href="#cardapio">{hero.seeMenu}</a>
          </div>
        </div>
      </header>
    </>
  );
}
