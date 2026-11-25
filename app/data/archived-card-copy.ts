/**
 * Textes présents dans les panneaux avant fusion.
 * Conservés tels quels : ils ne remplacent pas l'étude quand ils sont plus courts
 * ou quand ils contredisent le texte long de `projects.ts`.
 */
export const archivedCardCopy = {
  healthMapDescription:
    "HealthMap est une plateforme web dédiée à l’exploration et à la visualisation des données liées au secteur de la santé au Togo. Le projet permet de rechercher et filtrer différentes entités du secteur, notamment les pharmacies, laboratoires, établissements et acteurs de la HealthTech, tout en explorant leurs informations et leur localisation. Une attention particulière a été portée à la collecte, au nettoyage et à la structuration des données. Plusieurs jeux de données géospatiales issus de GEODATA Togo ont été traités avec Python et Pandas avant d’être intégrés dans une base PostgreSQL via Supabase. La plateforme comprend également un dashboard permettant d’explorer la répartition des entités par catégorie et par zone géographique.",
  healthMapStack: ['Nuxt', 'Tailwind', 'Supabase', 'Python', 'Chart.js'],
  sucuDescription:
    "SUCU est une plateforme d’aide à l’orientation conçue pour accompagner les étudiants dans le choix de leur parcours académique. Le système s’appuie sur des modèles psychométriques (RIASEC, Big Five, aptitudes) combinés à un algorithme de recommandation basé sur la similarité vectorielle. L’objectif : proposer des orientations cohérentes avec le profil, les compétences et les aspirations de chaque utilisateur. Pensé comme une réponse aux limites des dispositifs d’orientation traditionnels en Afrique, SUCU introduit une approche plus objective, personnalisée et accessible.",
  sucuStack: ['Nuxt', 'Tailwind', 'FastAPI', 'MongoDB', 'Python'],
  sucuConflict:
    "La carte parlait de « similarité vectorielle ». L'étude décrit un système à scores pondérés, choisi faute de données d'entraînement. Le texte de l'étude est conservé.",
  electriciteDescription:
    "Le Togo veut électrifier ses campagnes d'ici 2030 sans épuiser ses forêts — un vrai casse-tête, puisque la plupart des ménages cuisinent encore au bois et au charbon. J'ai analysé six jeux de données publiques (accès à l'électricité, énergie des ménages, émissions polluantes, climat, forêts protégées) pour comprendre où se situent les vrais points de tension, et j'ai construit un outil interactif bilingue (français/anglais) pour explorer ces résultats. Une découverte marquante : ce n'est pas le secteur de l'énergie qui pollue le plus au Togo, mais l'agriculture et la déforestation — un constat qui change la façon de penser les priorités climatiques du pays.",
  electriciteCardTitle: 'Électricité, énergie propre et forêts au Togo',
  electriciteStack: ['Python', 'Streamlit'],
  eauDescription:
    "Combien de villages togolais manquent encore de points d'eau fiables, et où faut-il investir en priorité ? Pour répondre à cette question, j'ai croisé cinq sources de données publiques (infrastructures existantes, risques d'inondation, densité de population) afin de construire un outil interactif qui identifie, région par région, les zones les plus urgentes à équiper ou à entretenir. Le résultat : une carte claire des priorités d'investissement, utilisable par des décideurs pour orienter des financements vers les endroits qui en ont le plus besoin.",
  eauCardTitle: "Accès à l'eau potable au Togo",
  eauStack: ['Python', 'Streamlit'],
  atlasStack: ['Python', 'Streamlit'],
  vemianou: {
    name: 'Vemianou - Site vitrine associatif',
    description:
      "Vémianou est une association et ce projet est un site vitrine développé pour valoriser les actions et les engagements de cette association. La plateforme permet de présenter les missions, publier des articles et mettre en avant les activités à travers une galerie d'images. Les contenus dynamiques tels que les articles et les images sont entièrement administrable via un CMS, offrant à l’équipe une autonomie dans la gestion du site.",
    summary:
      'Site vitrine pour présenter les missions, publier des articles et montrer les activités, avec des contenus administrables via un CMS.',
    stack: ['Nuxt', 'Tailwind', 'Strapi', 'EmailJS'],
    cover: '/images/websites/project2.jpg',
    link: 'https://vemianou-web.vercel.app/',
    published: false,
  },
  quote: {
    text: 'Less is only more when done right.',
    author: 'Frank Chimero',
  },
} as const
