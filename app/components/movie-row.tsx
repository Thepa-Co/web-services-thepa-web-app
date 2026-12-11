"use client";

import { DisabledLink } from "./disabled-link";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Movie } from "../data/home-content";

export function MovieRow({
  title,
  href,
  movies,
  ranked = false,
}: {
  title: string;
  href: string;
  movies: Movie[];
  ranked?: boolean;
}) {
  const row = useRef<HTMLDivElement>(null);
  return (
    <section className={`lower-row ${ranked ? "ranked-row" : ""}`}>
      <div className="lower-heading">
        <DisabledLink href={href}>
          <h2>{title}</h2>
          <ChevronRight size={20} />
        </DisabledLink>
        <div className="lower-controls">
          <button
            onClick={() =>
              row.current?.scrollBy({ left: -600, behavior: "smooth" })
            }
            aria-label={`${title} : précédents`}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() =>
              row.current?.scrollBy({ left: 600, behavior: "smooth" })
            }
            aria-label={`${title} : suivants`}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="lower-rail" ref={row}>
        {movies.map((item, index) => (
          <DisabledLink
            className={`lower-movie ${ranked ? "ranked-movie" : ""}`}
            href={item.href}
            key={item.title}
          >
            {ranked && <span className="rank">{index + 1}</span>}
            <div className="lower-poster">
              <img src={item.image} alt={item.title} loading="lazy" />
            </div>
            <div className="lower-movie-title">{item.title}</div>
            {ranked && <div className="release-date">{item.date}</div>}
          </DisabledLink>
        ))}
      </div>
    </section>
  );
}
