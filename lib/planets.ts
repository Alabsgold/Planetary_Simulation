export interface CelestialBody {
  id: string;
  name: string;
  type: string;
  radius: number;       // relative to Earth = 1 (scaled for display)
  distance: number;     // relative to Earth = 1AU (scaled for display)
  orbitalSpeed: number; // speed multiplier
  rotationSpeed: number;
  color: string;
  textureUrl?: string; // We'll use procedural materials or simple colors for now unless we have URLs
  mass: string;
  gravity: string;
  temp: string;
  atmosphere: string;
  discovery: string;
  dayLength: string;
  facts: string[];
}

export const SUN_RADIUS = 5; // scaled down drastically for scene visibility

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: 'sun',
    name: 'Sun',
    type: 'Yellow Dwarf Star',
    radius: SUN_RADIUS,
    distance: 0,
    orbitalSpeed: 0,
    rotationSpeed: 0.002,
    color: '#fbbf24', // Amber/Yellow
    mass: '1.989 × 10^30 kg',
    gravity: '274 m/s²',
    temp: '5,505 °C (Surface)',
    dayLength: '27 Earth days',
    atmosphere: 'Hydrogen, Helium',
    discovery: 'Known since antiquity',
    facts: [
      'The Sun accounts for 99.86% of the mass in the solar system.',
      'One million Earths could fit inside the Sun.',
      'It takes light 8 minutes and 20 seconds to travel from the Sun to Earth.'
    ]
  },
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'Terrestrial Planet',
    radius: 0.38,
    distance: 8,
    orbitalSpeed: 4.1,
    rotationSpeed: 0.01,
    color: '#a8a8a8',
    mass: '3.30 × 10^23 kg',
    gravity: '3.7 m/s²',
    temp: '-173 to 427 °C',
    dayLength: '58d 15h 30m',
    atmosphere: 'Minimal',
    discovery: 'Known since antiquity',
    facts: [
      'Mercury is the smallest planet in the solar system.',
      'A year on Mercury is just 88 Earth days.'
    ]
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'Terrestrial Planet',
    radius: 0.95,
    distance: 12,
    orbitalSpeed: 1.6,
    rotationSpeed: -0.005,
    color: '#e0c090',
    mass: '4.87 × 10^24 kg',
    gravity: '8.87 m/s²',
    temp: '462 °C',
    dayLength: '243d 26m',
    atmosphere: 'CO2, N2',
    discovery: 'Known since antiquity',
    facts: [
      'Venus is the hottest planet in our solar system.',
      'It rotates in the opposite direction to most other planets.'
    ]
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Terrestrial Planet',
    radius: 1,
    distance: 16,
    orbitalSpeed: 1,
    rotationSpeed: 0.05,
    color: '#2b82c9', // Blue
    mass: '5.97 × 10^24 kg',
    gravity: '9.81 m/s²',
    temp: '-88 to 58 °C',
    dayLength: '24h',
    atmosphere: 'N2, O2',
    discovery: 'Known since antiquity',
    facts: [
      'Earth is the only known planet to support life.'
    ]
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'Terrestrial Planet',
    radius: 0.53,
    distance: 22,
    orbitalSpeed: 0.53,
    rotationSpeed: 0.048,
    color: '#c1440e',
    mass: '6.39 × 10^23 kg',
    gravity: '3.72 m/s²',
    temp: '-153 to 20 °C',
    dayLength: '1d 37m',
    atmosphere: 'CO2, Ar, N2',
    discovery: 'Known since antiquity',
    facts: [
      'Mars is known as the Red Planet due to iron oxide.',
      'It boasts the largest volcano, Olympus Mons.'
    ]
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Gas Giant',
    radius: 3.2,
    distance: 35,
    orbitalSpeed: 0.08,
    rotationSpeed: 0.12,
    color: '#d39c7e',
    mass: '1.90 × 10^27 kg',
    gravity: '24.79 m/s²',
    temp: '-108 °C',
    dayLength: '9h 56m',
    atmosphere: 'H2, He',
    discovery: 'Known since antiquity',
    facts: [
      'Jupiter is the largest planet in the solar system.',
      'The Great Red Spot is a giant storm.'
    ]
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'Gas Giant',
    radius: 2.8,
    distance: 48,
    orbitalSpeed: 0.03,
    rotationSpeed: 0.11,
    color: '#ead6b8',
    mass: '5.68 × 10^26 kg',
    gravity: '10.44 m/s²',
    temp: '-139 °C',
    dayLength: '10h 33m',
    atmosphere: 'H2, He',
    discovery: 'Known since antiquity',
    facts: [
      'The Jewel of the Solar System, characterized by its extensive ring system.',
      'It is the least dense planet in the solar system.'
    ]
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'Ice Giant',
    radius: 1.8,
    distance: 60,
    orbitalSpeed: 0.011,
    rotationSpeed: -0.07, // retrograde
    color: '#4b70dd',
    mass: '8.68 × 10^25 kg',
    gravity: '8.69 m/s²',
    temp: '-195 °C',
    dayLength: '17h 14m',
    atmosphere: 'H2, He, CH4',
    discovery: '1781 by William Herschel',
    facts: [
      'Uranus is the coldest planet in the solar system.',
      'It rotates on its side.'
    ]
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'Ice Giant',
    radius: 1.7,
    distance: 70,
    orbitalSpeed: 0.006,
    rotationSpeed: 0.06,
    color: '#274687',
    mass: '1.02 × 10^26 kg',
    gravity: '11.15 m/s²',
    temp: '-201 °C',
    dayLength: '16h 6m',
    atmosphere: 'H2, He, CH4',
    discovery: '1846 by Urbain Le Verrier and Johann Galle',
    facts: [
      'Neptune was the first planet located through math.',
      'It has the strongest winds in the solar system.'
    ]
  }
];
