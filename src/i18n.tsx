import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'es';

const en = {
  nav: { world: 'World', resources: 'Resources', ecosystem: 'Ecosystem', play: 'Play now' },
  status: { early: 'Early Access', season1: 'Season 1 Live' },
  hero: {
    badge: 'Persistent anime strategy · Built on Soneium',
    title1: 'Forge Your Sanctuary.',
    title2: 'Conquer Aethelgard.',
    sub: 'AniMaker is a persistent anime strategy game. Build your Sanctuary, lead with your NFT Commander, and conquer a 9-sector strategic map with coordinate navigation — featuring strategic resource progression and onchain IP on Soneium. Plus, 3D print your favorite character and items from their mesh, or sell them on the BlockMaker marketplace.',
    ctaPlay: 'Enter playani.blockmaker.xyz',
    ctaExplore: 'Explore Aethelgard',
    replay: 'Replay',
    stats: [['9', 'Sectors'], ['5', 'Resources'], ['3D', 'Sanctuary & Map']],
    showSanctuary: '3D Sanctuary',
    showMap: 'Mega-Map · 9 sectors',
  },
  world: {
    eyebrow: 'The World',
    title: '3D Sanctuary & the Mega-Map of Aethelgard',
    sanctuaryTitle: 'Your 3D Sanctuary',
    sanctuaryText: 'A 3D strategic base you build, upgrade and defend. Every structure produces resources, trains units and reflects your style as a Commander.',
    mapTitle: 'Coordinate Mega-Map',
    mapText: 'A broad, continuous 3D strategic map divided into 9 connected sectors. Navigate and locate targets by coordinates to plan routes, advances, alliances and territorial control.',
    alliancesTitle: 'Alliances & Territory Control',
    alliancesText: 'Coordinate routes, defend key chokepoints and expand your coalition influence across the 9 sectors.',
    progressionTitle: 'Progression & Strategy',
    progressionText: 'Evolve your Sanctuary structures, train specialized squads and balance resources to dominate Aethelgard.',
    sectorsTitle: 'The 9 sectors',
    sectors: [
      ['Celestial Archipelago', 'Floating isles above the clouds'],
      ['Forest Sanctuaries', 'Ancient woods and spirit shrines'],
      ['Underground Forge', 'Magma halls and deep ore'],
      ['Dawn Plains', 'Golden open fields'],
      ['Crystal Desert', 'Dunes of glittering shards'],
      ['Miasma Swamp', 'Toxic fog and hidden ruins'],
      ['Infinite Glacier', 'Endless frozen wastes'],
      ['Lightning Canyons', 'Storm-scarred ravines'],
      ['Corrupted Abyss', 'The heart of the darkness'],
    ],
  },
  resources: {
    eyebrow: 'Seals & Crystals',
    title: 'The 5 Resources',
    sub: 'Five core resources power every stage of your progression — from building your Sanctuary and researching spells to summoning units and claiming territory across Aethelgard.',
    items: [
      ['Mana Crystals', 'Fuel for spells, research and Sanctuary growth.'],
      ['Forge Crystals', 'Raw power for buildings, weapons and armor.'],
      ['Spirit Seals', 'Summon and train units and heroes.'],
      ['Dominion Seals', 'Claim territory, found and expand villages.'],
      ['Sanctuary Essence', 'The rare core that upgrades your Sanctuary.'],
    ],
  },
  eco: {
    eyebrow: 'Ecosystem directive',
    title: 'Soneium → PayMaker → BlockMaker',
    sub: 'Your Commander is more than an avatar: it is IP you own, personalize and can hold in your hands.',
    steps: [
      ['Soneium', 'Mint your NFT Commander', 'Your Commander lives on Soneium with its IP registered onchain.', ''],
      ['PayMaker', 'Customize in USDC', 'Buy skins and customization with direct USDC payments.', 'pay.blockmaker.xyz'],
      ['BlockMaker', 'Export & 3D print', 'Modular meshes, onchain IP registry and STL or 3MF export to print your Commander, or sell it on the marketplace.', 'blockmaker.xyz'],
    ],
  },
  cta: {
    title: 'The Sanctuary awaits, Commander.',
    sub: 'Claim your spot in Aethelgard before the season starts.',
    play: 'Enter the Sanctuary',
    blockmaker: 'Visit BlockMaker',
  },
  footer: {
    tagline: 'Persistent anime strategy on Soneium.',
    links: 'Links',
    contact: 'Contact',
    rights: 'All rights reserved.',
    part: 'Part of the BlockMaker ecosystem.',
  },
};

