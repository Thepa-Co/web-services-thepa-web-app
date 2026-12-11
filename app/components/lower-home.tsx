"use client";

import { DisabledLink } from "./disabled-link";

import { useRef } from "react";
import { Brand } from "./brand";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { MovieRow } from "./movie-row";
import { SiteFooter } from "./site-footer";

import { homeMovies, news, popular, upcoming } from "../data/home-content";

export function LowerHome() {
  const homeRow = useRef<HTMLDivElement>(null);
  return (
    <>
      <section className="news-section">
        <div className="lower-heading">
          <DisabledLink href="https://www.pathe.fr/actualites">
            <h2>Actualités</h2>
            <ChevronRight size={20} />
          </DisabledLink>
        </div>
        <div className="news-grid">
          {news.map((item) => (
            <article
              className="news-card"
              key={item.title}
              style={{
                backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.92), transparent 80%), url("${item.image}")`,
              }}
            >
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <DisabledLink href={item.href} className="button button-yellow">
                  En savoir plus
                </DisabledLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <MovieRow
        title="Les plus attendus"
        href="https://www.pathe.fr/popular"
        movies={popular}
        ranked
      />
      <MovieRow
        title="Prochaines sorties au cinéma"
        href="https://www.pathe.fr/sorties-cinema"
        movies={upcoming}
      />
      <section className="pathe-home">
        <div className="home-intro">
          <h2>PROLONGEZ L’EXPÉRIENCE THÉPA CHEZ VOUS AVEC</h2>
          <Brand home />
          <p>
            Découvrez l'offre VOD des cinémas ThéPa : des milliers de films
            disponibles en location ou à l'achat, sans abonnement, ni publicité.
          </p>
        </div>
        <div className="home-rail-wrap">
          <div className="lower-rail" ref={homeRow}>
            {homeMovies.map((item) => (
              <DisabledLink
                className="lower-movie"
                key={item.title}
                href={item.href}
              >
                <div className="lower-poster">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="lower-movie-title">{item.title}</div>
              </DisabledLink>
            ))}
          </div>
          <button
            className="home-next"
            onClick={() =>
              homeRow.current?.scrollBy({ left: 600, behavior: "smooth" })
            }
            aria-label="Films ThéPa Home suivants"
          >
            <ChevronRight />
          </button>
        </div>
        <DisabledLink
          className="home-button"
          href="https://www.pathehome.com/fr/fr"
        >
          Découvrir ThéPa Home <ArrowUpRight size={20} />
        </DisabledLink>
      </section>
      <SiteFooter />
    </>
  );
}
