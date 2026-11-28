// Global Location & Country Personalization Service
export const LocationService = {
  // Countries and their key cities with geographical coordinates & atmospheric profiles
  countries: [
    {
      code: 'IN',
      name: 'India',
      flag: '🇮🇳',
      center: [20.5937, 78.9629],
      defaultZoom: 5,
      cities: [
        {
          id: 'in-mumbai',
          name: 'Mumbai',
          state: 'Maharashtra',
          station: 'Bandra-Kurla Complex • Station 04',
          coords: [19.0760, 72.8777],
          aqi: 142,
          status: 'Moderate',
          temp: '29.2°C',
          humidity: '72%',
          pressure: '1011 hPa',
          wind: '7.8 km/h WSW',
          pm25: 52.4,
          pm10: 108.6,
          no2: 28.4,
          o3: 31.0,
          co: 0.8,
          so2: 4.2,
          tvoc: 145,
          inversionRisk: 'Marine Stagnation',
          commuteClean: 'Western Railway Subterranean Metro Line 3',
          commuteDirty: 'Western Express Highway',
          recreationSpot: 'Sanjay Gandhi National Park Canopy',
          advisory: 'Coastal humidity and vehicle exhaust creating secondary particulate accumulation along Western Express Highway.'
        },
        {
          id: 'in-delhi',
          name: 'Delhi NCR',
          state: 'National Capital Region',
          station: 'Anand Vihar • Station 01',
          coords: [28.6139, 77.2090],
          aqi: 285,
          status: 'Severe Smog',
          temp: '21.5°C',
          humidity: '64%',
          pressure: '1016 hPa',
          wind: '3.1 km/h NW',
          pm25: 185.0,
          pm10: 295.4,
          no2: 64.2,
          o3: 45.1,
          co: 2.1,
          so2: 9.8,
          tvoc: 320,
          inversionRisk: 'Critical Winter Inversion',
          commuteClean: 'Delhi Metro Magenta Line Subterranean',
          commuteDirty: 'Ring Road & Outer Bypass Corridors',
          recreationSpot: 'Sunder Nursery Forest Sanctuary',
          advisory: 'Strong temperature inversion trapping nocturnal particulate plumes below 200m boundary layer.'
        },
        {
          id: 'in-bengaluru',
          name: 'Bengaluru',
          state: 'Karnataka',
          station: 'Cubbon Park Observatory • Station 06',
          coords: [12.9716, 77.5946],
          aqi: 48,
          status: 'Optimum',
          temp: '24.1°C',
          humidity: '55%',
          pressure: '1013 hPa',
          wind: '9.4 km/h E',
          pm25: 11.2,
          pm10: 28.5,
          no2: 12.0,
          o3: 24.5,
          co: 0.3,
          so2: 1.5,
          tvoc: 55,
          inversionRisk: 'Low (Plateau Dispersion)',
          commuteClean: 'Namma Metro Purple Line Elevated',
          commuteDirty: 'Outer Ring Road Silk Board Junction',
          recreationSpot: 'Lalbagh Botanical Lake Perimeter',
          advisory: 'Favorable Deccan plateau elevation aiding clean daytime atmospheric ventilation.'
        },
        {
          id: 'in-pune',
          name: 'Pune',
          state: 'Maharashtra',
          station: 'Shivajinagar Hills • Station 02',
          coords: [18.5204, 73.8567],
          aqi: 78,
          status: 'Moderate',
          temp: '26.4°C',
          humidity: '50%',
          pressure: '1012 hPa',
          wind: '6.5 km/h W',
          pm25: 24.6,
          pm10: 58.2,
          no2: 18.2,
          o3: 28.0,
          co: 0.5,
          so2: 2.4,
          tvoc: 85,
          inversionRisk: 'Moderate Valley Stagnation',
          commuteClean: 'Pune Metro Line 1 Corridor',
          commuteDirty: 'Mumbai-Pune Bypass',
          recreationSpot: 'Vetal Tekdi Highland Sanctuary',
          advisory: 'Valley topography causes morning particulate settling; daytime sunshine aids dispersion.'
        },
        {
          id: 'in-hyderabad',
          name: 'Hyderabad',
          state: 'Telangana',
          station: 'Gachibowli Tech Corridor • Station 08',
          coords: [17.3850, 78.4867],
          aqi: 92,
          status: 'Moderate',
          temp: '28.0°C',
          humidity: '48%',
          pressure: '1012 hPa',
          wind: '8.0 km/h SE',
          pm25: 31.8,
          pm10: 69.4,
          no2: 21.0,
          o3: 32.4,
          co: 0.6,
          so2: 3.1,
          tvoc: 98,
          inversionRisk: 'Low to Moderate',
          commuteClean: 'Hyderabad Metro Blue Line',
          commuteDirty: 'Hitec City Junction Arterial',
          recreationSpot: 'KBR National Park Eco-Trail',
          advisory: 'Light mineral dust suspension combined with peak tech-corridor commute traffic.'
        }
      ]
    },
    {
      code: 'GB',
      name: 'United Kingdom',
      flag: '🇬🇧',
      center: [54.5, -3.5],
      defaultZoom: 6,
      cities: [
        {
          id: 'gb-london',
          name: 'London',
          state: 'Greater London',
          station: 'Westminster Thames Array • Station 01',
          coords: [51.5074, -0.1278],
          aqi: 32,
          status: 'Optimum',
          temp: '14.5°C',
          humidity: '68%',
          pressure: '1018 hPa',
          wind: '12.4 km/h SW',
          pm25: 7.8,
          pm10: 15.2,
          no2: 18.4,
          o3: 26.1,
          co: 0.2,
          so2: 1.1,
          tvoc: 42,
          inversionRisk: 'Low (Atlantic Flow)',
          commuteClean: 'London Underground Jubilee Line / Elizabeth Line',
          commuteDirty: 'M25 Motorway Orbital Ring',
          recreationSpot: 'Hyde Park & Kensington Gardens Sanctuary',
          advisory: 'Strong Atlantic marine westerly winds dispersing urban vehicular exhaust efficiently.'
        },
        {
          id: 'gb-manchester',
          name: 'Manchester',
          state: 'Greater Manchester',
          station: 'Piccadilly Basin • Station 03',
          coords: [53.4808, -2.2426],
          aqi: 28,
          status: 'Pristine',
          temp: '12.8°C',
          humidity: '75%',
          pressure: '1015 hPa',
          wind: '14.0 km/h WNW',
          pm25: 6.2,
          pm10: 12.4,
          no2: 14.1,
          o3: 28.0,
          co: 0.2,
          so2: 0.9,
          tvoc: 35,
          inversionRisk: 'Zero (Pennine Front Clearing)',
          commuteClean: 'Metrolink Electric Tram Network',
          commuteDirty: 'M60 Ring Road Corridor',
          recreationSpot: 'Heaton Park Highland Woods',
          advisory: 'Precipitation front washed particulate matter from boundary layer.'
        },
        {
          id: 'gb-birmingham',
          name: 'Birmingham',
          state: 'West Midlands',
          station: 'New Street Urban Matrix • Station 02',
          coords: [52.4862, -1.8904],
          aqi: 38,
          status: 'Good',
          temp: '13.2°C',
          humidity: '70%',
          pressure: '1017 hPa',
          wind: '9.8 km/h SW',
          pm25: 9.1,
          pm10: 18.0,
          no2: 22.3,
          o3: 25.0,
          co: 0.3,
          so2: 1.2,
          tvoc: 50,
          inversionRisk: 'Low',
          commuteClean: 'West Midlands Metro Tram Network',
          commuteDirty: 'A38(M) Aston Expressway',
          recreationSpot: 'Sutton Park Nature Reserve',
          advisory: 'Moderate traffic corridor density with stable boundary layer clearing.'
        },
        {
          id: 'gb-edinburgh',
          name: 'Edinburgh',
          state: 'Scotland',
          station: 'Princes Street Observatory • Station 05',
          coords: [55.9533, -3.1883],
          aqi: 19,
          status: 'Pristine',
          temp: '10.5°C',
          humidity: '72%',
          pressure: '1020 hPa',
          wind: '18.2 km/h NE',
          pm25: 4.1,
          pm10: 8.9,
          no2: 9.5,
          o3: 31.0,
          co: 0.1,
          so2: 0.7,
          tvoc: 24,
          inversionRisk: 'Pristine Coastal Air',
          commuteClean: 'Edinburgh Tram Coastal Corridor',
          commuteDirty: 'City Bypass A720',
          recreationSpot: 'Holyrood Park & Arthur\'s Seat Reserve',
          advisory: 'Firth of Forth maritime gale currents delivering exceptionally pristine air quality.'
        }
      ]
    },
    {
      code: 'US',
      name: 'United States',
      flag: '🇺🇸',
      center: [39.8283, -98.5795],
      defaultZoom: 4,
      cities: [
        {
          id: 'us-nyc',
          name: 'New York City',
          state: 'New York',
          station: 'Central Park Environmental Lab • Station 04',
          coords: [40.7128, -74.0060],
          aqi: 34,
          status: 'Optimum',
          temp: '16.8°C',
          humidity: '52%',
          pressure: '1016 hPa',
          wind: '11.0 km/h NW',
          pm25: 8.2,
          pm10: 16.5,
          no2: 19.8,
          o3: 29.2,
          co: 0.3,
          so2: 1.3,
          tvoc: 48,
          inversionRisk: 'Low Coastal Breeze',
          commuteClean: 'MTA Subway Lines 4/5/6 Subterranean',
          commuteDirty: 'FDR Drive & Brooklyn-Queens Expressway',
          recreationSpot: 'Central Park Ramble Canopy',
          advisory: 'Hudson Valley northwestern wind corridor keeping urban canopy clear.'
        },
        {
          id: 'us-la',
          name: 'Los Angeles',
          state: 'California',
          station: 'Downtown LA Basin Array • Station 02',
          coords: [34.0522, -118.2437],
          aqi: 68,
          status: 'Moderate',
          temp: '22.4°C',
          humidity: '58%',
          pressure: '1013 hPa',
          wind: '5.2 km/h SW',
          pm25: 20.4,
          pm10: 44.8,
          no2: 32.1,
          o3: 42.0,
          co: 0.6,
          so2: 1.8,
          tvoc: 110,
          inversionRisk: 'Photochemical Basin Trapping',
          commuteClean: 'Metro B Line (Red) Subterranean',
          commuteDirty: 'I-405 San Diego Freeway Corridor',
          recreationSpot: 'Griffith Park Highland Trails',
          advisory: 'San Gabriel mountains creating classic thermal inversion trap during afternoon solar peak.'
        },
        {
          id: 'us-chicago',
          name: 'Chicago',
          state: 'Illinois',
          station: 'Loop Lakefront Node • Station 07',
          coords: [41.8781, -87.6298],
          aqi: 26,
          status: 'Pristine',
          temp: '13.2°C',
          humidity: '60%',
          pressure: '1019 hPa',
          wind: '16.5 km/h ENE',
          pm25: 5.9,
          pm10: 13.0,
          no2: 14.5,
          o3: 27.0,
          co: 0.2,
          so2: 0.8,
          tvoc: 38,
          inversionRisk: 'Zero (Lakefront Ventilation)',
          commuteClean: 'CTA Elevated Rail (L) Blue/Red Lines',
          commuteDirty: 'I-90/94 Dan Ryan Expressway',
          recreationSpot: 'Lincoln Park Lakefront Trail',
          advisory: 'Lake Michigan shoreline breeze circulation preventing localized stagnation.'
        },
        {
          id: 'us-seattle',
          name: 'Seattle',
          state: 'Washington',
          station: 'Puget Sound Marine Sensor • Station 05',
          coords: [47.6062, -122.3321],
          aqi: 18,
          status: 'Pristine',
          temp: '12.0°C',
          humidity: '74%',
          pressure: '1021 hPa',
          wind: '8.4 km/h WNW',
          pm25: 3.8,
          pm10: 8.2,
          no2: 10.2,
          o3: 25.0,
          co: 0.1,
          so2: 0.5,
          tvoc: 22,
          inversionRisk: 'Pristine Canopy Inflow',
          commuteClean: 'Link Light Rail 1 Line',
          commuteDirty: 'Interstate 5 Urban Corridor',
          recreationSpot: 'Discovery Park Coastal Reserve',
          advisory: 'Pacific rainforest canopy and Puget Sound marine winds provide pristine breathing conditions.'
        }
      ]
    },
    {
      code: 'JP',
      name: 'Japan',
      flag: '🇯🇵',
      center: [36.2048, 138.2529],
      defaultZoom: 5,
      cities: [
        {
          id: 'jp-tokyo',
          name: 'Tokyo',
          state: 'Kanto',
          station: 'Shinjuku Gyoen Node • Station 03',
          coords: [35.6762, 139.6503],
          aqi: 22,
          status: 'Pristine',
          temp: '17.4°C',
          humidity: '54%',
          pressure: '1018 hPa',
          wind: '10.2 km/h SSE',
          pm25: 4.9,
          pm10: 11.2,
          no2: 15.0,
          o3: 28.0,
          co: 0.2,
          so2: 0.8,
          tvoc: 32,
          inversionRisk: 'Zero (Oceanic Drift)',
          commuteClean: 'Tokyo Metro Marunouchi Line',
          commuteDirty: 'Shuto Expressway C1 Ring',
          recreationSpot: 'Meiji Jingu Sacred Forest Sanctuary',
          advisory: 'Tokyo Bay oceanic breeze and strict low-emission standards maintaining pristine air quality.'
        },
        {
          id: 'jp-osaka',
          name: 'Osaka',
          state: 'Kansai',
          station: 'Umeda Sky Array • Station 01',
          coords: [34.6937, 135.5023],
          aqi: 35,
          status: 'Optimum',
          temp: '19.0°C',
          humidity: '58%',
          pressure: '1016 hPa',
          wind: '8.1 km/h W',
          pm25: 8.6,
          pm10: 17.4,
          no2: 19.5,
          o3: 29.0,
          co: 0.3,
          so2: 1.0,
          tvoc: 46,
          inversionRisk: 'Low',
          commuteClean: 'Osaka Metro Midosuji Line',
          commuteDirty: 'Hanshin Expressway Loop',
          recreationSpot: 'Osaka Castle Park Arboretum',
          advisory: 'Osaka Bay afternoon sea breeze clearing morning industrial traffic particulate.'
        }
      ]
    },
    {
      code: 'DE',
      name: 'Germany',
      flag: '🇩🇪',
      center: [51.1657, 10.4515],
      defaultZoom: 6,
      cities: [
        {
          id: 'de-berlin',
          name: 'Berlin',
          state: 'Berlin',
          station: 'Tiergarten Environmental Node • Station 02',
          coords: [52.5200, 13.4050],
          aqi: 29,
          status: 'Optimum',
          temp: '15.2°C',
          humidity: '62%',
          pressure: '1017 hPa',
          wind: '11.5 km/h NW',
          pm25: 7.1,
          pm10: 14.8,
          no2: 17.0,
          o3: 27.4,
          co: 0.2,
          so2: 0.9,
          tvoc: 40,
          inversionRisk: 'Low Plains Ventilation',
          commuteClean: 'Berlin U-Bahn U2 / S-Bahn Ring',
          commuteDirty: 'A100 Stadtautobahn',
          recreationSpot: 'Großer Tiergarten Forest Canopy',
          advisory: 'North German plain westerly front delivering steady fresh air displacement.'
        },
        {
          id: 'de-munich',
          name: 'Munich',
          state: 'Bavaria',
          station: 'Englischer Garten Array • Station 01',
          coords: [48.1351, 11.5820],
          aqi: 24,
          status: 'Pristine',
          temp: '14.1°C',
          humidity: '65%',
          pressure: '1020 hPa',
          wind: '9.2 km/h S',
          pm25: 5.6,
          pm10: 12.0,
          no2: 14.2,
          o3: 30.0,
          co: 0.2,
          so2: 0.7,
          tvoc: 31,
          inversionRisk: 'Alpine Föhn Dispersion',
          commuteClean: 'Munich U-Bahn U3/U6 Subway',
          commuteDirty: 'Mittlerer Ring Arterial',
          recreationSpot: 'Englischer Garten Isar Riverfront',
          advisory: 'Alpine southerly Föhn breeze actively purging regional vehicular particulate.'
        }
      ]
    },
    {
      code: 'FR',
      name: 'France',
      flag: '🇫🇷',
      center: [46.2276, 2.2137],
      defaultZoom: 6,
      cities: [
        {
          id: 'fr-paris',
          name: 'Paris',
          state: 'Île-de-France',
          station: 'Jardin du Luxembourg Node • Station 04',
          coords: [48.8566, 2.3522],
          aqi: 38,
          status: 'Good',
          temp: '17.2°C',
          humidity: '60%',
          pressure: '1017 hPa',
          wind: '8.8 km/h WSW',
          pm25: 9.4,
          pm10: 18.6,
          no2: 24.1,
          o3: 26.5,
          co: 0.3,
          so2: 1.2,
          tvoc: 52,
          inversionRisk: 'Moderate Urban Inversion',
          commuteClean: 'Paris Métro Ligne 14 Automatique',
          commuteDirty: 'Boulevard Périphérique Ring',
          recreationSpot: 'Bois de Boulogne Sanctuary',
          advisory: 'Seine basin light atmospheric stagnation; low-emission zone maintaining acceptable air quality.'
        }
      ]
    },
    {
      code: 'AE',
      name: 'United Arab Emirates',
      flag: '🇦🇪',
      center: [23.4241, 53.8478],
      defaultZoom: 7,
      cities: [
        {
          id: 'ae-dubai',
          name: 'Dubai',
          state: 'Dubai',
          station: 'DIFC Financial Observatory • Station 01',
          coords: [25.2048, 55.2708],
          aqi: 82,
          status: 'Moderate',
          temp: '32.5°C',
          humidity: '42%',
          pressure: '1009 hPa',
          wind: '14.2 km/h NW',
          pm25: 28.5,
          pm10: 84.0,
          no2: 19.8,
          o3: 38.0,
          co: 0.4,
          so2: 3.5,
          tvoc: 75,
          inversionRisk: 'Desert Mineral Dust Flux',
          commuteClean: 'Dubai Metro Red Line Driverless',
          commuteDirty: 'Sheikh Zayed Road E11 Highway',
          recreationSpot: 'Al Barari Botanical Sanctuary',
          advisory: 'Northwesterly Shamal winds transporting fine desert mineral particulates over coastal corridor.'
        }
      ]
    },
    {
      code: 'AU',
      name: 'Australia',
      flag: '🇦🇺',
      center: [-25.2744, 133.7751],
      defaultZoom: 4,
      cities: [
        {
          id: 'au-sydney',
          name: 'Sydney',
          state: 'New South Wales',
          station: 'Royal Botanic Garden • Station 01',
          coords: [-33.8688, 151.2093],
          aqi: 19,
          status: 'Pristine',
          temp: '22.1°C',
          humidity: '56%',
          pressure: '1022 hPa',
          wind: '15.4 km/h ENE',
          pm25: 4.2,
          pm10: 9.8,
          no2: 11.0,
          o3: 28.2,
          co: 0.1,
          so2: 0.6,
          tvoc: 26,
          inversionRisk: 'Pristine Maritime Jet',
          commuteClean: 'Sydney Metro Northwest / City Line',
          commuteDirty: 'M4 Western Motorway',
          recreationSpot: 'Centennial Parklands Sanctuary',
          advisory: 'Clean Tasman Sea maritime easterly airflow sustaining pristine coastal atmospheric conditions.'
        }
      ]
    }
  ],

  subscribers: [],

  // Initialize from localStorage or default to India (with browser locale fallback)
  init() {
    let saved = null;
    if (typeof localStorage !== 'undefined') {
      try {
        saved = localStorage.getItem('airaware_location');
      } catch (e) {
        // ignore localStorage access errors
      }
    }

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const country = this.countries.find(c => c.code === parsed.countryCode);
        if (country) {
          const city = country.cities.find(c => c.id === parsed.cityId) || country.cities[0];
          this.currentCountry = country;
          this.currentCity = city;
          return;
        }
      } catch (e) {
        console.error('Error loading location from localStorage', e);
      }
    }

    // Default to India (or match browser language if applicable)
    let defaultCountryCode = 'IN';
    const navLang = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : '';
    if (navLang.includes('en-GB')) defaultCountryCode = 'GB';
    else if (navLang.includes('en-US')) defaultCountryCode = 'US';
    else if (navLang.includes('ja')) defaultCountryCode = 'JP';
    else if (navLang.includes('de')) defaultCountryCode = 'DE';
    else if (navLang.includes('fr')) defaultCountryCode = 'FR';

    const defaultCountry = this.countries.find(c => c.code === defaultCountryCode) || this.countries[0];
    this.currentCountry = defaultCountry;
    this.currentCity = defaultCountry.cities[0];
    this.save();
  },

  getCurrentLocation() {
    if (!this.currentCountry || !this.currentCity) this.init();
    return {
      country: this.currentCountry,
      city: this.currentCity,
      isSimulated: true,
      simulationLabel: 'Simulated Fallback Data (Used only if live Open-Meteo API is offline)'
    };
  },

  setCountry(countryCode, { silent = false } = {}) {
    const country = this.countries.find(c => c.code === countryCode);
    if (!country) return;
    this.currentCountry = country;
    this.currentCity = country.cities[0];
    this.save();
    if (!silent) this.notify();
    return this.getCurrentLocation();
  },

  setCity(cityId, { silent = false } = {}) {
    if (!this.currentCountry) this.init();
    const city = this.currentCountry.cities.find(c => c.id === cityId);
    if (!city) {
      for (const country of this.countries) {
        const found = country.cities.find(c => c.id === cityId);
        if (found) {
          this.currentCountry = country;
          this.currentCity = found;
          this.save();
          if (!silent) this.notify();
          return this.getCurrentLocation();
        }
      }
      return;
    }
    this.currentCity = city;
    this.save();
    if (!silent) this.notify();
    return this.getCurrentLocation();
  },

  save() {
    if (typeof localStorage === 'undefined' || !this.currentCountry || !this.currentCity) return;
    try {
      localStorage.setItem('airaware_location', JSON.stringify({
        countryCode: this.currentCountry.code,
        cityId: this.currentCity.id
      }));
    } catch (e) {
      // ignore storage quota / sandbox write errors
    }
  },

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  },

  notify() {
    const loc = this.getCurrentLocation();
    this.subscribers.forEach(cb => {
      try {
        cb(loc);
      } catch (err) {
        console.error('Subscriber error on location change', err);
      }
    });
  }
};

// Initialize immediately
LocationService.init();
