export type WorldSlug = 'web' | 'data' | 'design' | 'photo'

export interface ProjectLink {
  demo?: string
  code?: string
  report?: string
}

export interface ProjectKpi {
  value: string
  label: string
}

export interface ProjectStep {
  title: string
  text: string
  image?: string
}

export interface ProjectChallenge {
  problem: string
  solution: string
  image?: string
}

export interface ProjectGalleryItem {
  src: string
  caption: string
}

export interface Project {
  slug: string
  world: WorldSlug
  title: string
  /** Title shown on the previous card, kept when it differs from `title`. */
  alternateTitle?: string
  tagline: string
  summary: string
  cover: string
  date: string
  role: string
  stack: string[]
  links: ProjectLink
  context: string[]
  kpis: ProjectKpi[]
  steps: ProjectStep[]
  challenges: ProjectChallenge[]
  lessons: string[]
  limits: string[]
  next: string[]
  gallery: ProjectGalleryItem[]
}

export interface ProjectStructure {
  slug: string
  world: WorldSlug
  cover: string
  stack: string[]
  links: ProjectLink
  steps?: { image?: string }[]
  challenges?: { image?: string }[]
  gallery?: { src: string }[]
}

export const projects: ProjectStructure[] = [
  {
    "slug": "economie-numerique-togo",
    "world": "data",
    "cover": "images/data_analysis/economie-numerique-tg/project4.png",
    "stack": [
      "Python",
      "pandas",
      "GeoPandas",
      "Streamlit",
      "Plotly",
      "Folium"
    ],
    "links": {
      "demo": "https://togo-diagnostic-acces-numerique.streamlit.app/"
    }
  },
  {
    "slug": "acces-electricite-togo",
    "world": "data",
    "cover": "images/data_analysis/project1.png",
    "stack": [
      "Python",
      "pandas",
      "GeoPandas",
      "Plotly",
      "Streamlit",
      "Parquet",
      "GeoJSON"
    ],
    "links": {
      "demo": "https://energie-transition-ecologique-togo.streamlit.app/"
    }
  },
  {
    "slug": "acces-eau-potable-togo",
    "world": "data",
    "cover": "images/data_analysis/project2.png",
    "stack": [
      "Python",
      "pandas",
      "GeoPandas",
      "Shapely",
      "Plotly",
      "Streamlit",
      "Parquet",
      "GeoJSON"
    ],
    "links": {
      "demo": "https://acces-eau-tg.streamlit.app/"
    }
  },
  {
    "slug": "homegate",
    "world": "web",
    "cover": "images/websites/homegate/sonnette.png",
    "stack": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Gemini",
      "Whisper (Groq)",
      "PostgreSQL",
      "Supabase"
    ],
    "links": {
      "demo": "https://homegate-one.vercel.app/",
      "code": "https://github.com/atogbevi/Homegate"
    },
    "gallery": [
      {
        "src": "images/websites/homegate/consentement.png"
      },
      {
        "src": "images/websites/homegate/tableau-de-bord.png"
      }
    ]
  },
  {
    "slug": "health-map",
    "world": "web",
    "cover": "images/websites/project3.png",
    "stack": [
      "Nuxt 4",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Python",
      "Chart.js"
    ],
    "links": {
      "demo": "https://health-map-tau.vercel.app/"
    }
  },
  {
    "slug": "sucu",
    "world": "web",
    "cover": "images/websites/project1.png",
    "stack": [
      "Nuxt 3",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "MongoDB"
    ],
    "links": {
      "demo": "https://sucu.onrender.com"
    }
  },
  {
    "slug": "icy-kangaroo",
    "world": "design",
    "cover": "images/designs/kangaroo.jpg",
    "stack": [
      "Figma"
    ],
    "links": {
      "demo": "https://www.figma.com/design/4Ie8e5F4hkRvzooPlaKzsc/Designs?node-id=424-201&t=KaE1FeRO5Q0YGTv5-1"
    }
  },
  {
    "slug": "carte-de-mariage",
    "world": "design",
    "cover": "images/designs/carte.jpg",
    "stack": [
      "Figma"
    ],
    "links": {
      "demo": "https://www.figma.com/design/n69XWHzsDuXaV7qIDPaLSj/Carte-de-Mariage?node-id=88-43&t=EwjdvDvmtgwpgWco-1"
    }
  },
  {
    "slug": "ustudi",
    "world": "design",
    "cover": "images/designs/ustudi.jpg",
    "stack": [
      "Figma"
    ],
    "links": {
      "demo": "https://www.figma.com/design/vj24iYVuMENyka3H8KXuZO/USTUDI?node-id=7-616&t=LAQxweckwI3N65xy-1"
    }
  },
  {
    "slug": "kizo",
    "world": "design",
    "cover": "images/designs/dsg1.jpg",
    "stack": [
      "Figma",
      "Canva"
    ],
    "links": {
      "demo": "https://www.linkedin.com/feed/update/urn:li:activity:7399882110821519360"
    }
  },
  {
    "slug": "bot-coin",
    "world": "design",
    "cover": "images/designs/dsg2.jpg",
    "stack": [
      "Figma"
    ],
    "links": {}
  },
  {
    "slug": "shoppy",
    "world": "design",
    "cover": "images/designs/dsg3.jpg",
    "stack": [
      "Canva"
    ],
    "links": {
      "demo": "https://canva.link/rqkg00l84p5tr9a"
    }
  }
]

export function hasCaseStudy(project: { context: readonly string[] }) {
  return project.context.length > 0
}
