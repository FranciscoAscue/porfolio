export const siteConfig = {
  name: "Francisco Ascue",
  title: "Francisco Ascue | Bioinformática y Ciencia de Datos",
  description:
    "Portafolio de Francisco Ascue Orosco, bioinformático, data scientist y biólogo enfocado en genómica, transcriptómica, dashboards y formación aplicada.",
  language: "es",
  social: {
    github: "https://github.com/FranciscoAscue",
    linkedin: "https://www.linkedin.com/in/francisco-ascue-orosco-492a6712a/",
    email: "mailto:francisco.ascue131@gmail.com",
  },
};

export const homeContent = {
  eyebrow: "Portafolio",
  title: "Bioinformática y ciencia de datos",
  description:
    "Soy Francisco Ascue Orosco, bioinformático, data scientist y biólogo en Perú. Trabajo en análisis de datos ómicos, desarrollo de dashboards y formación práctica con Linux, Bash, R y herramientas reproducibles para investigación.",
  buttons: {
    about: {
      text: "Blog y artículos",
      href: "/blog/",
    },
    projects: {
      text: "Ver proyectos",
      href: "/projects/",
    },
  },
  highlights: [
    "Bioinformática aplicada",
    "Ciencia de datos",
    "Genómica y metagenómica",
    "Docencia universitaria",
  ],
  profile: {
    avatar: "https://avatars.githubusercontent.com/u/57104899?v=4",
    name: "Francisco Ascue Orosco",
    role: "Bioinformático, Data Scientist y Biólogo",
    location: "Perú",
    summary:
      "Assistant Professor en UNSAAC y docente de Bioinformática y Biología Molecular, con interés en pipelines reproducibles, visualización y análisis para investigación.",
    links: [
      {
        label: "GitHub",
        href: siteConfig.social.github,
      },
      {
        label: "LinkedIn",
        href: siteConfig.social.linkedin,
      },
    ],
    areas: [
      "R y Shiny",
      "Python y FastAPI",
      "Linux y Bash",
      "Visualización y dashboards",
    ],
  },
};

export const aboutContent = {
  meta: {
    title: "Blog | Francisco Ascue",
    description:
      "Artículos, notas técnicas y materiales de trabajo de Francisco Ascue en bioinformática, Linux y análisis reproducible.",
  },
  title: "Blog y artículos",
  description:
    "Aquí comparto guías técnicas, materiales docentes y apuntes de trabajo sobre R, Linux, genómica, administración de entornos y herramientas que uso en cursos y proyectos reales.",
  skills: [
    "Bioinformática",
    "R para genómica",
    "Linux",
    "Conda",
    "MySQL y phpMyAdmin",
    "Pipelines reproducibles",
    "Docencia aplicada",
    "Análisis de datos",
  ],
  image: {
    src: "https://avatars.githubusercontent.com/u/57104899?v=4",
    alt: "Francisco Ascue Orosco",
  },
  experience: {
    title: "Líneas de trabajo",
    items: [
      {
        period: "Actualidad",
        position: "Assistant Professor",
        company: "UNSAAC",
        description:
          "Docencia e investigación con foco en análisis bioinformático, formación aplicada y transferencia de herramientas computacionales a contextos académicos.",
      },
      {
        period: "Actualidad",
        position: "Docente de Bioinformática y Biología Molecular",
        company: "Cursos y formación especializada",
        description:
          "Diseño y facilitación de cursos orientados a Linux, Bash, transcriptómica, genómica y análisis reproducible de datos biológicos.",
      },
      {
        period: "Proyectos abiertos",
        position: "Desarrollo de pipelines, dashboards y recursos docentes",
        company: "Repositorios públicos y proyectos de investigación",
        description:
          "Construcción de materiales con R, notebooks, aplicaciones Shiny y repositorios para investigación, vigilancia genómica y análisis de biodiversidad.",
      },
    ],
  },
  connect: {
    title: "Conversemos",
    description:
      "Estoy abierto a colaborar en docencia, análisis de datos ómicos, desarrollo de recursos formativos y proyectos de investigación reproducible.",
    email: {
      text: "francisco.ascue131@gmail.com",
      href: siteConfig.social.email,
    },
    links: [
      {
        label: "GitHub",
        href: siteConfig.social.github,
      },
      {
        label: "LinkedIn",
        href: siteConfig.social.linkedin,
      },
    ],
  },
};

