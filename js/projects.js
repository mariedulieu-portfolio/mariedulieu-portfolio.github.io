/* ==========================================================
   PORTFOLIO — la liste des projets se modifie ICI.
   Pour ajouter un vrai visuel : déposer l'image dans assets/img/projets/
   puis renseigner  image: "assets/img/projets/mon-projet.jpg"
   (tant que `image` est vide, une vignette « Visuel à ajouter » s'affiche)
   ========================================================== */

window.PORTFOLIO_CATEGORIES = ["Identité visuelle", "Signalétique", "Print", "Réseaux sociaux", "Web"];

/* Pictogrammes des vignettes provisoires (viewBox 32) */
window.PORTFOLIO_ICONS = {
  "Signalétique": '<path d="M16 3v26M8 29h16"/><path d="M16 6h10l3 3.5-3 3.5H16zM16 15H6l-3 3.5L6 22h10z"/>',
  "Enseigne": '<rect x="3" y="8" width="26" height="12" rx="2"/><path d="M8 20v5M24 20v5M8 14h10M8 17h6"/>',
  "Covering": '<path d="M3 21v-5l4-6h14l5 6h3v5h-3"/><circle cx="9" cy="22" r="3"/><circle cx="22" cy="22" r="3"/><path d="M12 22h7M8 16h14"/>',
  "Identité visuelle": '<circle cx="12" cy="16" r="8"/><circle cx="20" cy="16" r="8"/>',
  "Production": '<path d="M8 3h12l6 6v20H8V3Z"/><path d="M20 3v6h6M12 18l3 3 6-6"/>'
};

