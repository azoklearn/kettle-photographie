import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Kettle",
  lastName: "Photographie",
  name: `Kettle Photographie`,
  role: "Photographe Professionnel",
  avatar: "/images/kettle.jpg",
  email: "contact@kettlephotographie.com",
  location: "Europe/Paris", // Grand Est, France
  languages: ["Français"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>S'abonner à la newsletter de {person.firstName}</>,
  description: <>Recevez les dernières actualités et projets</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/kettlephotographie/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Accueil",
  title: `${person.name} - Portfolio Photographique`,
  description: `Photographe professionnel basé dans le Grand Est, spécialisé en sport, événements, immobilier et portraits.`,
  headline: <>Capturer l'émotion, immortaliser l'instant</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">@kettlephotographie</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Sur Instagram
        </Text>
      </Row>
    ),
    href: "https://www.instagram.com/kettlephotographie/",
  },
  subline: (
    <>
      Photographe professionnel basé dans le <strong>Grand Est</strong>, spécialisé en{" "}
      <strong>sport</strong>, <strong>événements</strong>, <strong>immobilier</strong> et <strong>portraits</strong>.
      <br />Je capture les moments forts avec précision et émotion. 
      <br />DM sur Instagram pour toute demande de prestation.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "À Propos",
  title: `À Propos – ${person.name}`,
  description: `Découvrez ${person.name}, ${person.role} basé dans le Grand Est`,
  tableOfContent: {
    display: false,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "À propos de moi",
    description: (
      <>
        Passionné de photographie depuis de nombreuses années, je me spécialise dans la capture de moments authentiques 
        et émotionnels. Basé dans le Grand Est, je travaille en tant que photographe officiel pour @js_metz.scy_chazelles, 
        où je documente les événements sportifs et les moments forts de l'équipe.
        <br /><br />
        Mon approche allie technique et créativité pour offrir des images qui racontent une histoire. 
        Que ce soit sur un terrain de sport, lors d'un événement, dans un bien immobilier ou en studio pour un portrait, 
        je m'engage à capturer l'essence de chaque moment avec professionnalisme et sensibilité artistique.
        <br /><br />
        <strong>Disponible pour vos projets dans toute la région Grand Est.</strong>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Spécialités",
    experiences: [
      {
        company: "@js_metz.scy_chazelles",
        timeframe: "Photographe Officiel",
        role: "Photographe Sportif",
        achievements: [
          <>
            Photographe officiel pour les événements sportifs et les matchs de l'équipe.
          </>,
          <>
            Capture des moments d'action et d'émotion sur le terrain avec précision et créativité.
          </>,
        ],
        images: [
          {
            src: "/images/photo1.jpg",
            alt: "Photographie Sportive - Match @js_metz.scy_chazelles",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Kettle Photographie",
        timeframe: "Freelance - Grand Est",
        role: "Photographe Multidisciplinaire",
        achievements: [
          <>
            Spécialisé en photographie d'événements : mariages, concerts, événements corporate et cérémonies.
          </>,
          <>
            Expertise en photographie immobilière pour agences et particuliers, mettant en valeur les biens avec un regard professionnel.
          </>,
          <>
            Réalisation de portraits professionnels et artistiques, en studio ou en extérieur, adaptés à chaque personnalité.
          </>,
        ],
        images: [
          {
            src: "/images/photo5.jpg",
            alt: "Photographie d'Événement",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  studies: {
    display: false, // set to false to hide this section
    title: "Formation",
    institutions: [],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Domaines d'expertise",
    skills: [
      {
        title: "Photographie Sportive",
        description: (
          <>Capture d'actions rapides, moments décisifs et émotions sur le terrain.</>
        ),
        tags: [
          {
            name: "Sport",
            icon: "camera",
          },
        ],
        images: [
          {
            src: "/images/photo2.jpg",
            alt: "Photographie Sportive - Action sur le terrain",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Événements & Immobilier",
        description: (
          <>
            Photographie d'événements : mariages, anniversaires, concerts, événements corporate. 
            Je capture l'émotion et l'ambiance de chaque moment.
            <br /><br />
            Photographie immobilière : mise en valeur de biens immobiliers avec des angles professionnels 
            et une attention aux détails pour maximiser l'attractivité des propriétés.
          </>
        ),
        tags: [
          {
            name: "Événements",
            icon: "camera",
          },
          {
            name: "Immobilier",
            icon: "camera",
          },
        ],
        images: [
          {
            src: "/images/photo3.jpg",
            alt: "Photographie Immobilière - Architecture moderne",
            width: 16,
            height: 9,
          },
          {
            src: "/images/photo5.jpg",
            alt: "Photographie d'Événement",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Portraits",
        description: (
          <>
            Portraits professionnels et artistiques qui révèlent la personnalité et capturent l'essence du sujet. 
            Séances en studio ou en extérieur, adaptées à vos besoins : portraits corporate, artistiques, 
            ou personnels. Chaque séance est pensée pour mettre en valeur votre image.
          </>
        ),
        tags: [
          {
            name: "Portraits",
            icon: "camera",
          },
        ],
        images: [
          {
            src: "/images/photo4.jpg",
            alt: "Portrait Professionnel",
            width: 16,
            height: 9,
          },
          {
            src: "/images/photo6.jpg",
            alt: "Portrait Artistique",
            width: 16,
            height: 9,
          },
        ],
      },  
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Articles et actualités...",
  description: `Découvrez les dernières actualités et projets de ${person.name}`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projets",
  title: `Projets – ${person.name}`,
  description: `Projets photographiques par ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Galerie",
  title: `Galerie Photo – ${person.name}`,
  description: `Collection de photographies par ${person.name} - Sport, Événements, Immobilier, Portraits`,
  images: [
    {
      src: "/images/photo1.jpg",
      alt: "Photographie Sportive - @js_metz.scy_chazelles",
      orientation: "horizontal",
    },
    {
      src: "/images/photo2.jpg",
      alt: "Photographie Sportive - Action",
      orientation: "horizontal",
    },
    {
      src: "/images/photo3.jpg",
      alt: "Photographie Immobilière",
      orientation: "horizontal",
    },
    {
      src: "/images/photo4.jpg",
      alt: "Portrait Professionnel",
      orientation: "vertical",
    },
    {
      src: "/images/photo5.jpg",
      alt: "Événement - Moment capturé",
      orientation: "horizontal",
    },
    {
      src: "/images/photo6.jpg",
      alt: "Portrait Artistique",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };

