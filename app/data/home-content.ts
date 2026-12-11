import { posterBase } from "./now-showing";
export type Movie = {
  title: string;
  image: string;
  href: string;
  date?: string;
};
const movie = (
  title: string,
  image: string,
  slug: string,
  date?: string,
): Movie => ({
  title,
  image: posterBase + image,
  href: `https://www.pathe.fr/films/${slug}`,
  date,
});

export const popular = [
  movie(
    "Spider-Man : (Brand New) Brand New Day",
    "HO00009347/poster/md/5/movie&uuid=2FB320E4-8811-4CFA-93E1-F321CAB86446",
    "spider-man-brand-new-brand-new-day-47729",
    "02 déc. 2026",
  ),
  movie(
    "Avengers : Doomsday",
    "HO00005283/poster/md/4/movie&uuid=BC9135E2-B223-47EA-AEC4-479514447197",
    "avengers-doomsday-19684",
    "16 déc. 2026",
  ),
  movie(
    "Dune : Troisième partie",
    "HO00010628/poster/md/2/movie&uuid=035396F1-FFF3-4D65-9274-374CC6035CF5",
    "dune-troisieme-partie-50828",
    "16 déc. 2026",
  ),
  movie(
    "Billie, à la croisée des mondes",
    "HO00010115/poster/md/5/movie&uuid=4D6DCD71-BFF4-454F-A1B9-4F8EDDAC3112",
    "billie-a-la-croisee-des-mondes-49511",
    "25 nov. 2026",
  ),
  movie(
    "Mon beau-père, ma belle-fille et moi",
    "HO00009862/poster/md/4/movie&uuid=178F88DD-D249-4C05-8320-B1D066E37A6C",
    "mon-beau-pere-ma-belle-fille-et-moi-48716",
    "25 nov. 2026",
  ),
  movie(
    "Astérix – Le Royaume de Nubie",
    "HO00009132/poster/md/2/movie&uuid=E35FA711-2C9E-4212-B857-3C5A9FC258A6",
    "asterix-le-royaume-de-nubie-46992",
    "02 déc. 2026",
  ),
  movie(
    "Jumanji : Bienvenue dans notre monde",
    "HO00008608/poster/md/1/movie&uuid=DC0C0320-B304-41E8-8901-992EDB525676",
    "jumanji-bienvenue-dans-notre-monde-43166",
    "23 déc. 2026",
  ),
  movie(
    "Changer l'eau des fleurs",
    "HO00010898/poster/md/1/movie&uuid=563D6CD3-857C-4212-9F4D-53B741F28F8B",
    "changer-l-eau-des-fleurs-51604",
    "09 déc. 2026",
  ),
  movie(
    "La séance Ciné Hits : Le Seigneur des Anneaux",
    "HO00008172/poster/md/40/movie&uuid=1BC410F4-CCF1-4EBE-B52A-C026FE1E998B",
    "la-seance-cine-hits-le-seigneur-des-anneaux-la-communaute-de-l-anneau-version-longue-42081",
    "20 nov. 2026",
  ),
  movie(
    "Paper Tiger",
    "HO00011411/poster/md/2/movie&uuid=E1FF482C-3726-4C30-B000-6C19EC73176F",
    "paper-tiger-52929",
    "25 nov. 2026",
  ),
];
export const upcoming = [
  popular[3],
  movie(
    "Demain je tombe amoureux",
    "HO00011105/poster/md/3/movie&uuid=B43E5A46-5F6A-4FDC-B9F6-CA24FFE4C7F7",
    "demain-je-tombe-amoureux-52043",
  ),
  movie(
    "Forty Love",
    "HO00011546/poster/md/2/movie&uuid=88F2A49F-3842-4202-B32C-D20CF0819D7C",
    "forty-love-54514",
  ),
  movie(
    "Le Noël d'Ernest et Célestine",
    "HO00011029/poster/md/2/movie&uuid=B8D4CAAA-7B63-4C07-A4EC-05F5CCE66E57",
    "le-noel-d-ernest-et-celestine-51871",
  ),
  movie(
    "Ma mini-séance Le merveilleux hiver de Tom le chat",
    "HO00011925/poster/md/11/movie&uuid=0905D267-A83D-465A-99B6-CAE68D06C1D0",
    "ma-mini-seance-le-merveilleux-hiver-de-tom-le-chat-56039",
  ),
  popular[4],
  popular[9],
  movie(
    "Un bon petit soldat",
    "HO00011226/poster/md/3/movie&uuid=1C759BB0-A1DE-4CB3-8A4B-137C67CCDDC1",
    "un-bon-petit-soldat-52343",
  ),
  movie(
    "Gunmaaster G9 (Version Hindi)",
    "HO00012163/poster/md/1/movie&uuid=936F37CF-2143-4CA3-8215-DCA9148C604F",
    "gunmaaster-g9-version-hindi-57093",
  ),
  popular[5],
];
export const homeMovies: Movie[] = [
  [
    "Charlie et les Kangourous",
    "HO00009134/poster/md/4/movie&uuid=4EAAA362-7B5D-41A7-8847-99F4C2781082",
    "phf-X1UD8PE9PB/charlie-et-les-kangourous",
  ],
  [
    "Les vacances de Golo & Ritchie",
    "HO00011273/poster/md/1/movie&uuid=25E489D1-31BC-4E37-80EF-C6592F8454AD",
    "phf-A2WDQQFIQ2/les-vacances-de-golo-and-ritchie",
  ],
  [
    "I Want Your Sex",
    "HO00011185/poster/md/1/movie&uuid=8261908F-0AE8-42C6-8EFE-821C2C70FA67",
    "phf-0LWWJ1D5VG/i-want-your-sex",
  ],
  [
    "La fille dans les nuages",
    "HO00010587/poster/md/3/movie&uuid=D15E900E-D907-4A67-80E0-6D03769DECDA",
    "phf-SZPGM8D48F/la-fille-dans-les-nuages",
  ],
  [
    "The Last Viking",
    "HO00011188/poster/md/1/movie&uuid=781F8606-89A4-417E-932D-EDB04966D8CF",
    "phf-P9Q4M0EK63/the-last-viking",
  ],
  [
    "King’s Land",
    "HO00006593/poster/md/14/movie&uuid=4E6235DB-4D62-4531-9AFA-C16289F780A7",
    "phf-IB2NNQA6Y5/kings-land",
  ],
  [
    "Sous le ciel de Kyoto",
    "HO00010585/poster/md/4/movie&uuid=934CE453-CF38-418B-9C81-46F30261C974",
    "phf-GQ273HT7PV/sous-le-ciel-de-kyoto",
  ],
  [
    "Microstar",
    "HO00010459/poster/md/3/movie&uuid=E6E7FFC2-BC53-49F9-B79B-135E660C6AE0",
    "phf-JCZATIYYON/microstar",
  ],
  [
    "Smashing Machine",
    "HO00009350/poster/md/2/movie&uuid=20DC87EB-5A07-4A20-B7DA-81457DB7F605",
    "phf-LT8VEDJLT8/smashing-machine",
  ],
].map(([title, image, path]) => ({
  title,
  image: posterBase + image,
  href: `https://www.pathehome.com/fr/fr/film/${path}`,
}));