window.PORTFOLIO_PROJECTS = [
  {
    title: "Les Volcanes",
    categories: ["Identité visuelle", "Signalétique", "Print"],
    subtitle: "Identité d’une équipe de hockey féminin",
    color: "#7a1230",
    image: "assets/img/projets/volcanes-cover.webp",
    full: "assets/img/projets/volcanes.webp",
    description: "Identité visuelle d’une équipe de hockey féminin d’Auvergne : emblème de la Vouivre, dragon mêlant le feu du volcan et l’eau de la glace, déclinée sur les maillots et l’équipement, la glace, le palet, les goodies et les supports de communication.",
    details: ["Identité visuelle", "Emblème", "Maillots & équipement", "Marquage de la glace", "Goodies"]
  },
  {
    title: "Nova Bâtiment",
    categories: ["Identité visuelle", "Print", "Web"],
    subtitle: "Charte graphique d’une marque de produits pour le BTP",
    color: "#11483a",
    image: "assets/img/projets/nova-cover.webp",
    full: ["assets/img/projets/nova.webp", "assets/img/projets/nova-2.webp"],
    description: "Identité visuelle et charte graphique complète de NOVA Bâtiment, gamme de produits de nettoyage professionnels pour le bâtiment : logo et construction, déclinaisons et icône, typographies, colorimétrie, iconographie, règles d’usage, puis application au packaging, à la papeterie, au textile et au site web.",
    details: ["Charte graphique", "Logo & déclinaisons", "Iconographie", "Packaging", "Papeterie & web"]
  },
  {
    title: "Shoyu",
    categories: ["Identité visuelle", "Signalétique", "Print", "Réseaux sociaux"],
    subtitle: "Gastronomie japonaise à emporter",
    color: "#11315b",
    image: "assets/img/projets/shoyu-cover.webp",
    full: "assets/img/projets/shoyu.webp",
    description: "Identité visuelle d’un restaurant de gastronomie japonaise à emporter : logo, palette, vitrophanie, flyers, stickers packaging et posts réseaux sociaux. Sobriété, textures organiques et typographies marquées pour un positionnement haut de gamme.",
    details: ["Identité visuelle", "Vitrophanie", "Packaging", "Flyers", "Réseaux sociaux"]
  },
  {
    title: "Lovelace Graphic Lab",
    categories: ["Identité visuelle", "Signalétique", "Print", "Réseaux sociaux"],
    subtitle: "Identité d’un studio de graphisme",
    color: "#7a2a1a",
    image: "assets/img/projets/lovelace-cover.webp",
    full: "assets/img/projets/lovelace.webp",
    description: "Identité visuelle d’un studio de graphisme, de la recherche au carnet de croquis jusqu’au déploiement dans les locaux : réseaux sociaux, vitrophanie, kakémonos d’accueil, habillage de porte et enseigne murale.",
    details: ["Identité visuelle", "Réseaux sociaux", "Vitrophanie", "Kakémonos", "Enseigne"]
  },
  {
    title: "Mylo",
    categories: ["Identité visuelle", "Signalétique", "Print"],
    subtitle: "Pâtisserie & chocolaterie",
    color: "#1f6f86",
    image: "assets/img/projets/mylo-cover.webp",
    full: "assets/img/projets/mylo.webp",
    description: "Identité visuelle d’une pâtisserie-chocolaterie : logo manuscrit et poche à douille, palette gourmande et motif d’ustensiles décliné sur les sacs, l’enseigne, la vitrophanie, le chevalet, les coffrets et les cartes de visite.",
    details: ["Logo & déclinaisons", "Motif", "Enseigne & vitrophanie", "Packaging", "Cartes de visite"]
  },
  {
    title: "Vélhop",
    categories: ["Print", "Réseaux sociaux"],
    subtitle: "Campagne d’affichage vélos en location",
    color: "#1f9a46",
    image: "assets/img/projets/velhop-cover.webp",
    full: "assets/img/projets/velhop.webp",
    description: "Ébauche graphique d’une campagne pour le service de location de vélos de l’Eurométropole de Strasbourg : affiches et abribus déclinés par public, page web, posts réseaux sociaux et dépliant.",
    details: ["Campagne d’affichage", "Abribus", "Réseaux sociaux", "Dépliant", "Page web"]
  },
  {
    title: "KOSO SHOW",
    categories: ["Identité visuelle", "Signalétique", "Print", "Réseaux sociaux"],
    subtitle: "Événement mode & armures de samouraï",
    color: "#3a2526",
    image: "assets/img/projets/koso-cover.webp",
    full: "assets/img/projets/koso.webp",
    description: "Identité d’un événement mode qui réinterprète l’iconographie des samouraïs à travers la création contemporaine. Déclinaison sur l’affichage urbain, les kakémonos et la signalétique de parcours sur site, les réseaux sociaux et l’édition.",
    details: ["Identité événementielle", "Affichage urbain", "Kakémonos & signalétique", "Réseaux sociaux", "Édition"]
  },
  {
    title: "Menuiserie Pissavin Aurélien",
    categories: ["Identité visuelle", "Signalétique", "Print"],
    subtitle: "Identité, signalétique & marquage véhicule",
    color: "#c4161c",
    image: "assets/img/projets/mpa-cover.webp",
    full: "assets/img/projets/mpa.webp",
    description: "Identité chaleureuse, artisanale et contemporaine pour un artisan ébéniste-agenceur, déployée sur le terrain : papeterie, panneaux et enseigne de l’atelier, panneau « Étapes d’un projet », textile, puis marquage complet du véhicule, du plan technique à la pose.",
    details: ["Logo & univers graphique", "Signalétique atelier", "Marquage véhicule", "Plan technique", "Papeterie"]
  },
  {
    title: "Pizzeria du Théâtre",
    categories: ["Identité visuelle", "Signalétique", "Print"],
    subtitle: "Restaurant italien",
    color: "#8e1f6b",
    image: "assets/img/projets/pizza-cover.webp",
    full: "assets/img/projets/pizza.webp",
    description: "Identité d’une pizzeria inspirée de l’enseigne du Piccolo Teatro di Milano et de l’op art de Franco Grignani. Déclinaisons du logo, boîtes à pizza personnalisées, menu et vitrophanie.",
    details: ["Logo & déclinaisons", "Packaging", "Menu", "Vitrophanie"]
  },
  {
    title: "&CŒUR",
    categories: ["Identité visuelle", "Web"],
    subtitle: "Marque de vêtements & site e-commerce",
    color: "#c8102e",
    image: "assets/img/projets/coeur-cover.webp",
    full: "assets/img/projets/coeur.webp",
    description: "Identité et site e-commerce d’une marque de vêtements née d’un voyage au Canada : histoire de marque, « How might we », parcours utilisateur, rétroplanning, wireframes puis maquettes UI/UX.",
    details: ["Identité visuelle", "Parcours utilisateur", "Rétroplanning", "Wireframes", "Maquettes UI/UX"]
  },
  {
    title: "ORIFF-PL",
    categories: ["Print"],
    subtitle: "Dépliant formations 2025",
    color: "#c85a28",
    image: "assets/img/projets/oriff-cover.webp",
    full: "assets/img/projets/oriff.webp",
    description: "Dépliant 2 volets présentant le catalogue de formations 2025 de l’ORIFF-PL Auvergne (UNAPL) : mise en page d’un contenu dense, hiérarchie typographique claire et motif de pictogrammes aux couleurs de la marque.",
    details: ["Dépliant 2 volets", "Mise en page", "Pictogrammes", "Fichiers d’impression"]
  },
  {
    title: "Atmos",
    categories: ["Identité visuelle", "Réseaux sociaux"],
    subtitle: "Grillz sur mesure",
    color: "#1c1c1c",
    image: "assets/img/projets/atmos-cover.webp",
    full: "assets/img/projets/atmos.webp",
    description: "Direction artistique d’une marque de grillz : univers sombre, contrasté et texturé, inspiré de la mode, du bijou et de la culture urbaine. Matières plastifiées, aplats verts signature et typographies massives.",
    details: ["Direction artistique", "Identité visuelle", "Packaging", "Réseaux sociaux"]
  },
  {
    title: "Zoo d'Amiens Métropole",
    categories: ["Print"],
    subtitle: "Campagne d’affichage saison 2027",
    color: "#1f3a2a",
    image: "assets/img/projets/zoo-cover.webp",
    full: "assets/img/projets/zoo.webp",
    description: "Ébauche graphique pour la saison 2027 du zoo : carte mentale, références (Annie Atkins, Le Mal-Aimé), puis une affiche illustrée construite du croquis à la version finale, déclinée en abribus.",
    details: ["Recherche & références", "Illustration", "Affiche", "Abribus"]
  },
  {
    title: "Pieducation",
    categories: ["Identité visuelle", "Print", "Web"],
    subtitle: "Jeux éducatifs pour enfants",
    color: "#1e2f6e",
    image: "assets/img/projets/pieducation-cover.webp",
    full: "assets/img/projets/pieducation.webp",
    description: "Identité d’une marque éducative « apprendre à chaque pas » : logo en forme de chaussette, univers étoilé et illustrations du système solaire, déclinés sur le packaging, un livret pédagogique et la maquette du site web.",
    details: ["Identité visuelle", "Packaging", "Livret illustré", "Maquette web"]
  },
  {
    title: "Yam Yam",
    categories: ["Réseaux sociaux"],
    subtitle: "Restaurant japonais & thaïlandais",
    color: "#24409a",
    image: "assets/img/projets/yamyam-cover.webp",
    full: "assets/img/projets/yamyam.webp",
    description: "Community management d’un restaurant japonais et thaïlandais à Clermont-Ferrand : direction artistique inspirée des stickers et des patchs, shooting photo et création des visuels pour valoriser la carte et les temps forts commerciaux.",
    details: ["Community management", "Direction artistique", "Shooting", "Stickers"]
  },
  {
    title: "Pascal Tamin Coaching",
    categories: ["Réseaux sociaux"],
    subtitle: "Coaching orientation & motivation",
    color: "#e2432a",
    image: "assets/img/projets/tamin-cover.webp",
    full: "assets/img/projets/tamin.webp",
    description: "Contenus Instagram pour un coach en orientation scolaire : illustrations pédagogiques et chaleureuses, palette dynamique et hiérarchie typographique claire pour rendre l’offre lisible et rassurer parents et jeunes.",
    details: ["Réseaux sociaux", "Illustration", "Hiérarchie typographique"]
  },
  {
    title: "Good Move",
    categories: ["Identité visuelle"],
    subtitle: "Café jeux de société",
    color: "#5c1f1c",
    image: "assets/img/projets/goodmove-cover.webp",
    full: "assets/img/projets/goodmove.webp",
    description: "Identité d’un café jeux « Snakes & Lattes » : un univers chaleureux qui mêle culture café et jeux de société, entre textures vintage, palette terreuse et logo ludique décliné en plusieurs versions, jusqu’à la vitrophanie.",
    details: ["Logo & déclinaisons", "Palette", "Vitrophanie"]
  }
];
