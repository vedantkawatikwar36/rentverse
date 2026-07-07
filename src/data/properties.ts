export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'Single-Family Home' | 'Condo' | 'Townhouse' | 'Multi-Family' | 'Cabin' | 'Luxury Estate';
  priceUSD: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  images: string[];
  schoolRating: number; // Out of 10
  hoaFeesUSD: number;   // Monthly HOA
  propertyTaxAnnualUSD: number;
  acceptedCryptos: ('BTC' | 'ETH' | 'SOL' | 'USDC')[];
  blockchainEscrowEnabled: boolean;
  features: string[];
}

export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'The Obsidian Pavilion',
    description: 'A masterpiece of contemporary architecture situated in the Hollywood Hills. Featuring panoramic views of the Los Angeles basin, automated glass walls, an infinity pool, and custom marble finishes. Fully integrated with smart home technology.',
    type: 'Luxury Estate',
    priceUSD: 4850000,
    address: '8420 Sunset View Drive',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90069',
    beds: 5,
    baths: 6,
    sqft: 6800,
    yearBuilt: 2023,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 9,
    hoaFeesUSD: 350,
    propertyTaxAnnualUSD: 58200,
    acceptedCryptos: ['BTC', 'ETH', 'SOL', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Infinity Pool', 'Smart Automation', 'Private Gym', 'Home Theater', 'Panoramic Views']
  },
  {
    id: 'prop-2',
    title: 'Brickell Flatiron Penthouse',
    description: 'Breathtaking 52nd-floor penthouse offering unmatched views of Biscayne Bay and the Miami skyline. Double-height ceilings, a private rooftop deck, and access to premium building amenities including a sky spa and fitness center.',
    type: 'Condo',
    priceUSD: 1950000,
    address: '1001 S Miami Ave PH-5201',
    city: 'Miami',
    state: 'FL',
    zip: '33130',
    beds: 3,
    baths: 3.5,
    sqft: 2950,
    yearBuilt: 2019,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 8,
    hoaFeesUSD: 1250,
    propertyTaxAnnualUSD: 23400,
    acceptedCryptos: ['ETH', 'USDC', 'SOL'],
    blockchainEscrowEnabled: true,
    features: ['24/7 Concierge', 'Rooftop Pool', 'Sky Spa', 'Private Elevator', 'Marina Access']
  },
  {
    id: 'prop-3',
    title: 'Historic Brooklyn Heights Townhouse',
    description: 'Meticulously restored multi-story Italianate townhouse originally constructed in 1885. Seamlessly blends historic details like plaster crown moldings and pocket doors with a chef-grade modern kitchen and updated HVAC.',
    type: 'Townhouse',
    priceUSD: 3100000,
    address: '42 Cranberry Street',
    city: 'Brooklyn',
    state: 'NY',
    zip: '11201',
    beds: 4,
    baths: 4,
    sqft: 3800,
    yearBuilt: 1885,
    images: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 10,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 18500,
    acceptedCryptos: ['BTC', 'ETH', 'USDC'],
    blockchainEscrowEnabled: false,
    features: ['Private Garden', 'Wine Cellar', 'Original Fireplaces', 'Finished Basement', 'High Ceilings']
  },
  {
    id: 'prop-4',
    title: 'Aspen Timberline Lodge',
    description: 'A luxurious mountain escape tucked in the evergreens of Red Mountain. Boasting massive floor-to-ceiling windows, exposed log beams, a stone fireplace, and a ski-in/ski-out boot room. Unobstructed views of the Aspen slopes.',
    type: 'Cabin',
    priceUSD: 2650000,
    address: '710 Red Mountain Road',
    city: 'Aspen',
    state: 'CO',
    zip: '81611',
    beds: 4,
    baths: 4.5,
    sqft: 4200,
    yearBuilt: 2015,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 9,
    hoaFeesUSD: 180,
    propertyTaxAnnualUSD: 16200,
    acceptedCryptos: ['BTC', 'SOL', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Ski-in/Ski-out', 'Outdoor Hot Tub', 'Heated Driveway', 'Stone Fireplace', 'Sauna']
  },
  {
    id: 'prop-5',
    title: 'Rainey Street Multi-Family Compound',
    description: 'A rare investment opportunity in downtown Austin. This modern duplex features clean lines, native landscaping, separate utility meters, and an exceptional rental history. Fully occupied and yielding high cap rates.',
    type: 'Multi-Family',
    priceUSD: 1450000,
    address: '74 East Avenue',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    beds: 6,
    baths: 6,
    sqft: 3400,
    yearBuilt: 2021,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 7,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 21000,
    acceptedCryptos: ['BTC', 'ETH', 'SOL', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Duplex Setup', 'High Rental Yield', 'Solar Panels', 'Electric Car Chargers', 'Walkable to Downtown']
  },
  {
    id: 'prop-6',
    title: 'Pacific Heights Modern Craftsman',
    description: 'A stunning blend of traditional craftsmanship and modern design in San Francisco\'s most prestigious neighborhood. Features a gourmet kitchen, dynamic indoor-outdoor flow to a landscaped deck, and premium ocean views.',
    type: 'Single-Family Home',
    priceUSD: 3950000,
    address: '2640 Jackson Street',
    city: 'San Francisco',
    state: 'CA',
    zip: '94115',
    beds: 4,
    baths: 4.5,
    sqft: 4500,
    yearBuilt: 2018,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598257006458-087169a1f08d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 9,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 46800,
    acceptedCryptos: ['BTC', 'ETH', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Ocean Views', 'Gourmet Kitchen', 'Wine Cellar', 'Smart Lighting', 'Eco-Friendly Insulation']
  },
  {
    id: 'prop-7',
    title: 'Seattle Evergreen Estate',
    description: 'A beautiful craftsman home situated in the lush green hills of Seattle. High-quality cedar wood construction, double-height living areas, an expansive wooden deck, and a state-of-the-art geo-thermal heating system.',
    type: 'Single-Family Home',
    priceUSD: 1750000,
    address: '1405 E Galer St',
    city: 'Seattle',
    state: 'WA',
    zip: '98112',
    beds: 4,
    baths: 3.5,
    sqft: 3400,
    yearBuilt: 2020,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598257006458-087169a1f08d?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 8,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 14200,
    acceptedCryptos: ['BTC', 'USDC', 'SOL'],
    blockchainEscrowEnabled: true,
    features: ['Wood Deck', 'Geo-Thermal Heating', 'EV Charger', 'Rainwater Harvest', 'Mountain Views']
  },
  {
    id: 'prop-8',
    title: 'Marina Del Rey Waterfront Loft',
    description: 'Stunning waterfront loft with open-concept living, industrial steel beams, high ceilings, and full harbor view balconies. Direct walkout access to docks and beaches.',
    type: 'Condo',
    priceUSD: 1250000,
    address: '13900 Tahiti Way',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90292',
    beds: 2,
    baths: 2,
    sqft: 1850,
    yearBuilt: 2017,
    images: [
      'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 7,
    hoaFeesUSD: 480,
    propertyTaxAnnualUSD: 11000,
    acceptedCryptos: ['ETH', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Harbor Views', 'Rooftop Patio', 'Private Docking Slot', 'Industrial Design', '24/7 Security']
  },
  {
    id: 'prop-9',
    title: 'Lincoln Park Victorian Townhome',
    description: 'Beautifully preserved Victorian-style townhome featuring classic brick exterior, high arched windows, marble fireplaces, and a modern upgraded chef-kitchen layout.',
    type: 'Townhouse',
    priceUSD: 950000,
    address: '2215 N Halsted St',
    city: 'Chicago',
    state: 'IL',
    zip: '60614',
    beds: 3,
    baths: 3,
    sqft: 2700,
    yearBuilt: 1910,
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 9,
    hoaFeesUSD: 120,
    propertyTaxAnnualUSD: 8500,
    acceptedCryptos: ['BTC', 'ETH', 'SOL', 'USDC'],
    blockchainEscrowEnabled: false,
    features: ['Brick Facade', 'Marble Fireplace', 'Chef Kitchen', 'Sun Deck', 'Central Location']
  },
  {
    id: 'prop-10',
    title: 'Boston Back Bay Triplex',
    description: 'Premium investment triplex situated on historic Commonwealth Ave. Three independent luxury units, premium rental yield margins, and fully integrated security gates.',
    type: 'Multi-Family',
    priceUSD: 2890000,
    address: '320 Commonwealth Ave',
    city: 'Boston',
    state: 'MA',
    zip: '02116',
    beds: 8,
    baths: 6,
    sqft: 4800,
    yearBuilt: 1925,
    images: [
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 10,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 24500,
    acceptedCryptos: ['BTC', 'ETH', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Triplex Layout', 'High Capitalization', 'Historical Facade', 'Gated Backyard', 'Walkable To Shops']
  },
  {
    id: 'prop-11',
    title: 'Lake Tahoe A-Frame Sanctuary',
    description: 'Rustic modern A-frame cabin surrounded by towering pines. Built-in hot tub, high pine-wood beams, massive stone fireplace, and minutes from the Heavenly ski resort.',
    type: 'Cabin',
    priceUSD: 1100000,
    address: '1044 Pioneer Trail',
    city: 'Lake Tahoe',
    state: 'CA',
    zip: '96150',
    beds: 3,
    baths: 2.5,
    sqft: 2100,
    yearBuilt: 2021,
    images: [
      'https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 8,
    hoaFeesUSD: 0,
    propertyTaxAnnualUSD: 9800,
    acceptedCryptos: ['SOL', 'USDC', 'ETH'],
    blockchainEscrowEnabled: true,
    features: ['A-Frame structure', 'Pine Forest Surroundings', 'Stone Fireplace', 'Ski Access', 'Hot Tub']
  },
  {
    id: 'prop-12',
    title: 'Maui Oceanfront Sanctuary',
    description: 'Ultra-exclusive oceanfront compound overlooking the Maui shoreline. Private beach trail, volcanic rock infinity pool, glass guest pavilions, and lush tropical gardens.',
    type: 'Luxury Estate',
    priceUSD: 8900000,
    address: '120 Hana Highway',
    city: 'Maui',
    state: 'HI',
    zip: '96708',
    beds: 6,
    baths: 7.5,
    sqft: 8400,
    yearBuilt: 2022,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    schoolRating: 9,
    hoaFeesUSD: 150,
    propertyTaxAnnualUSD: 72000,
    acceptedCryptos: ['BTC', 'ETH', 'SOL', 'USDC'],
    blockchainEscrowEnabled: true,
    features: ['Direct Beach Access', 'Infinity Pool', 'Tropical Landscaping', 'Separate Guest House', 'Gated Perimeter']
  }
];