export const news = [
  {
    title: "Hunger Games",
    text: "Les 50èmes jeux sont ouverts !",
    image: "https://media.pathe.fr/home_banner/common/backdrop/283844/hg.jpg",
    href: "https://www.pathe.fr/actualites/hunger-games-quand-se-passe-lever-de-soleil-sur-la-moisson",
  },
  {
    title: "Jupiter",
    text: "Un Président au cœur d'un conflit sans précédent.",
    image:
      "https://media.pathe.fr/home_banner/common/backdrop/283846/jupiter.jpg",
    href: "https://www.pathe.fr/actualites/jupiter-thriller-politique-sur-fond-de-guerre-nucleaire",
  },
  {
    title: "Dune : Troisième Partie",
    text: "Les préventes sont ouvertes !",
    image:
      "https://media.pathe.fr/home_banner/common/backdrop/278966/dune-mea.jpg",
    href: "https://www.pathe.fr/actualites/dune-ou-et-quand-voir-le-film-en-avant-premiere",
  },
];

export const footerGroups = [
  {
    title: "Les nouveautés à l'affiche",
    links: [
      ["Films actuellement au cinéma", "/films"],
      ["Genres", "/genre"],
      ["Les plus attendus", "/popular"],
      [
        "Hunger Games : Lever de soleil sur la moisson",
        "/films/hunger-games-lever-de-soleil-sur-la-moisson-49508",
      ],
      ["Jupiter", "/films/jupiter-54601"],
      ["Il faut brûler Maman", "/films/il-faut-bruler-maman-51487"],
      ["Camembert", "/films/camembert-51627"],
    ],
  },
  {
    title: "Cinémas dans vos villes",
    links: [
      ["Cinémas à Paris", "/cinemas/ville/paris"],
      ["Cinémas à Lyon", "/cinemas/ville/lyon"],
      ["Cinémas à Marseille", "/cinemas/ville/marseille"],
      ["Cinémas à Toulouse", "/cinemas/ville/toulouse"],
      ["Cinémas à Nice", "/cinemas/ville/nice"],
      ["Cinémas autour de moi", "/cinemas"],
    ],
  },
  {
    title: "À propos",
    links: [
      ["ThéPass", "/cinepass"],
      ["CinéCartes", "/cinecarte-5-places"],
      ["IMAX", "/experiences/imax"],
      ["Dolby Cinema", "/experiences/dolby"],
      ["4DX", "/experiences/4dx"],
      ["ScreenX", "/experiences/screenx"],
      ["Nos expériences", "/experiences"],
      [
        "Metropolitan Opera 26-27",
        "/saison/metropolitan-opera-au-cinema-26-27",
      ],
      [
        "Ballet Opéra national de Paris 26-27",
        "/saison/saison-opera-national-de-paris-ballets-26-27",
      ],
      ["Comédie Française 26-27", "/saison/comedie-francaise-26-27"],
      ["Toutes les sorties cinémas", "/sorties-cinema"],
      ["Nos séances accessibles", "/info/accessibilite"],
      ["Toutes les actualités", "/actualites"],
    ],
  },
  {
    title: "Liens utiles",
    links: [
      ["Location de salles", "https://location.pathe.fr/"],
      ["Site pro", "https://pro.pathe.fr/"],
      ["ThéPa", "https://www.pathe.com/"],
      ["ThéPa Home", "https://www.pathehome.com/fr/fr"],
      ["ThéPa Live", "https://www.pathelive.com/"],
      ["Fondation cinéma", "https://www.fondation-jeromeseydoux-pathe.com/"],
      ["Mentions Légales", "/actualites/mentions-legales"],
      ["Conditions Générales", "/conditions-generales"],
      [
        "Charte de protection des données",
        "/actualites/chartes-de-protection-des-donnees-personnelles",
      ],
      ["Accessibilité : non conforme", "/actualites/charte-d-accessibilite"],
      ["Politique CVD", "/info/cvd"],
      ["Plan du site", "/plan-du-site"],
      ["Centre d'aide", "/aide"],
      ["Nous contacter", "/aide/article/slug/contacter-service-client"],
      ["Rejoignez-nous", "https://carrieres.pathe.com/fr"],
    ],
  },
];
