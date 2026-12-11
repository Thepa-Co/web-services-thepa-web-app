"use client";

import { DisabledLink } from "./disabled-link";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Film,
  Heart,
  MapPin,
  Menu,
  Plus,
  Search,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import { LowerHome } from "./lower-home";
import { NowShowing } from "./now-showing";
import { Brand } from "./brand";
import { cinemas, films } from "../data/now-showing";

export default function Home() {
  const [saved, setSaved] = useState(false);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const [cinema, setCinema] = useState("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  function locate() {
    if (!navigator.geolocation) {
      setLocationMessage("La géolocalisation n'est pas disponible.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setCinemaOpen(true);
        setLocationMessage("Choisissez un cinéma près de vous.");
      },
      () =>
        setLocationMessage(
          "Autorisez la géolocalisation pour trouver un cinéma.",
        ),
    );
  }

  return (
    <main>
      <section className="hero">
        <picture className="hero-image">
          <source
            media="(max-width: 700px)"
            srcSet="https://media.pathe.fr/home/featuring/mobile_backdrop/283729/lg/1/web-mobile-ruy-blas.jpg"
          />
          <img
            src="https://media.pathe.fr/home/featuring/backdrop/283727/lg/1/web-desktop-ruy-blas.jpg"
            alt="Ruy Blas"
          />
        </picture>
        <div className="hero-shade" />
        <header className="header">
          <DisabledLink className="brand" href="/" aria-label="ThéPa, accueil">
            <Brand />
          </DisabledLink>
          <nav className="desktop-nav" aria-label="Navigation principale">
            <DisabledLink className="active" href="https://www.pathe.fr/films">
              Films
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/cinemas">
              Cinémas
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/offres">
              Offres
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/en-famille">
              En famille
            </DisabledLink>
            <DisabledLink
              className="cinepass"
              href="https://www.pathe.fr/cinepass"
            >
              <span className="pass-mark" aria-hidden="true">
                THÉ
                <br />
                PASS
              </span>{" "}
              ThéPass
            </DisabledLink>
            <DisabledLink href="https://www.pathehome.com/fr/fr">
              ThéPa Home <ArrowUpRight size={17} />
            </DisabledLink>
            <DisabledLink href="https://location.pathe.fr/">
              Location de salles <ArrowUpRight size={17} />
            </DisabledLink>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Rechercher"
              title="Rechercher"
            >
              <Search size={19} />
            </button>
            <DisabledLink
              className="icon-button"
              href="https://www.pathe.fr/compte"
              aria-label="Mon compte"
              title="Mon compte"
            >
              <UserRound size={20} />
            </DisabledLink>
            <button className="language">
              FR <ChevronDown size={15} />
            </button>
            <button
              className="mobile-menu icon-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </header>
        {searchOpen && (
          <div className="search-panel">
            <Search size={20} />
            <input
              autoFocus
              placeholder="Rechercher un film, un cinéma..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button
              onClick={() => {
                setSearchOpen(false);
                setQuery("");
              }}
              aria-label="Fermer la recherche"
            >
              <X size={20} />
            </button>
            {query && (
              <div className="search-results">
                {films
                  .filter((film) =>
                    film.title.toLowerCase().includes(query.toLowerCase()),
                  )
                  .map((film) => (
                    <DisabledLink
                      key={film.id}
                      href={`https://www.pathe.fr/films/${film.slug}`}
                    >
                      {film.title}
                      <ChevronRight size={16} />
                    </DisabledLink>
                  ))}
              </div>
            )}
          </div>
        )}
        {menuOpen && (
          <nav className="mobile-nav">
            <DisabledLink href="https://www.pathe.fr/films">Films</DisabledLink>
            <DisabledLink href="https://www.pathe.fr/cinemas">
              Cinémas
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/offres">
              Offres
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/cinepass">
              ThéPass
            </DisabledLink>
            <DisabledLink href="https://www.pathehome.com/fr/fr">
              ThéPa Home
            </DisabledLink>
          </nav>
        )}
        <div className="hero-content">
          <img
            className="film-logo"
            src="https://media.pathe.fr/home/featuring/logo/283731/lg/1/web-logo-ruy-blas.png"
            alt="Ruy Blas, Victor Hugo"
          />
          <div className="hero-buttons">
            <DisabledLink
              className="button button-yellow"
              href="https://www.pathe.fr/films/ruy-blas-comedie-francaise-54411"
            >
              <Ticket size={19} /> Réserver maintenant
            </DisabledLink>
            <button
              className="button button-grey"
              onClick={() => setSaved(!saved)}
            >
              {saved ? <Check size={19} /> : <Plus size={19} />}{" "}
              {saved ? "Dans ma liste" : "Ma liste"}
            </button>
          </div>
        </div>
        <div className="cinema-wrap">
          <div className="cinema-selector">
            <span className="where">Où ?</span>
            <button
              className="cinema-placeholder"
              onClick={() => setCinemaOpen(!cinemaOpen)}
            >
              {cinema || "Sélectionnez votre cinéma"}
              <ChevronDown size={17} />
            </button>
            <div className="cinema-actions">
              <button onClick={locate}>
                <MapPin size={19} /> Autour de moi
              </button>
              <button
                onClick={() => {
                  setCinemaOpen(true);
                  setLocationMessage("Sélectionnez votre cinéma favori.");
                }}
              >
                <Heart size={19} /> Cinémas favoris
              </button>
            </div>
          </div>
          {cinemaOpen && (
            <div className="cinema-dropdown">
              <div className="dropdown-heading">
                Choisissez votre cinéma{" "}
                <button
                  onClick={() => setCinemaOpen(false)}
                  aria-label="Fermer"
                >
                  <X size={18} />
                </button>
              </div>
              <input
                placeholder="Rechercher un cinéma"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {cinemas
                .filter((item) =>
                  item.toLowerCase().includes(query.toLowerCase()),
                )
                .map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setCinema(item);
                      setCinemaOpen(false);
                      setQuery("");
                      setLocationMessage("");
                    }}
                  >
                    <MapPin size={16} />
                    {item}
                  </button>
                ))}
            </div>
          )}
          {locationMessage && (
            <p className="location-message">{locationMessage}</p>
          )}
        </div>
      </section>

      <NowShowing />

      <LowerHome />
      <nav className="bottom-nav" aria-label="Navigation mobile">
        <DisabledLink className="selected" href="https://www.pathe.fr/films">
          <Film />
          Films
        </DisabledLink>
        <DisabledLink href="https://www.pathe.fr/cinemas">
          <MapPin />
          Cinémas
        </DisabledLink>
        <DisabledLink href="https://www.pathe.fr/offres">
          <Ticket />
          Offres
        </DisabledLink>
        <DisabledLink href="https://c.pathe.fr/fr/tickets">
          <ArrowDown />
          Billets
        </DisabledLink>
      </nav>
    </main>
  );
}
