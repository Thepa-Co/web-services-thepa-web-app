import { DisabledLink } from "./disabled-link";
import {
  ChevronDown,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  MessageSquare,
  Music2,
  Youtube,
} from "lucide-react";
import { footerGroups } from "../data/home-content";
import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <section className="faq">
        <div className="faq-intro">
          <MessageSquare
            className="faq-icon"
            fill="#ffb719"
            color="#ffb719"
            size={32}
          />
          <div>
            <h2>Vous avez une question ?</h2>
            <p>Accédez à notre Aide en ligne pour trouver la réponse.</p>
            <DisabledLink href="https://www.pathe.fr/aide">
              Accéder au centre d'aide <ChevronRight size={18} />
            </DisabledLink>
          </div>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Quels sont les tarifs pour une place de cinéma ?{" "}
              <ChevronDown size={18} />
            </summary>
            <p>
              Pour consulter les tarifs de votre cinéma, accédez à l'onglet «
              Cinémas », sélectionnez le cinéma de votre choix, puis cliquez sur
              « Infos pratiques ». Les prix dépendent de l’expérience choisie et
              de votre profil.
            </p>
          </details>
          <details>
            <summary>
              Comment connaître les sorties cinéma ? <ChevronDown size={18} />
            </summary>
            <p>
              Les prochaines sorties cinéma sont mises en avant sur notre site
              et application. Rendez-vous dans la section « Films » pour tout
              savoir sur les films à venir, les bandes-annonces et les dates de
              sortie.
            </p>
          </details>
          <details>
            <summary>
              Comment puis-je m'abonner au ThéPass ? <ChevronDown size={18} />
            </summary>
            <p>
              Abonnez-vous ou un de vos proches depuis l'onglet ThéPass.
              Rendez-vous sur la page pour découvrir la programmation et les
              différentes offres.
            </p>
          </details>
        </div>
      </section>
      <div className="footer-content">
        <div className="footer-top">
          <Brand />
          <div className="footer-languages">
            <DisabledLink className="current" href="https://www.pathe.fr/">
              FR
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/en">EN</DisabledLink>
          </div>
        </div>
        <div className="footer-columns">
          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => (
                <DisabledLink
                  href={
                    href.startsWith("http")
                      ? href
                      : `https://www.pathe.fr${href}`
                  }
                  key={label}
                >
                  {label}
                </DisabledLink>
              ))}
            </div>
          ))}
          <div className="footer-column">
            <h3>Vous avez des questions ?</h3>
            <DisabledLink href="https://www.pathe.fr/aide">
              Centre d'aide
            </DisabledLink>
            <DisabledLink href="https://www.pathe.fr/aide/categorie/Abonnement">
              à propos du ThéPass
            </DisabledLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>ThéPa Cinémas Services © 2026 Tous droits réservés ®</span>
          <div className="socials">
            <DisabledLink
              aria-label="Facebook"
              href="https://www.facebook.com/pathecinemas"
            >
              <Facebook size={19} />
            </DisabledLink>
            <DisabledLink aria-label="X" href="https://x.com/pathecinemas">
              𝕏
            </DisabledLink>
            <DisabledLink
              aria-label="Instagram"
              href="https://www.instagram.com/pathecinemas/"
            >
              <Instagram size={19} />
            </DisabledLink>
            <DisabledLink
              aria-label="YouTube"
              href="https://www.youtube.com/@pathe.cinemas"
            >
              <Youtube size={20} />
            </DisabledLink>
            <DisabledLink
              aria-label="TikTok"
              href="https://www.tiktok.com/@pathecinemas"
            >
              <Music2 size={19} />
            </DisabledLink>
            <DisabledLink
              aria-label="LinkedIn"
              href="https://fr.linkedin.com/company/path%C3%A9"
            >
              <Linkedin size={19} />
            </DisabledLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
