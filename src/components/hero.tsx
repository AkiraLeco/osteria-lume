import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, RestaurantInfo } from "@/lib/types";
import { LanguageLink } from "./language-link";
import { OpenStatus } from "./open-status";
import { ThemeToggle } from "./theme-toggle";
import { Topo } from "./topo";

type Props = { restaurant: RestaurantInfo; locale: Locale; dict: Dictionary; dishes: number };

export function Hero({ restaurant, locale, dict, dishes }: Props) {
  // A frase da casa vira o título: a parte depois da vírgula sai colorida.
  const [first, ...rest] = restaurant.tagline[locale].split(", ");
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
        <Image src="/images/dishes/hero.jpg" alt="" width={1920} height={1440} priority sizes="100vw" className="capa-foto" />
        <div className="capa-texto">
          <OpenStatus hours={restaurant.openingHours} labels={{ open: hero.openNow, closed: hero.closedNow }} />
          <p className="rotulo pt-4">{hero.eyebrow}</p>
          <h1 className="capa-titulo">
            {first}
            {rest.length > 0 && ","} <span>{rest.join(", ")}</span>
          </h1>
          <p className="capa-frase">{restaurant.about[locale]}</p>
          <div className="capa-botoes">
            <a href="#cardapio">{hero.seeMenu}</a>
            <a href="#info">{dict.header.info}</a>
          </div>
          <ul className="capa-fatos">
            <li>
              <strong>
                {dishes} {hero.dishes}
              </strong>
              <span>{hero.dishesNote}</span>
            </li>
            <li>
              <strong>{hero.filters}</strong>
              <span>{hero.filtersNote}</span>
            </li>
            <li>
              <strong>{hero.languages}</strong>
              <span>{hero.languagesNote}</span>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
