"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Heart } from "lucide-react";
import { films, posterBase } from "../data/now-showing";
import { DisabledLink } from "./disabled-link";

export function NowShowing() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section className="movies-section" aria-labelledby="movies-title">
      <div className="section-heading">
        <DisabledLink href="https://www.pathe.fr/films">
          <h2 id="movies-title">Films au cinéma</h2>
          <ChevronRight size={20} />
        </DisabledLink>
        <div className="rail-controls">
          <button
            onClick={() =>
              rail.current?.scrollBy({ left: -600, behavior: "smooth" })
            }
            aria-label="Films précédents"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() =>
              rail.current?.scrollBy({ left: 600, behavior: "smooth" })
            }
            aria-label="Films suivants"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div className="movie-rail" ref={rail}>
        {films.map((film) => (
          <DisabledLink
            className="movie-card"
            href={`https://www.pathe.fr/films/${film.slug}`}
            key={film.id}
          >
            <div className="poster">
              <img src={posterBase + film.id} alt={film.title} />
              {film.badge && (
                <span
                  className={`badge ${film.badge === "Nouveau" ? "new" : "favorite"}`}
                >
                  {film.badge === "Coup de Cœur" && (
                    <Heart size={14} fill="#ffb719" color="#ffb719" />
                  )}{" "}
                  {film.badge}
                </span>
              )}
              {film.fresh && <span className="badge new second">Nouveau</span>}
            </div>
            <h3>{film.title}</h3>
          </DisabledLink>
        ))}
      </div>
      <DisabledLink className="all-films" href="https://www.pathe.fr/films">
        Voir tous les films <ArrowRight size={17} />
      </DisabledLink>
    </section>
  );
}