export const projectsContent = {
  meta: {
    title: "Proyectos | Francisco Ascue",
    description:
      "Selección de proyectos, plataformas y repositorios de Francisco Ascue y Biosofhus.",
  },
  title: "Proyectos y repositorios",
  description:
    "Una selección ampliada de repositorios, plataformas, libros, dashboards y recursos formativos vinculados a bioinformática, ciencia de datos y desarrollo aplicado.",
  projects: [
    {
      title: "bioinformatics-course",
      category: "Curso aplicado",
      description:
        "Curso de bioinformática con Linux y Bash para construir y automatizar pipelines orientados a investigación genómica.",
      href: "https://github.com/FranciscoAscue/bioinformatics-course",
      primaryLabel: "Repositorio",
      tags: ["Linux", "Bash", "Pipelines", "Genómica"],
      accent: "from-emerald-500/25 via-teal-500/15 to-transparent",
    },
    {
      title: "metabarcoding-peruvian-macroalgae",
      category: "Investigación",
      description:
        "Análisis de metabarcoding de macroalgas peruanas y predicción funcional con PICRUSt2.",
      href: "https://github.com/FranciscoAscue/metabarcoding-peruvian-macroalgae",
      primaryLabel: "Repositorio",
      secondaryHref:
        "https://www.nature.com/articles/s41598-024-69538-6",
      secondaryLabel: "Artículo",
      tags: ["R", "Metabarcoding", "PICRUSt2", "Biodiversidad"],
      accent: "from-cyan-500/25 via-sky-500/10 to-transparent",
    },
    {
      title: "diversity-core-collection-myrciaria-dubia",
      category: "Investigación",
      description:
        "Evaluación de diversidad genética y construcción de una colección núcleo de camu camu del Amazonas peruano.",
      href: "https://github.com/FranciscoAscue/diversity-core-collection-myrciaria-dubia",
      primaryLabel: "Repositorio",
      secondaryHref: "https://www.mdpi.com/1999-4907/15/11/1873",
      secondaryLabel: "Artículo",
      tags: ["R", "Diversidad genética", "Microsatélites", "Colección núcleo"],
      accent: "from-lime-500/25 via-emerald-500/10 to-transparent",
    },
    {
      title: "GenomicShiny-Cov",
      category: "Dashboard",
      description:
        "Aplicación Shiny para vigilancia genómica basada en datos de GISAID.",
      href: "https://github.com/FranciscoAscue/GenomicShiny-Cov",
      primaryLabel: "Repositorio",
      secondaryHref: "https://franciscoascue.github.io/GenomicShiny-Cov/",
      secondaryLabel: "Web",
      tags: ["R Shiny", "Vigilancia genómica", "Dashboard", "SARS-CoV"],
      accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    },
    {
      title: "Minicurso_transcriptomica",
      category: "Taller",
      description:
        "Repositorio para un minicurso de transcriptómica con notebooks y materiales de apoyo.",
      href: "https://github.com/FranciscoAscue/Minicurso_transcriptomica",
      primaryLabel: "Repositorio",
      secondaryHref:
        "https://franciscoascue.github.io/Minicurso_transcriptomica/",
      secondaryLabel: "Web",
      tags: ["Transcriptómica", "Jupyter", "Formación", "RNA-seq"],
      accent: "from-amber-500/25 via-orange-500/10 to-transparent",
    },
    {
      title: "Rgenomics",
      category: "Recursos docentes",
      description:
        "Materiales y recursos para trabajar genómica con R en entornos reproducibles.",
      href: "https://github.com/FranciscoAscue/Rgenomics",
      primaryLabel: "Repositorio",
      secondaryHref: "https://franciscoascue.github.io/Rgenomics/",
      secondaryLabel: "Web",
      tags: ["R", "Genómica", "Material docente", "Análisis reproducible"],
      accent: "from-rose-500/20 via-pink-500/10 to-transparent",
    },
    {
      title: "api-recommend-system-crops",
      category: "Ciencia de datos aplicada",
      description:
        "Sistema de sugerencias orientado a selección de clones de papa y optimización de procesos usando datos históricos y modelos de recomendación.",
      href: "https://github.com/FranciscoAscue/api-recommend-system-crops",
      primaryLabel: "Repositorio",
      tags: ["Jupyter Notebook", "Recomendación", "Agricultura", "Datos"],
      accent: "from-cyan-500/25 via-sky-500/10 to-transparent",
    },
    {
      title: "MalariaSTP",
      category: "Plataforma",
      description:
        "Repositorio de una plataforma de vigilancia de malaria enfocada en datos y seguimiento epidemiológico.",
      href: "https://github.com/FranciscoAscue/MalariaSTP",
      primaryLabel: "Repositorio",
      tags: ["R", "Vigilancia", "Salud", "Plataforma"],
      accent: "from-emerald-500/25 via-teal-500/15 to-transparent",
    },
    {
      title: "RMyAdmin Suite",
      category: "Administración de datos",
      description:
        "Conjunto de repositorios para administración, ingreso y edición de datos MySQL con interfaces construidas en R.",
      href: "https://github.com/FranciscoAscue/RMyAdmin",
      primaryLabel: "Repositorio",
      secondaryHref: "https://github.com/FranciscoAscue/RMyAdmin-Ingreso",
      secondaryLabel: "Ingreso",
      tags: ["R", "MySQL", "Dashboard", "CRUD"],
      accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
      links: [
        {
          href: "https://github.com/FranciscoAscue/RMyAdmin-Edicion",
          label: "Edición",
        },
      ],
    },
    {
      title: "Plant_Science",
      category: "Taller y sitio",
      description:
        "Taller y recursos sobre transcriptómica y Plant Science vinculados al Journal Club UNMSM.",
      href: "https://github.com/FranciscoAscue/Plant_Science",
      primaryLabel: "Repositorio",
      secondaryHref: "https://franciscoascue.github.io/Plant_Science/",
      secondaryLabel: "Web",
      tags: ["Transcriptómica", "Plant Science", "Formación", "UNMSM"],
      accent: "from-lime-500/25 via-emerald-500/10 to-transparent",
    },
    {
      title: "Biología Celular y Molecular",
      category: "Libro y curso",
      description:
        "Libro/sitio del curso de Biología Celular y Molecular de la UNSAAC publicado como recurso web abierto.",
      href: "https://github.com/Biosofhus/biologia-celular-y-molecular",
      primaryLabel: "Repositorio",
      secondaryHref: "https://biosofhus.org.pe/biologia-celular-y-molecular/",
      secondaryLabel: "Web",
      tags: ["HTML", "Libro", "Curso", "UNSAAC"],
      accent: "from-amber-500/25 via-orange-500/10 to-transparent",
    },
    {
      title: "biosofhus.github.io",
      category: "Plataforma",
      description:
        "Plataforma web de Biosofhus para centralizar contenidos, recursos y presencia digital del proyecto.",
      href: "https://github.com/Biosofhus/biosofhus.github.io",
      primaryLabel: "Repositorio",
      secondaryHref: "https://biosofhus.org.pe/",
      secondaryLabel: "Web",
      tags: ["JavaScript", "Web", "Plataforma", "Biosofhus"],
      accent: "from-rose-500/20 via-pink-500/10 to-transparent",
    },
  ],
};