const es: typeof en = {
  nav: { world: 'Mundo', resources: 'Recursos', ecosystem: 'Ecosistema', play: 'Jugar' },
  status: { early: 'Acceso Anticipado', season1: 'Temporada 1 en vivo' },
  hero: {
    badge: 'Estrategia anime persistente · Construido en Soneium',
    title1: 'Forja tu Santuario.',
    title2: 'Conquista Aethelgard.',
    sub: 'AniMaker es un juego de estrategia persistente anime. Levanta tu Santuario, lidera con tu Comandante NFT y conquista un mapa estratégico de 9 sectores con navegación por coordenadas — con progresión estratégica de recursos e IP onchain en Soneium. Además, imprime tu personaje y objetos favoritos en 3D desde su malla, o véndelos en el marketplace de BlockMaker.',
    ctaPlay: 'Entrar a playani.blockmaker.xyz',
    ctaExplore: 'Explorar Aethelgard',
    replay: 'Repetir',
    stats: [['9', 'Sectores'], ['5', 'Recursos'], ['3D', 'Santuario y Mapa']],
    showSanctuary: 'Santuario 3D',
    showMap: 'Mega-Mapa · 9 sectores',
  },
  world: {
    eyebrow: 'El Mundo',
    title: 'Santuario 3D y el Mega-Mapa de Aethelgard',
    sanctuaryTitle: 'Tu Santuario 3D',
    sanctuaryText: 'Una base estratégica 3D que construyes, mejoras y defiendes. Cada estructura produce recursos, entrena unidades y refleja tu estilo como Comandante.',
    mapTitle: 'Mega-Mapa por coordenadas',
    mapText: 'Un mapa 3D estratégico amplio y continuo dividido en 9 sectores conectados. Muévete y ubica objetivos mediante navegación por coordenadas para planificar rutas, avances, alianzas y control territorial.',
    alliancesTitle: 'Alianzas y Control Territorial',
    alliancesText: 'Coordina rutas, defiende puntos clave y expande el dominio de tu coalición por los 9 sectores.',
    progressionTitle: 'Progresión y Estrategia',
    progressionText: 'Evoluciona las estructuras de tu Santuario, entrena escuadrones y gestiona recursos para dominar Aethelgard.',
    sectorsTitle: 'Los 9 sectores',
    sectors: [
      ['Archipiélago Celeste', 'Islas flotantes sobre las nubes'],
      ['Santuarios del Bosque', 'Bosques ancestrales y templos espirituales'],
      ['Forja Subterránea', 'Salones de magma y mineral profundo'],
      ['Llanuras del Amanecer', 'Campos dorados abiertos'],
      ['Desierto de Cristal', 'Dunas de fragmentos brillantes'],
      ['Pantano de Miasma', 'Niebla tóxica y ruinas ocultas'],
      ['Glaciar del Infinito', 'Páramos helados sin fin'],
      ['Cañones del Relámpago', 'Barrancos marcados por tormentas'],
      ['Abismo Corrupto', 'El corazón de la oscuridad'],
    ],
  },
  resources: {
    eyebrow: 'Sellos y Cristales',
    title: 'Los 5 Recursos',
    sub: 'Cinco recursos esenciales impulsan cada etapa de tu progresión: desde construir tu Santuario e investigar hechizos hasta invocar unidades y reclamar territorio en Aethelgard.',
    items: [
      ['Cristales de Maná', 'Combustible para hechizos, investigación y crecimiento del Santuario.'],
      ['Cristales de Forja', 'Poder bruto para edificios, armas y armaduras.'],
      ['Sellos Espirituales', 'Invoca y entrena unidades y héroes.'],
      ['Sellos de Dominio', 'Reclama territorio, funda y expande aldeas.'],
      ['Esencia de Santuario', 'El núcleo raro que mejora tu Santuario.'],
    ],
  },
  eco: {
    eyebrow: 'Consigna del ecosistema',
    title: 'Soneium → PayMaker → BlockMaker',
    sub: 'Tu Comandante es más que un avatar: es IP que posees, personalizas y puedes tener en tus manos.',
    steps: [
      ['Soneium', 'Mintea tu Comandante NFT', 'Tu Comandante vive en Soneium con su IP registrada onchain.', ''],
      ['PayMaker', 'Personaliza en USDC', 'Compra skins y personalización con pagos directos en USDC.', 'pay.blockmaker.xyz'],
      ['BlockMaker', 'Exporta e imprime en 3D', 'Mallas modulares, registro de IP onchain y exportación STL o 3MF para imprimir tu Comandante, o venderlo en el marketplace.', 'blockmaker.xyz'],
    ],
  },
  cta: {
    title: 'El Santuario te espera, Comandante.',
    sub: 'Reclama tu lugar en Aethelgard antes de que empiece la temporada.',
    play: 'Entrar al Santuario',
    blockmaker: 'Visitar BlockMaker',
  },
  footer: {
    tagline: 'Estrategia anime persistente en Soneium.',
    links: 'Enlaces',
    contact: 'Contacto',
    rights: 'Todos los derechos reservados.',
    part: 'Parte del ecosistema BlockMaker.',
  },
};

const dict = { en, es };
type Dict = typeof en;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({ lang: 'en', setLang: () => {}, t: en });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('animaker-lang') as Lang) || 'en');
  useEffect(() => {
    localStorage.setItem('animaker-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
