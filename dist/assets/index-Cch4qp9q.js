import{C as j,r as W}from"./chartjs-StahAQi7.js";import{r as Y,g as X}from"./leaflet-zdHhRoWp.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function s(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=s(a);fetch(a.href,i)}})();function ee(t="overview"){return`
    <div class="flex flex-col">
      <!-- Logo Branding -->
      <div class="p-space-lg p-5 flex flex-col gap-space-sm">
        <div class="flex items-center gap-3">
          <img alt="AirAware AI Logo" class="h-8 w-auto object-contain" src="/assets/logo.png" onerror="this.src='/assets/logo.svg'">
          <span class="font-headline-sm text-lg font-bold tracking-tight text-on-surface">AirAware <span class="text-primary">AI</span></span>
          <button id="sidebar-close-btn" class="lg:hidden ml-auto p-1.5 rounded-lg text-outline hover:text-white">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full bg-surface-container-high/60 mt-1">
          <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span class="font-label-sm text-[11px] uppercase tracking-wider text-secondary">Atmospheric Intelligence v2.4</span>
        </div>
      </div>

      <!-- Observatory Matrix Section -->
      <div class="px-space-md px-4 py-space-xs">
        <div class="px-space-sm px-2 py-1 font-label-sm text-[11px] text-outline uppercase tracking-wider font-semibold">Observatory Matrix</div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex flex-col gap-1 px-3" id="sidebar-nav">
        ${[{path:"overview",name:"Overview",icon:"dashboard"},{path:"airmap",name:"AirMap",icon:"map"},{path:"ai-advisor",name:"AI Advisor",icon:"neurology"},{path:"indoor-intelligence",name:"Indoor Intelligence",icon:"sensor_door"},{path:"daily-planner",name:"Daily Planner",icon:"calendar_today"},{path:"my-impact",name:"My Impact",icon:"energy_savings_leaf"},{path:"community",name:"Community",icon:"groups"},{path:"settings",name:"Settings & Personalization",icon:"tune"}].map(n=>{const a=n.path===t,i=a?'style="background: linear-gradient(90deg, rgba(87, 112, 122, 0.28) 0%, rgba(87, 112, 122, 0.08) 100%); border-left: 3px solid rgb(123, 145, 156); box-shadow: rgba(87, 112, 122, 0.35) 0px 0px 16px -2px, rgba(123, 145, 156, 0.15) 0px 0px 12px inset; color: #FFFFFF;"':'style="transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1); border-left: 2px solid transparent;"';return`
      <a href="#${n.path}" data-path="${n.path}" class="nav-link group flex items-center gap-space-md px-space-md py-2.5 rounded-xl transition-all ${a?"active":"text-on-surface-variant"}" ${i}>
        <span class="material-symbols-outlined text-xl transition-transform group-hover:scale-110 nav-icon" style="${a?"color: #B0CBD6; font-variation-settings: 'FILL' 1;":"color: #c3c0ff;"}">${n.icon}</span>
        <span class="font-body-md text-sm font-semibold tracking-wide transition-colors ${a?"text-white":""}">${n.name}</span>
        ${a?'<span class="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#B0CBD6]"></span>':""}
      </a>
    `}).join("")}
      </nav>
    </div>

    <!-- Sensor Health & Uptime Footer -->
    <div class="p-4">
      <div class="p-3.5 rounded-2xl bg-surface-container/60 backdrop-blur-xl flex flex-col gap-2 border border-outline-variant/20">
        <div class="flex items-center justify-between">
          <span class="font-label-sm text-xs text-outline uppercase font-medium">Sensor Health</span>
          <span class="inline-flex items-center gap-1 font-label-sm text-xs text-primary">
            <span class="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>99.8% Online
          </span>
        </div>
        <div class="w-full bg-surface-container-highest rounded-full h-1 overflow-hidden">
          <div class="bg-primary-container h-1 rounded-full w-[99.8%]"></div>
        </div>
        <div class="flex items-center justify-between text-outline font-label-sm text-[11px] pt-0.5">
          <span>4,291 Sat Nodes</span>
          <span class="text-emerald-400">Zero Drift</span>
        </div>
      </div>
    </div>
  `}const d={countries:[{code:"IN",name:"India",flag:"🇮🇳",center:[20.5937,78.9629],defaultZoom:5,cities:[{id:"in-mumbai",name:"Mumbai",state:"Maharashtra",station:"Bandra-Kurla Complex • Station 04",coords:[19.076,72.8777],aqi:142,status:"Moderate",temp:"29.2°C",humidity:"72%",pressure:"1011 hPa",wind:"7.8 km/h WSW",pm25:52.4,pm10:108.6,no2:28.4,o3:31,co:.8,so2:4.2,tvoc:145,inversionRisk:"Marine Stagnation",commuteClean:"Western Railway Subterranean Metro Line 3",commuteDirty:"Western Express Highway",recreationSpot:"Sanjay Gandhi National Park Canopy",advisory:"Coastal humidity and vehicle exhaust creating secondary particulate accumulation along Western Express Highway."},{id:"in-delhi",name:"Delhi NCR",state:"National Capital Region",station:"Anand Vihar • Station 01",coords:[28.6139,77.209],aqi:285,status:"Severe Smog",temp:"21.5°C",humidity:"64%",pressure:"1016 hPa",wind:"3.1 km/h NW",pm25:185,pm10:295.4,no2:64.2,o3:45.1,co:2.1,so2:9.8,tvoc:320,inversionRisk:"Critical Winter Inversion",commuteClean:"Delhi Metro Magenta Line Subterranean",commuteDirty:"Ring Road & Outer Bypass Corridors",recreationSpot:"Sunder Nursery Forest Sanctuary",advisory:"Strong temperature inversion trapping nocturnal particulate plumes below 200m boundary layer."},{id:"in-bengaluru",name:"Bengaluru",state:"Karnataka",station:"Cubbon Park Observatory • Station 06",coords:[12.9716,77.5946],aqi:48,status:"Optimum",temp:"24.1°C",humidity:"55%",pressure:"1013 hPa",wind:"9.4 km/h E",pm25:11.2,pm10:28.5,no2:12,o3:24.5,co:.3,so2:1.5,tvoc:55,inversionRisk:"Low (Plateau Dispersion)",commuteClean:"Namma Metro Purple Line Elevated",commuteDirty:"Outer Ring Road Silk Board Junction",recreationSpot:"Lalbagh Botanical Lake Perimeter",advisory:"Favorable Deccan plateau elevation aiding clean daytime atmospheric ventilation."},{id:"in-pune",name:"Pune",state:"Maharashtra",station:"Shivajinagar Hills • Station 02",coords:[18.5204,73.8567],aqi:78,status:"Moderate",temp:"26.4°C",humidity:"50%",pressure:"1012 hPa",wind:"6.5 km/h W",pm25:24.6,pm10:58.2,no2:18.2,o3:28,co:.5,so2:2.4,tvoc:85,inversionRisk:"Moderate Valley Stagnation",commuteClean:"Pune Metro Line 1 Corridor",commuteDirty:"Mumbai-Pune Bypass",recreationSpot:"Vetal Tekdi Highland Sanctuary",advisory:"Valley topography causes morning particulate settling; daytime sunshine aids dispersion."},{id:"in-hyderabad",name:"Hyderabad",state:"Telangana",station:"Gachibowli Tech Corridor • Station 08",coords:[17.385,78.4867],aqi:92,status:"Moderate",temp:"28.0°C",humidity:"48%",pressure:"1012 hPa",wind:"8.0 km/h SE",pm25:31.8,pm10:69.4,no2:21,o3:32.4,co:.6,so2:3.1,tvoc:98,inversionRisk:"Low to Moderate",commuteClean:"Hyderabad Metro Blue Line",commuteDirty:"Hitec City Junction Arterial",recreationSpot:"KBR National Park Eco-Trail",advisory:"Light mineral dust suspension combined with peak tech-corridor commute traffic."}]},{code:"GB",name:"United Kingdom",flag:"🇬🇧",center:[54.5,-3.5],defaultZoom:6,cities:[{id:"gb-london",name:"London",state:"Greater London",station:"Westminster Thames Array • Station 01",coords:[51.5074,-.1278],aqi:32,status:"Optimum",temp:"14.5°C",humidity:"68%",pressure:"1018 hPa",wind:"12.4 km/h SW",pm25:7.8,pm10:15.2,no2:18.4,o3:26.1,co:.2,so2:1.1,tvoc:42,inversionRisk:"Low (Atlantic Flow)",commuteClean:"London Underground Jubilee Line / Elizabeth Line",commuteDirty:"M25 Motorway Orbital Ring",recreationSpot:"Hyde Park & Kensington Gardens Sanctuary",advisory:"Strong Atlantic marine westerly winds dispersing urban vehicular exhaust efficiently."},{id:"gb-manchester",name:"Manchester",state:"Greater Manchester",station:"Piccadilly Basin • Station 03",coords:[53.4808,-2.2426],aqi:28,status:"Pristine",temp:"12.8°C",humidity:"75%",pressure:"1015 hPa",wind:"14.0 km/h WNW",pm25:6.2,pm10:12.4,no2:14.1,o3:28,co:.2,so2:.9,tvoc:35,inversionRisk:"Zero (Pennine Front Clearing)",commuteClean:"Metrolink Electric Tram Network",commuteDirty:"M60 Ring Road Corridor",recreationSpot:"Heaton Park Highland Woods",advisory:"Precipitation front washed particulate matter from boundary layer."},{id:"gb-birmingham",name:"Birmingham",state:"West Midlands",station:"New Street Urban Matrix • Station 02",coords:[52.4862,-1.8904],aqi:38,status:"Good",temp:"13.2°C",humidity:"70%",pressure:"1017 hPa",wind:"9.8 km/h SW",pm25:9.1,pm10:18,no2:22.3,o3:25,co:.3,so2:1.2,tvoc:50,inversionRisk:"Low",commuteClean:"West Midlands Metro Tram Network",commuteDirty:"A38(M) Aston Expressway",recreationSpot:"Sutton Park Nature Reserve",advisory:"Moderate traffic corridor density with stable boundary layer clearing."},{id:"gb-edinburgh",name:"Edinburgh",state:"Scotland",station:"Princes Street Observatory • Station 05",coords:[55.9533,-3.1883],aqi:19,status:"Pristine",temp:"10.5°C",humidity:"72%",pressure:"1020 hPa",wind:"18.2 km/h NE",pm25:4.1,pm10:8.9,no2:9.5,o3:31,co:.1,so2:.7,tvoc:24,inversionRisk:"Pristine Coastal Air",commuteClean:"Edinburgh Tram Coastal Corridor",commuteDirty:"City Bypass A720",recreationSpot:"Holyrood Park & Arthur's Seat Reserve",advisory:"Firth of Forth maritime gale currents delivering exceptionally pristine air quality."}]},{code:"US",name:"United States",flag:"🇺🇸",center:[39.8283,-98.5795],defaultZoom:4,cities:[{id:"us-nyc",name:"New York City",state:"New York",station:"Central Park Environmental Lab • Station 04",coords:[40.7128,-74.006],aqi:34,status:"Optimum",temp:"16.8°C",humidity:"52%",pressure:"1016 hPa",wind:"11.0 km/h NW",pm25:8.2,pm10:16.5,no2:19.8,o3:29.2,co:.3,so2:1.3,tvoc:48,inversionRisk:"Low Coastal Breeze",commuteClean:"MTA Subway Lines 4/5/6 Subterranean",commuteDirty:"FDR Drive & Brooklyn-Queens Expressway",recreationSpot:"Central Park Ramble Canopy",advisory:"Hudson Valley northwestern wind corridor keeping urban canopy clear."},{id:"us-la",name:"Los Angeles",state:"California",station:"Downtown LA Basin Array • Station 02",coords:[34.0522,-118.2437],aqi:68,status:"Moderate",temp:"22.4°C",humidity:"58%",pressure:"1013 hPa",wind:"5.2 km/h SW",pm25:20.4,pm10:44.8,no2:32.1,o3:42,co:.6,so2:1.8,tvoc:110,inversionRisk:"Photochemical Basin Trapping",commuteClean:"Metro B Line (Red) Subterranean",commuteDirty:"I-405 San Diego Freeway Corridor",recreationSpot:"Griffith Park Highland Trails",advisory:"San Gabriel mountains creating classic thermal inversion trap during afternoon solar peak."},{id:"us-chicago",name:"Chicago",state:"Illinois",station:"Loop Lakefront Node • Station 07",coords:[41.8781,-87.6298],aqi:26,status:"Pristine",temp:"13.2°C",humidity:"60%",pressure:"1019 hPa",wind:"16.5 km/h ENE",pm25:5.9,pm10:13,no2:14.5,o3:27,co:.2,so2:.8,tvoc:38,inversionRisk:"Zero (Lakefront Ventilation)",commuteClean:"CTA Elevated Rail (L) Blue/Red Lines",commuteDirty:"I-90/94 Dan Ryan Expressway",recreationSpot:"Lincoln Park Lakefront Trail",advisory:"Lake Michigan shoreline breeze circulation preventing localized stagnation."},{id:"us-seattle",name:"Seattle",state:"Washington",station:"Puget Sound Marine Sensor • Station 05",coords:[47.6062,-122.3321],aqi:18,status:"Pristine",temp:"12.0°C",humidity:"74%",pressure:"1021 hPa",wind:"8.4 km/h WNW",pm25:3.8,pm10:8.2,no2:10.2,o3:25,co:.1,so2:.5,tvoc:22,inversionRisk:"Pristine Canopy Inflow",commuteClean:"Link Light Rail 1 Line",commuteDirty:"Interstate 5 Urban Corridor",recreationSpot:"Discovery Park Coastal Reserve",advisory:"Pacific rainforest canopy and Puget Sound marine winds provide pristine breathing conditions."}]},{code:"JP",name:"Japan",flag:"🇯🇵",center:[36.2048,138.2529],defaultZoom:5,cities:[{id:"jp-tokyo",name:"Tokyo",state:"Kanto",station:"Shinjuku Gyoen Node • Station 03",coords:[35.6762,139.6503],aqi:22,status:"Pristine",temp:"17.4°C",humidity:"54%",pressure:"1018 hPa",wind:"10.2 km/h SSE",pm25:4.9,pm10:11.2,no2:15,o3:28,co:.2,so2:.8,tvoc:32,inversionRisk:"Zero (Oceanic Drift)",commuteClean:"Tokyo Metro Marunouchi Line",commuteDirty:"Shuto Expressway C1 Ring",recreationSpot:"Meiji Jingu Sacred Forest Sanctuary",advisory:"Tokyo Bay oceanic breeze and strict low-emission standards maintaining pristine air quality."},{id:"jp-osaka",name:"Osaka",state:"Kansai",station:"Umeda Sky Array • Station 01",coords:[34.6937,135.5023],aqi:35,status:"Optimum",temp:"19.0°C",humidity:"58%",pressure:"1016 hPa",wind:"8.1 km/h W",pm25:8.6,pm10:17.4,no2:19.5,o3:29,co:.3,so2:1,tvoc:46,inversionRisk:"Low",commuteClean:"Osaka Metro Midosuji Line",commuteDirty:"Hanshin Expressway Loop",recreationSpot:"Osaka Castle Park Arboretum",advisory:"Osaka Bay afternoon sea breeze clearing morning industrial traffic particulate."}]},{code:"DE",name:"Germany",flag:"🇩🇪",center:[51.1657,10.4515],defaultZoom:6,cities:[{id:"de-berlin",name:"Berlin",state:"Berlin",station:"Tiergarten Environmental Node • Station 02",coords:[52.52,13.405],aqi:29,status:"Optimum",temp:"15.2°C",humidity:"62%",pressure:"1017 hPa",wind:"11.5 km/h NW",pm25:7.1,pm10:14.8,no2:17,o3:27.4,co:.2,so2:.9,tvoc:40,inversionRisk:"Low Plains Ventilation",commuteClean:"Berlin U-Bahn U2 / S-Bahn Ring",commuteDirty:"A100 Stadtautobahn",recreationSpot:"Großer Tiergarten Forest Canopy",advisory:"North German plain westerly front delivering steady fresh air displacement."},{id:"de-munich",name:"Munich",state:"Bavaria",station:"Englischer Garten Array • Station 01",coords:[48.1351,11.582],aqi:24,status:"Pristine",temp:"14.1°C",humidity:"65%",pressure:"1020 hPa",wind:"9.2 km/h S",pm25:5.6,pm10:12,no2:14.2,o3:30,co:.2,so2:.7,tvoc:31,inversionRisk:"Alpine Föhn Dispersion",commuteClean:"Munich U-Bahn U3/U6 Subway",commuteDirty:"Mittlerer Ring Arterial",recreationSpot:"Englischer Garten Isar Riverfront",advisory:"Alpine southerly Föhn breeze actively purging regional vehicular particulate."}]},{code:"FR",name:"France",flag:"🇫🇷",center:[46.2276,2.2137],defaultZoom:6,cities:[{id:"fr-paris",name:"Paris",state:"Île-de-France",station:"Jardin du Luxembourg Node • Station 04",coords:[48.8566,2.3522],aqi:38,status:"Good",temp:"17.2°C",humidity:"60%",pressure:"1017 hPa",wind:"8.8 km/h WSW",pm25:9.4,pm10:18.6,no2:24.1,o3:26.5,co:.3,so2:1.2,tvoc:52,inversionRisk:"Moderate Urban Inversion",commuteClean:"Paris Métro Ligne 14 Automatique",commuteDirty:"Boulevard Périphérique Ring",recreationSpot:"Bois de Boulogne Sanctuary",advisory:"Seine basin light atmospheric stagnation; low-emission zone maintaining acceptable air quality."}]},{code:"AE",name:"United Arab Emirates",flag:"🇦🇪",center:[23.4241,53.8478],defaultZoom:7,cities:[{id:"ae-dubai",name:"Dubai",state:"Dubai",station:"DIFC Financial Observatory • Station 01",coords:[25.2048,55.2708],aqi:82,status:"Moderate",temp:"32.5°C",humidity:"42%",pressure:"1009 hPa",wind:"14.2 km/h NW",pm25:28.5,pm10:84,no2:19.8,o3:38,co:.4,so2:3.5,tvoc:75,inversionRisk:"Desert Mineral Dust Flux",commuteClean:"Dubai Metro Red Line Driverless",commuteDirty:"Sheikh Zayed Road E11 Highway",recreationSpot:"Al Barari Botanical Sanctuary",advisory:"Northwesterly Shamal winds transporting fine desert mineral particulates over coastal corridor."}]},{code:"AU",name:"Australia",flag:"🇦🇺",center:[-25.2744,133.7751],defaultZoom:4,cities:[{id:"au-sydney",name:"Sydney",state:"New South Wales",station:"Royal Botanic Garden • Station 01",coords:[-33.8688,151.2093],aqi:19,status:"Pristine",temp:"22.1°C",humidity:"56%",pressure:"1022 hPa",wind:"15.4 km/h ENE",pm25:4.2,pm10:9.8,no2:11,o3:28.2,co:.1,so2:.6,tvoc:26,inversionRisk:"Pristine Maritime Jet",commuteClean:"Sydney Metro Northwest / City Line",commuteDirty:"M4 Western Motorway",recreationSpot:"Centennial Parklands Sanctuary",advisory:"Clean Tasman Sea maritime easterly airflow sustaining pristine coastal atmospheric conditions."}]}],subscribers:[],init(){const t=localStorage.getItem("airaware_location");if(t)try{const a=JSON.parse(t),i=this.countries.find(o=>o.code===a.countryCode);if(i){const o=i.cities.find(l=>l.id===a.cityId)||i.cities[0];this.currentCountry=i,this.currentCity=o;return}}catch(a){console.error("Error loading location from localStorage",a)}let e="IN";const s=navigator.language||"";s.includes("en-GB")?e="GB":s.includes("en-US")?e="US":s.includes("ja")?e="JP":s.includes("de")?e="DE":s.includes("fr")&&(e="FR");const n=this.countries.find(a=>a.code===e)||this.countries[0];this.currentCountry=n,this.currentCity=n.cities[0],this.save()},getCurrentLocation(){return(!this.currentCountry||!this.currentCity)&&this.init(),{country:this.currentCountry,city:this.currentCity,isSimulated:!0,simulationLabel:"DeepOrbital Array Verified Simulation (Calibrated to EPA & WHO Standards)"}},setCountry(t){const e=this.countries.find(s=>s.code===t);if(e)return this.currentCountry=e,this.currentCity=e.cities[0],this.save(),this.notify(),this.getCurrentLocation()},setCity(t){this.currentCountry||this.init();const e=this.currentCountry.cities.find(s=>s.id===t);if(!e){for(const s of this.countries){const n=s.cities.find(a=>a.id===t);if(n)return this.currentCountry=s,this.currentCity=n,this.save(),this.notify(),this.getCurrentLocation()}return}return this.currentCity=e,this.save(),this.notify(),this.getCurrentLocation()},save(){localStorage.setItem("airaware_location",JSON.stringify({countryCode:this.currentCountry.code,cityId:this.currentCity.id}))},subscribe(t){return this.subscribers.push(t),()=>{this.subscribers=this.subscribers.filter(e=>e!==t)}},notify(){const t=this.getCurrentLocation();this.subscribers.forEach(e=>{try{e(t)}catch(s){console.error("Subscriber error on location change",s)}})}};d.init();const w={defaultAccounts:[{id:"usr_001",name:"Dr. Aris Vance",email:"aris.vance@deeporbital.org",password:"Password123",countryCode:"IN",cityId:"in-mumbai",createdAt:"2026-01-15"},{id:"usr_002",name:"Elena Vance",email:"elena.vance@airaware.ai",password:"Password123",countryCode:"GB",cityId:"gb-london",createdAt:"2026-02-10"}],getAccounts(){const t=localStorage.getItem("airaware_accounts");if(t)try{return JSON.parse(t)}catch(e){console.error("Error parsing accounts from localStorage",e)}return localStorage.setItem("airaware_accounts",JSON.stringify(this.defaultAccounts)),this.defaultAccounts},getCurrentUser(){const t=localStorage.getItem("airaware_session");if(!t)return null;try{return JSON.parse(t)}catch(e){return console.error("Error reading session",e),null}},isAuthenticated(){return this.getCurrentUser()!==null},async login({email:t,password:e,rememberMe:s=!0}){await new Promise(l=>setTimeout(l,450));const n=t.trim().toLowerCase(),i=this.getAccounts().find(l=>l.email.toLowerCase()===n);if(!i)return{success:!1,error:"No account registered with this email. Please check your credentials or click Sign Up to create an account."};if(i.password!==e)return{success:!1,error:"Incorrect password. (Demo password: Password123)"};const o={id:i.id,name:i.name,email:i.email,countryCode:i.countryCode,cityId:i.cityId,rememberMe:s};return localStorage.setItem("airaware_session",JSON.stringify(o)),localStorage.setItem("airaware_user",JSON.stringify({name:i.name,email:i.email})),i.countryCode&&d.setCountry(i.countryCode),i.cityId&&d.setCity(i.cityId),{success:!0,user:o}},async signUp({name:t,email:e,password:s,countryCode:n,cityId:a}){await new Promise(r=>setTimeout(r,550));const i=e.trim().toLowerCase(),o=this.getAccounts();if(o.some(r=>r.email.toLowerCase()===i))return{success:!1,error:"An account with this email address already exists. Please login instead."};const l={id:"usr_"+Date.now(),name:t.trim(),email:i,password:s,countryCode:n||"IN",cityId:a||"in-mumbai",createdAt:new Date().toISOString().split("T")[0]};o.push(l),localStorage.setItem("airaware_accounts",JSON.stringify(o));const u={id:l.id,name:l.name,email:l.email,countryCode:l.countryCode,cityId:l.cityId,rememberMe:!0};return localStorage.setItem("airaware_session",JSON.stringify(u)),localStorage.setItem("airaware_user",JSON.stringify({name:l.name,email:l.email})),d.setCountry(l.countryCode),d.setCity(l.cityId),{success:!0,user:u}},logout(){localStorage.removeItem("airaware_session")},async forgotPassword(t){await new Promise(a=>setTimeout(a,350));const e=t.trim().toLowerCase(),n=this.getAccounts().some(a=>a.email.toLowerCase()===e);return{success:!0,exists:n,message:n?`Demo simulation: In production, a secure password reset link would be dispatched to ${t}. For this demo, your password remains: Password123`:`No registered account found for ${t}. You can create a new account in seconds.`}}};function V(){const{country:t,city:e}=d.getCurrentLocation(),s=d.countries,n=w.getCurrentUser()||{name:"Dr. Aris Vance"},a=e.aqi<=50?"text-emerald-400":e.aqi<=100?"text-amber-400":"text-rose-400";return`
    <div class="flex items-center gap-2 md:gap-4">
      <!-- Mobile Menu Button -->
      <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors">
        <span class="material-symbols-outlined text-2xl">menu</span>
      </button>

      <!-- Global Country & City Switcher Dropdown -->
      <div class="relative">
        <button id="district-picker-btn" class="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 md:py-2 rounded-xl border border-outline-variant/30 hover:border-primary/50 transition-colors text-left">
          <span class="text-xl md:text-2xl">${t.flag}</span>
          <div class="flex flex-col">
            <span class="font-label-sm text-[10px] text-outline leading-tight uppercase font-semibold flex items-center gap-1">
              <span>${t.name}</span>
              <span class="text-primary font-normal">• ${e.name}</span>
            </span>
            <span class="font-body-md text-xs md:text-sm font-semibold text-on-surface flex items-center gap-1">
              <span id="active-station-display" class="truncate max-w-[140px] md:max-w-[220px]">${e.station}</span>
              <span class="material-symbols-outlined text-sm text-outline">expand_more</span>
            </span>
          </div>
        </button>

        <!-- Global Location Quick Menu Dropdown -->
        <div id="district-dropdown" class="hidden absolute top-full left-0 mt-2 w-84 md:w-96 bg-surface-container border border-outline-variant/40 rounded-2xl shadow-2xl p-3 z-50 backdrop-blur-2xl">
          <div class="flex items-center justify-between pb-2 mb-2 border-b border-outline-variant/20">
            <span class="text-xs font-bold uppercase text-outline">Global Atmospheric Observatories</span>
            <a href="#settings" class="text-xs text-primary hover:underline flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">settings</span>
              <span>Manage Location</span>
            </a>
          </div>

          <!-- Country selector in dropdown -->
          <div class="mb-2">
            <label class="block text-[10px] text-outline uppercase font-semibold mb-1">Select Country</label>
            <div class="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
              ${s.map(i=>`
                <button data-country="${i.code}" class="country-switch-btn flex items-center gap-1.5 p-1.5 rounded-lg text-xs hover:bg-surface-container-high transition-colors text-left ${i.code===t.code?"bg-primary-container/30 border border-primary/40 text-white":"text-on-surface-variant"}">
                  <span class="text-base">${i.flag}</span>
                  <span class="truncate font-medium">${i.name}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <!-- City list for selected country -->
          <div>
            <label class="block text-[10px] text-outline uppercase font-semibold mb-1">Cities in ${t.name}</label>
            <div class="flex flex-col gap-1 max-h-40 overflow-y-auto pr-1">
              ${t.cities.map(i=>`
                <button data-city="${i.id}" class="city-switch-btn flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-high transition-colors text-left ${i.id===e.id?"bg-surface-container-highest border border-primary/50":""}">
                  <div>
                    <div class="text-xs font-semibold text-white">${i.name}</div>
                    <div class="text-[10px] text-outline">${i.station}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${i.aqi<=50?"bg-emerald-500/20 text-emerald-400":i.aqi<=100?"bg-amber-500/20 text-amber-400":"bg-rose-500/20 text-rose-400"}">
                    AQI ${i.aqi}
                  </span>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Real-Time Satellite Telemetry Status -->
      <div class="hidden xl:flex items-center gap-2.5 pl-3 border-l border-outline-variant/30">
        <div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
        <div class="flex flex-col">
          <span class="font-label-sm text-[11px] text-secondary font-medium uppercase">DeepOrbital Global Satellite Mesh</span>
          <span class="font-body-sm text-xs text-outline">Real-time telemetry stream active</span>
        </div>
      </div>
    </div>

    <!-- Right Header Tools -->
    <div class="flex items-center gap-2 md:gap-3">
      <!-- Clean Air Index Badge -->
      <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/80 border border-outline-variant/30">
        <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]"></span>
        <span class="font-label-md text-xs text-on-surface font-semibold">Clean Air Index: <span id="header-aqi-display" class="${a} font-bold">${e.status} (AQI ${e.aqi})</span></span>
      </div>

      <!-- Theme Toggle -->
      <button id="theme-toggle-btn" class="p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Toggle Theme">
        <span class="material-symbols-outlined text-xl">dark_mode</span>
      </button>

      <!-- Notifications Bell -->
      <div class="relative">
        <button id="notifications-btn" class="relative p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Notifications">
          <span class="material-symbols-outlined text-2xl">notifications</span>
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_#8B7CF6]"></span>
        </button>

        <div id="notifications-drawer" class="hidden absolute right-0 top-full mt-2 w-80 bg-surface-container border border-outline-variant/40 rounded-xl shadow-2xl p-3 z-50 backdrop-blur-xl">
          <div class="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <span class="text-xs font-bold uppercase text-white">${e.name} Atmospheric Alerts</span>
            <span class="text-[10px] text-primary cursor-pointer hover:underline" id="clear-notifications-btn">Mark All Read</span>
          </div>
          <div class="flex flex-col gap-2 mt-2">
            <div class="p-2.5 rounded-lg bg-surface-container-low border border-primary/20 text-xs">
              <div class="flex items-center gap-1.5 font-semibold text-primary">
                <span class="material-symbols-outlined text-sm">air</span> Optimal Air Window: 16:30
              </div>
              <div class="text-[11px] text-on-surface-variant mt-1">Recommended window for household ventilation in ${e.name}.</div>
            </div>
            <div class="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/20 text-xs">
              <div class="flex items-center gap-1.5 font-semibold text-amber-400">
                <span class="material-symbols-outlined text-sm">warning</span> Microclimate Advisory
              </div>
              <div class="text-[11px] text-on-surface-variant mt-1">${e.advisory}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- User Profile & Logout Dropdown -->
      <div class="relative flex items-center gap-2 pl-2 border-l border-outline-variant/30">
        <div class="flex items-center gap-2 cursor-pointer" id="header-user-profile" title="View Profile">
          <div class="relative">
            <img alt="Profile" class="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover ring-2 ring-primary/40" src="/assets/avatar.png" onerror="this.src='/assets/avatar.png'">
            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-surface"></span>
          </div>
          <div class="hidden lg:flex flex-col text-left">
            <span class="font-body-md text-xs font-semibold text-on-surface leading-tight">${n.name}</span>
            <span class="font-label-sm text-[10px] text-outline leading-tight">${e.name} Node</span>
          </div>
        </div>

        <!-- Logout Button in Header -->
        <button id="header-logout-btn" class="p-1.5 rounded-lg text-outline hover:text-rose-400 hover:bg-rose-500/10 transition-colors ml-1" title="Sign Out">
          <span class="material-symbols-outlined text-lg">logout</span>
        </button>
      </div>
    </div>
  `}function m(t,e="info",s=3500){let n=document.getElementById("toast-container");n||(n=document.createElement("div"),n.id="toast-container",document.body.appendChild(n));const a={info:"info",success:"check_circle",warning:"warning",error:"error",alert:"notifications_active"},i={info:"text-primary",success:"text-emerald-400",warning:"text-amber-400",error:"text-rose-400",alert:"text-secondary"},o=document.createElement("div");o.className="toast",o.innerHTML=`
    <span class="material-symbols-outlined ${i[e]||"text-primary"}">${a[e]||"info"}</span>
    <span class="text-sm font-medium text-white">${t}</span>
  `,n.appendChild(o),requestAnimationFrame(()=>{o.classList.add("show")}),setTimeout(()=>{o.classList.remove("show"),setTimeout(()=>o.remove(),300)},s)}function S({title:t,content:e,confirmText:s="Confirm",cancelText:n="Cancel",onConfirm:a=null}){let i=document.getElementById("modal-container");i||(i=document.createElement("div"),i.id="modal-container",document.body.appendChild(i)),i.innerHTML=`
    <div class="modal-box p-6 flex flex-col gap-4">
      <div class="flex items-center justify-between pb-3 border-b border-outline-variant/30">
        <h3 class="font-headline-sm text-lg font-bold text-on-surface flex items-center gap-2">
          <span class="material-symbols-outlined text-primary">satellite_alt</span>
          ${t}
        </h3>
        <button id="modal-close-btn" class="p-1.5 rounded-lg text-outline hover:text-white hover:bg-surface-container-high transition-colors">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div class="modal-body text-sm text-on-surface-variant leading-relaxed">
        ${e}
      </div>
      <div class="flex items-center justify-end gap-3 pt-3 border-t border-outline-variant/30">
        <button id="modal-cancel-btn" class="px-4 py-2 rounded-xl text-sm font-medium text-outline hover:text-white hover:bg-surface-container-high transition-colors">
          ${n}
        </button>
        <button id="modal-confirm-btn" class="px-5 py-2 rounded-xl text-sm font-semibold bg-primary-container text-white hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all">
          ${s}
        </button>
      </div>
    </div>
  `,i.classList.add("active");const o=()=>{i.classList.remove("active")};i.querySelector("#modal-close-btn").onclick=o,i.querySelector("#modal-cancel-btn").onclick=o,i.querySelector("#modal-confirm-btn").onclick=()=>{a&&a(),o()},i.onclick=l=>{l.target===i&&o()}}function te(){const{country:t,city:e}=d.getCurrentLocation();return`
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/60 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden">
      
      <!-- Subtle atmospheric particle ambient glow -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Theme toggle button top right -->
      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" class="p-2.5 rounded-xl bg-surface-container/70 border border-outline-variant/30 text-on-surface-variant hover:text-white transition-colors" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">dark_mode</span>
        </button>
      </div>

      <!-- Main Login Card -->
      <div class="relative w-full max-w-md bg-surface-container/80 backdrop-blur-2xl border border-outline-variant/30 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 animate-fade-in">
        
        <!-- Logo Branding -->
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.png" alt="AirAware AI" class="h-9 w-auto object-contain" onerror="this.src='/assets/logo.svg'" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-white">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-white mt-1">Welcome Back</h1>
          <p class="text-xs text-outline mt-1 max-w-xs">Sign in to access your Atmospheric Intelligence Observatory</p>
        </div>

        <!-- Inline Error Message Display -->
        <div id="login-error-alert" class="hidden mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="login-error-text"></span>
        </div>

        <!-- Login Form -->
        <form id="login-form" class="space-y-4">
          
          <!-- Email Input -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="login-email" required
                value="aris.vance@deeporbital.org"
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="name@organization.org" />
            </div>
          </div>

          <!-- Password Input with Show/Hide Toggle -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider">Password</label>
              <button type="button" id="forgot-password-link" class="text-xs text-primary hover:underline font-medium">Forgot password?</button>
            </div>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-3 text-sm text-outline pointer-events-none">lock</span>
              <input type="password" id="login-password" required
                value="Password123"
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Enter password" />
              <button type="button" id="toggle-password-visibility" class="absolute right-3 top-2.5 p-1 text-outline hover:text-white transition-colors" title="Show / Hide Password">
                <span class="material-symbols-outlined text-base" id="pwd-icon">visibility</span>
              </button>
            </div>
          </div>

          <!-- Remember Me Checkbox -->
          <div class="flex items-center justify-between text-xs pt-1">
            <label class="flex items-center gap-2 text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="login-remember" checked class="accent-primary w-4 h-4 rounded cursor-pointer" />
              <span>Remember me</span>
            </label>
            
            <!-- Quick Demo Auto-fill Helper -->
            <button type="button" id="demo-fill-btn" class="text-[11px] text-secondary hover:text-primary transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">key</span>
              <span>Demo Account</span>
            </button>
          </div>

          <!-- Submit Button -->
          <button type="submit" id="login-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-2">
            <span id="btn-text">Sign In</span>
            <span id="btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative flex items-center my-6">
          <div class="flex-grow border-t border-outline-variant/20"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">New to AirAware?</span>
          <div class="flex-grow border-t border-outline-variant/20"></div>
        </div>

        <!-- Navigation Link to Sign Up -->
        <div class="text-center">
          <a href="#signup" id="go-to-signup" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Create a new account with your country</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <!-- Bottom Observatory Badge -->
        <div class="mt-6 pt-4 border-t border-outline-variant/20 flex items-center justify-center gap-2 text-[11px] text-outline">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Observatory Base: <strong>${t.flag} ${e.name}, ${t.name}</strong></span>
        </div>
      </div>
    </div>
  `}function se(){const t=document.getElementById("login-form"),e=document.getElementById("login-email"),s=document.getElementById("login-password"),n=document.getElementById("login-remember"),a=document.getElementById("login-submit-btn"),i=document.getElementById("btn-text"),o=document.getElementById("btn-spinner"),l=document.getElementById("login-error-alert"),u=document.getElementById("login-error-text"),r=document.getElementById("toggle-password-visibility"),c=document.getElementById("pwd-icon");r&&s&&(r.onclick=()=>{const b=s.type==="password";s.type=b?"text":"password",c.innerText=b?"visibility_off":"visibility"});const p=document.getElementById("demo-fill-btn");p&&(p.onclick=()=>{e.value="aris.vance@deeporbital.org",s.value="Password123",m("Demo credentials auto-filled!","info")});const x=document.getElementById("forgot-password-link");x&&(x.onclick=async()=>{const b=e.value.trim();if(!b){m("Please enter your email address first.","warning"),e.focus();return}const k=await w.forgotPassword(b);S({title:"Password Recovery (Demo Mode)",content:`
          <div class="flex flex-col gap-3">
            <div class="p-3.5 rounded-xl bg-surface-container-low border border-primary/20 text-xs text-on-surface-variant leading-relaxed">
              ${k.message}
            </div>
            <p class="text-[11px] text-outline leading-relaxed">
              Note: Since this is a frontend demonstration, actual SMTP email delivery is simulated. Your demo password is: <strong class="text-white">Password123</strong>.
            </p>
          </div>
        `,confirmText:"Got It",onConfirm:()=>{}})});const v=document.getElementById("auth-theme-toggle");v&&(v.onclick=()=>{document.documentElement.classList.contains("dark")?(document.documentElement.classList.remove("dark"),document.documentElement.classList.add("light"),v.querySelector(".material-symbols-outlined").innerText="light_mode",localStorage.setItem("airaware_theme","light")):(document.documentElement.classList.remove("light"),document.documentElement.classList.add("dark"),v.querySelector(".material-symbols-outlined").innerText="dark_mode",localStorage.setItem("airaware_theme","dark"))}),t&&(t.onsubmit=async b=>{b.preventDefault(),l.classList.add("hidden");const k=e.value.trim(),M=s.value,E=n.checked;if(!k||!k.includes("@")){u.innerText="Please provide a valid email address.",l.classList.remove("hidden"),e.focus();return}if(!M){u.innerText="Please enter your password.",l.classList.remove("hidden"),s.focus();return}a.disabled=!0,i.innerText="Verifying...",o.classList.remove("hidden");try{const A=await w.login({email:k,password:M,rememberMe:E});if(!A.success){u.innerText=A.error,l.classList.remove("hidden"),a.disabled=!1,i.innerText="Sign In",o.classList.add("hidden");return}m(`Welcome back, ${A.user.name}!`,"success"),setTimeout(()=>{window.location.hash="#overview"},300)}catch{u.innerText="An unexpected error occurred during sign in.",l.classList.remove("hidden"),a.disabled=!1,i.innerText="Sign In",o.classList.add("hidden")}})}function ae(){const t=d.countries,{country:e,city:s}=d.getCurrentLocation();return`
    <div class="min-h-screen w-full flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/60 via-surface-container-lowest to-surface-container-lowest relative overflow-hidden py-8">
      
      <!-- Subtle atmospheric particle ambient glow -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Theme toggle button top right -->
      <div class="absolute top-6 right-6 z-20">
        <button id="auth-theme-toggle" class="p-2.5 rounded-xl bg-surface-container/70 border border-outline-variant/30 text-on-surface-variant hover:text-white transition-colors" title="Toggle Theme">
          <span class="material-symbols-outlined text-lg">dark_mode</span>
        </button>
      </div>

      <!-- Main Sign Up Card -->
      <div class="relative w-full max-w-lg bg-surface-container/80 backdrop-blur-2xl border border-outline-variant/30 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 animate-fade-in">
        
        <!-- Logo Branding -->
        <div class="flex flex-col items-center text-center mb-6">
          <div class="flex items-center gap-2.5 mb-2">
            <img src="/assets/logo.png" alt="AirAware AI" class="h-9 w-auto object-contain" onerror="this.src='/assets/logo.svg'" />
            <span class="font-headline-sm text-xl font-bold tracking-tight text-white">AirAware <span class="text-primary">AI</span></span>
          </div>
          <h1 class="font-headline-sm text-lg sm:text-xl font-bold text-white mt-1">Create Account</h1>
          <p class="text-xs text-outline mt-1 max-w-sm">Join the global network of atmospheric intelligence researchers</p>
        </div>

        <!-- Inline Error Message Display -->
        <div id="signup-error-alert" class="hidden mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span class="material-symbols-outlined text-base shrink-0">error</span>
          <span id="signup-error-text"></span>
        </div>

        <!-- Sign Up Form -->
        <form id="signup-form" class="space-y-3.5">
          
          <!-- Full Name -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Full Name</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">person</span>
              <input type="text" id="signup-name" required
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="Dr. Jane Doe" />
            </div>
          </div>

          <!-- Email Address -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Email Address</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3.5 top-2.5 text-sm text-outline pointer-events-none">mail</span>
              <input type="email" id="signup-email" required
                class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-10 pr-3.5 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                placeholder="jane.doe@research.org" />
            </div>
          </div>

          <!-- Password & Confirm Password Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Password</label>
              <div class="relative">
                <input type="password" id="signup-password" required minlength="6"
                  class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-3.5 pr-9 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Min 6 characters" />
                <button type="button" id="toggle-signup-pwd" class="absolute right-2.5 top-2 p-1 text-outline hover:text-white transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-pwd-icon">visibility</span>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Confirm Password</label>
              <div class="relative">
                <input type="password" id="signup-confirm-password" required minlength="6"
                  class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-3.5 pr-9 py-2 text-sm text-white placeholder-outline focus:outline-none focus:border-primary transition-colors"
                  placeholder="Re-enter password" />
                <button type="button" id="toggle-signup-confirm-pwd" class="absolute right-2.5 top-2 p-1 text-outline hover:text-white transition-colors">
                  <span class="material-symbols-outlined text-sm" id="signup-confirm-pwd-icon">visibility</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Country & City Selection (Requirement 3) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <!-- Country Dropdown -->
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Country</label>
              <div class="relative">
                <select id="signup-country" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                  ${t.map(n=>`
                    <option value="${n.code}" ${n.code===e.code?"selected":""}>
                      ${n.flag} ${n.name}
                    </option>
                  `).join("")}
                </select>
                <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
              </div>
            </div>

            <!-- City Dropdown -->
            <div>
              <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1">Observatory City</label>
              <div class="relative">
                <select id="signup-city" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                  <!-- Populated dynamically -->
                </select>
                <span class="material-symbols-outlined absolute right-2.5 top-2.5 text-sm text-outline pointer-events-none">expand_more</span>
              </div>
            </div>
          </div>

          <!-- Terms & Privacy Acknowledgement -->
          <div class="pt-2">
            <label class="flex items-start gap-2 text-xs text-on-surface-variant cursor-pointer select-none">
              <input type="checkbox" id="signup-terms" required checked class="accent-primary w-4 h-4 rounded cursor-pointer mt-0.5" />
              <span>I agree to the <span class="text-primary hover:underline">Atmospheric Data Terms</span> and acknowledge simulated environmental telemetry for demonstration.</span>
            </label>
          </div>

          <!-- Submit Button -->
          <button type="submit" id="signup-submit-btn"
            class="w-full py-3 px-4 rounded-xl bg-primary-container text-white font-semibold text-sm hover:brightness-110 shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 mt-4">
            <span id="signup-btn-text">Create Account</span>
            <span id="signup-btn-spinner" class="hidden material-symbols-outlined text-base animate-spin">cyclone</span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative flex items-center my-5">
          <div class="flex-grow border-t border-outline-variant/20"></div>
          <span class="flex-shrink mx-3 text-[10px] text-outline uppercase tracking-wider font-semibold">Already have an account?</span>
          <div class="flex-grow border-t border-outline-variant/20"></div>
        </div>

        <!-- Navigation Link to Login -->
        <div class="text-center">
          <a href="#login" id="go-to-login" class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline">
            <span>Sign In to existing observatory</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>
  `}function ne(){const t=document.getElementById("signup-form"),e=document.getElementById("signup-name"),s=document.getElementById("signup-email"),n=document.getElementById("signup-password"),a=document.getElementById("signup-confirm-password"),i=document.getElementById("signup-country"),o=document.getElementById("signup-city"),l=document.getElementById("signup-terms"),u=document.getElementById("signup-submit-btn"),r=document.getElementById("signup-btn-text"),c=document.getElementById("signup-btn-spinner"),p=document.getElementById("signup-error-alert"),x=document.getElementById("signup-error-text"),v=d.countries,b=y=>{const T=v.find(h=>h.code===y)||v[0];o&&(o.innerHTML=T.cities.map(h=>`
        <option value="${h.id}">
          ${h.name} (AQI ${h.aqi})
        </option>
      `).join(""))};i&&(b(i.value),i.onchange=()=>{b(i.value)});const k=document.getElementById("toggle-signup-pwd"),M=document.getElementById("signup-pwd-icon");k&&n&&(k.onclick=()=>{const y=n.type==="password";n.type=y?"text":"password",M.innerText=y?"visibility_off":"visibility"});const E=document.getElementById("toggle-signup-confirm-pwd"),A=document.getElementById("signup-confirm-pwd-icon");E&&a&&(E.onclick=()=>{const y=a.type==="password";a.type=y?"text":"password",A.innerText=y?"visibility_off":"visibility"});const P=document.getElementById("auth-theme-toggle");P&&(P.onclick=()=>{document.documentElement.classList.contains("dark")?(document.documentElement.classList.remove("dark"),document.documentElement.classList.add("light"),P.querySelector(".material-symbols-outlined").innerText="light_mode",localStorage.setItem("airaware_theme","light")):(document.documentElement.classList.remove("light"),document.documentElement.classList.add("dark"),P.querySelector(".material-symbols-outlined").innerText="dark_mode",localStorage.setItem("airaware_theme","dark"))}),t&&(t.onsubmit=async y=>{y.preventDefault(),p.classList.add("hidden");const T=e.value.trim(),h=s.value.trim(),D=n.value,Z=a.value,J=i.value,K=o.value;if(!T){x.innerText="Please enter your full name.",p.classList.remove("hidden"),e.focus();return}if(!h||!h.includes("@")){x.innerText="Please provide a valid email address.",p.classList.remove("hidden"),s.focus();return}if(D.length<6){x.innerText="Password must be at least 6 characters in length.",p.classList.remove("hidden"),n.focus();return}if(D!==Z){x.innerText="Passwords do not match. Please re-check.",p.classList.remove("hidden"),a.focus();return}if(!l.checked){x.innerText="You must acknowledge the terms to create an account.",p.classList.remove("hidden");return}u.disabled=!0,r.innerText="Setting up Observatory...",c.classList.remove("hidden");try{const B=await w.signUp({name:T,email:h,password:D,countryCode:J,cityId:K});if(!B.success){x.innerText=B.error,p.classList.remove("hidden"),u.disabled=!1,r.innerText="Create Account",c.classList.add("hidden");return}const F=d.getCurrentLocation();m(`Account created for ${B.user.name}! Default observatory set to ${F.country.flag} ${F.city.name}.`,"success"),setTimeout(()=>{window.location.hash="#overview"},300)}catch{x.innerText="An error occurred during account creation.",p.classList.remove("hidden"),u.disabled=!1,r.innerText="Create Account",c.classList.add("hidden")}})}const z={get activeStation(){const t=d.getCurrentLocation(),e=t.city,s=t.country;return{id:e.id,name:`${s.flag} ${e.name} • ${e.station}`,district:`${e.name}, ${e.state||s.name}`,country:s.name,countryCode:s.code,countryFlag:s.flag,aqi:e.aqi,status:e.status,syncedAt:"2m ago via DeepOrbital Array",metrics:{pm25:e.pm25,pm10:e.pm10,o3:e.o3,no2:e.no2,co:e.co,so2:e.so2,tvoc:e.tvoc},microclimate:{temp:e.temp,humidity:e.humidity,pressure:e.pressure,windSpeed:e.wind,windDir:e.wind,inversionRisk:e.inversionRisk},advisory:e.advisory,commuteClean:e.commuteClean,commuteDirty:e.commuteDirty,recreationSpot:e.recreationSpot}},get24HourForecast(){const t=d.getCurrentLocation(),e=t.city.aqi,s=t.city.pm25;return[{time:"00:00",aqi:Math.max(10,Math.round(e*.7)),pm25:+(s*.7).toFixed(1),label:"Night Settling"},{time:"02:00",aqi:Math.max(10,Math.round(e*.75)),pm25:+(s*.75).toFixed(1),label:"Night Settling"},{time:"04:00",aqi:Math.max(10,Math.round(e*.8)),pm25:+(s*.8).toFixed(1),label:"Pre-Dawn Inversion"},{time:"06:00",aqi:Math.round(e*1.25),pm25:+(s*1.3).toFixed(1),label:"Morning Peak"},{time:"08:00",aqi:Math.round(e*1.45),pm25:+(s*1.5).toFixed(1),label:"Commute Rush"},{time:"10:00",aqi:Math.round(e*1.2),pm25:+(s*1.2).toFixed(1),label:"Mid-Morning"},{time:"12:00",aqi:Math.round(e*.95),pm25:+(s*.95).toFixed(1),label:"Solar Dispersion"},{time:"14:00",aqi:Math.round(e*.85),pm25:+(s*.85).toFixed(1),label:"Atmospheric Clearing"},{time:"16:00",aqi:Math.round(e*.75),pm25:+(s*.75).toFixed(1),label:"Ventilation Window"},{time:"16:30",aqi:Math.round(e*.7),pm25:+(s*.7).toFixed(1),label:"Optimal Window"},{time:"18:00",aqi:Math.round(e*1.15),pm25:+(s*1.15).toFixed(1),label:"Evening Peak"},{time:"20:00",aqi:Math.round(e*1.3),pm25:+(s*1.3).toFixed(1),label:"Thermal Trapping"},{time:"22:00",aqi:Math.round(e*.95),pm25:+(s*.95).toFixed(1),label:"Night Flow"}]}};j.register(...W);let R=null;function ie(){z.activeStation;const{country:t,city:e}=d.getCurrentLocation(),s=e.aqi<=50?"text-emerald-400":e.aqi<=100?"text-amber-400":"text-rose-400",n=e.aqi<=50?"bg-emerald-500/20 text-emerald-400 border-emerald-500/30":e.aqi<=100?"bg-amber-500/20 text-amber-400 border-amber-500/30":"bg-rose-500/20 text-rose-400 border-rose-500/30";return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Alert Hero Banner adapted to City -->
      <div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low border border-primary/20 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="flex items-start gap-3.5">
          <div class="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
            <span class="material-symbols-outlined text-2xl">satellite_alt</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-lg">${t.flag}</span>
              <span class="text-xs uppercase font-bold tracking-wider text-secondary">${t.name} • ${e.name} Atmospheric Vector</span>
            </div>
            <h2 class="font-headline-sm text-base md:text-lg font-bold text-white mt-0.5">
              ${e.inversionRisk} detected across ${e.name}.
            </h2>
            <p class="text-xs md:text-sm text-on-surface-variant mt-1 max-w-3xl leading-relaxed">
              ${e.advisory} Recommended shift: Delay outdoor aerobic exposure or utilize filtered indoor sanctuary until 16:30.
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2 self-end md:self-auto shrink-0">
          <button id="view-plan-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">calendar_month</span>
            <span>View Today's Plan</span>
          </button>
        </div>
      </div>

      <!-- Core Telemetry Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        <!-- Live AQI Dial Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Real-Time AQI Index</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${n}">${e.status}</span>
          </div>
          <div class="flex items-baseline gap-3 my-4">
            <span class="font-display-lg text-5xl font-extrabold ${s}">${e.aqi}</span>
            <span class="text-xs text-outline">US-EPA Scale</span>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/20">
            <span>WHO 24h Baseline: 15 µg</span>
            <span class="text-primary font-medium">Optimal Window at 16:30</span>
          </div>
        </div>

        <!-- PM2.5 & PM10 Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Particulate Density</span>
            <span class="material-symbols-outlined text-primary text-lg">grain</span>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM2.5 Fine</span>
              <div class="text-2xl font-bold text-white mt-0.5">${e.pm25} <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">PM10 Coarse</span>
              <div class="text-2xl font-bold text-white mt-0.5">${e.pm10} <span class="text-xs font-normal text-outline">µg/m³</span></div>
            </div>
          </div>
          <div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
            <div class="bg-primary-container h-1.5 rounded-full" style="width: ${Math.min(100,e.pm25/100*100)}%"></div>
          </div>
        </div>

        <!-- Microclimate Weather & Wind Vectors -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Boundary Microclimate</span>
            <span class="material-symbols-outlined text-secondary text-lg">air</span>
          </div>
          <div class="grid grid-cols-2 gap-3 my-3">
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Temperature</span>
              <div class="text-2xl font-bold text-white mt-0.5">${e.temp}</div>
            </div>
            <div>
              <span class="text-[10px] text-outline uppercase font-semibold">Wind Speed</span>
              <div class="text-2xl font-bold text-white mt-0.5">${e.wind}</div>
            </div>
          </div>
          <div class="flex items-center justify-between text-xs text-outline pt-2 border-t border-outline-variant/20">
            <span>Humidity: ${e.humidity}</span>
            <span>Pressure: ${e.pressure}</span>
          </div>
        </div>

        <!-- Quick Atmospheric Protection Card -->
        <div class="p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-outline uppercase tracking-wider">Sanctuary Shield</span>
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div class="my-2">
            <div class="text-sm font-bold text-white flex items-center gap-1.5">
              <span class="material-symbols-outlined text-primary text-base">shield</span>
              <span>Indoor HEPA Active</span>
            </div>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
              Living Room & Bedroom scrubbers cycling at 4.2 ACH.
            </p>
          </div>
          <button id="set-window-alert-btn" class="w-full py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-xs font-semibold text-primary border border-primary/20 transition-all flex items-center justify-center gap-1">
            <span class="material-symbols-outlined text-sm">notification_add</span>
            <span>Set 16:30 Clean Window Alert</span>
          </button>
        </div>
      </div>

      <!-- 24-Hour Atmospheric Trajectory Chart Section -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 shadow-xl">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 class="font-headline-sm text-base md:text-lg font-bold text-white flex items-center gap-2">
              <span class="material-symbols-outlined text-primary">timeline</span>
              <span>24-Hour Atmospheric Trajectory & Inversion Cycle — ${e.name}</span>
            </h3>
            <p class="text-xs text-outline mt-0.5">Satellite predictive trajectory calibrated via DeepOrbital Array</p>
          </div>
          <div class="flex items-center gap-2">
            <button class="px-3 py-1 rounded-lg bg-primary-container text-white text-xs font-semibold">24H Curve</button>
            <button id="log-mitigation-action-btn" class="px-3 py-1 rounded-lg bg-surface-container-high text-xs text-outline hover:text-white transition-colors flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">check_circle</span>
              <span>Log Action</span>
            </button>
          </div>
        </div>

        <div class="relative w-full h-64">
          <canvas id="trajectory-chart-canvas"></canvas>
        </div>
      </div>

      <!-- Atmospheric Action Vectors Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-primary text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">directions_subway</span>
            <span>Recommended Commute Corridor</span>
          </div>
          <h4 class="text-sm font-bold text-white">${e.commuteClean}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Avoids particulate exposure along ${e.commuteDirty} (saves ~72% PM2.5 inhalation).
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">park</span>
            <span>Outdoor Clean-Air Canopy</span>
          </div>
          <h4 class="text-sm font-bold text-white">${e.recreationSpot}</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Vegetative canopy air pocket exhibiting 40% lower fine particulate than street corridors.
          </p>
        </div>

        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg">
          <div class="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase mb-2">
            <span class="material-symbols-outlined text-sm">home_and_garden</span>
            <span>Building Envelope Status</span>
          </div>
          <h4 class="text-sm font-bold text-white">Pre-Ventilation Purge Ready</h4>
          <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
            Window latches sealed. Automated 15-minute flush scheduled for ${e.name} dispersion window.
          </p>
        </div>
      </div>
    </div>
  `}function oe(){le();const t=document.getElementById("view-plan-btn");t&&(t.onclick=()=>{window.location.hash="#daily-planner"});const e=document.getElementById("set-window-alert-btn");e&&(e.onclick=()=>{const{city:n}=d.getCurrentLocation();m(`Clean-Air Window Alert scheduled for 16:30 in ${n.name}.`,"success")});const s=document.getElementById("log-mitigation-action-btn");s&&(s.onclick=()=>{const{city:n}=d.getCurrentLocation();S({title:`Log Clean-Air Action in ${n.name}`,content:`
          <div class="flex flex-col gap-3">
            <p>Record a clean-air protective choice to verify in your Atmospheric Mitigation Ledger.</p>
            <label class="block text-xs font-semibold uppercase text-outline">Action Type</label>
            <select id="action-type-select" class="w-full bg-surface-container-high border border-outline-variant/40 rounded-lg p-2.5 text-sm text-white">
              <option value="commute">Shifted to ${n.commuteClean}</option>
              <option value="indoor">Indoor Aerobic Workout Shift</option>
              <option value="purge">Sanctuary Pre-Ventilation Purge</option>
            </select>
          </div>
        `,confirmText:"Verify & Log",onConfirm:()=>{m("Action verified via sensor mesh and added to your ledger! (+150 pts)","success")}})})}function le(){const t=document.getElementById("trajectory-chart-canvas");if(!t)return;const e=z.get24HourForecast(),s=t.getContext("2d");R&&R.destroy();const n=s.createLinearGradient(0,0,0,240);n.addColorStop(0,"rgba(80, 70, 229, 0.45)"),n.addColorStop(.6,"rgba(80, 70, 229, 0.1)"),n.addColorStop(1,"rgba(15, 19, 30, 0)"),R=new j(s,{type:"line",data:{labels:e.map(a=>a.time),datasets:[{label:"Atmospheric AQI",data:e.map(a=>a.aqi),borderColor:"#8B7CF6",backgroundColor:n,borderWidth:2.5,tension:.4,fill:!0,pointBackgroundColor:e.map(a=>a.aqi<=50?"#4ade80":a.aqi>100?"#fb7185":"#fbbf24"),pointRadius:4,pointHoverRadius:6},{label:"PM2.5 (µg/m³)",data:e.map(a=>a.pm25),borderColor:"#7bd4dd",borderWidth:1.5,borderDash:[4,4],tension:.4,fill:!1,pointRadius:0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{labels:{color:"#918fa1",font:{family:"Inter",size:11}}},tooltip:{backgroundColor:"rgba(27, 31, 43, 0.95)",titleColor:"#ffffff",bodyColor:"#dfe2f2",borderColor:"rgba(80, 70, 229, 0.4)",borderWidth:1,padding:10}},scales:{x:{grid:{color:"rgba(145, 143, 161, 0.1)"},ticks:{color:"#918fa1",font:{size:10}}},y:{grid:{color:"rgba(145, 143, 161, 0.1)"},ticks:{color:"#918fa1",font:{size:10}}}}}})}var re=Y();const I=X(re);let g=null,$=null;function ce(){const{country:t,city:e,isSimulated:s}=d.getCurrentLocation(),n=d.countries;return`
    <div class="relative w-full flex-1 flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-hidden">
      
      <!-- Top Map Control Toolbar -->
      <div class="px-4 md:px-8 py-3 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 z-20">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-xs text-white">
            <span class="text-base">${t.flag}</span>
            <select id="map-country-selector" class="bg-transparent text-white font-semibold cursor-pointer focus:outline-none">
              ${n.map(a=>`
                <option value="${a.code}" class="bg-[#1b1f2b] text-white" ${a.code===t.code?"selected":""}>
                  ${a.flag} ${a.name}
                </option>
              `).join("")}
            </select>
          </div>

          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-xs text-white">
            <span class="material-symbols-outlined text-primary text-sm">location_city</span>
            <select id="map-city-selector" class="bg-transparent text-white font-semibold cursor-pointer focus:outline-none">
              ${t.cities.map(a=>`
                <option value="${a.id}" class="bg-[#1b1f2b] text-white" ${a.id===e.id?"selected":""}>
                  ${a.name} (AQI ${a.aqi})
                </option>
              `).join("")}
            </select>
          </div>

          <!-- Altitude Layer Switcher -->
          <div class="hidden md:flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs">
            <button class="altitude-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium" data-alt="0">Surface (0m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg text-outline hover:text-white" data-alt="500">Mid-Tropo (500m)</button>
            <button class="altitude-btn px-2.5 py-1 rounded-lg text-outline hover:text-white" data-alt="1200">Boundary (1200m)</button>
          </div>
        </div>

        <!-- Filter Layers & Demo Indicator -->
        <div class="flex items-center gap-2">
          <div class="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high/60 text-[11px] text-outline border border-outline-variant/20">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Simulated Sensor & Satellite Mesh</span>
          </div>

          <button id="toggle-heatmap-btn" class="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-surface-container border border-primary/30 text-primary text-xs hover:bg-primary-container hover:text-white transition-all">
            <span class="material-symbols-outlined text-sm">layers</span>
            <span>PM2.5 Heatmap</span>
          </button>

          <button id="recenter-map-btn" class="p-1.5 rounded-xl bg-surface-container border border-outline-variant/30 text-outline hover:text-white transition-all" title="Recenter on Country">
            <span class="material-symbols-outlined text-base">my_location</span>
          </button>
        </div>
      </div>

      <!-- Main Leaflet Map Viewport Container -->
      <div class="relative flex-1 w-full min-h-[500px]" style="height: calc(100vh - 12rem);">
        <div id="leaflet-airmap" class="w-full h-full z-10" style="background: #0B0F1A;"></div>

        <!-- Floating City Telemetry Overlay Drawer on Map -->
        <div id="floating-station-card" class="absolute bottom-5 left-5 z-20 max-w-sm w-full bg-surface-container/90 backdrop-blur-2xl border border-outline-variant/40 rounded-2xl p-4 shadow-2xl transition-all">
          <div class="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <div>
              <span class="text-[10px] uppercase font-bold text-outline">Selected Atmospheric Node</span>
              <h3 id="overlay-city-name" class="text-sm font-bold text-white flex items-center gap-1.5">
                <span>${t.flag}</span>
                <span>${e.name}, ${e.state||t.name}</span>
              </h3>
            </div>
            <span id="overlay-aqi-badge" class="px-2.5 py-1 rounded-full text-xs font-bold ${e.aqi<=50?"bg-emerald-500/20 text-emerald-400":e.aqi>100?"bg-rose-500/20 text-rose-400":"bg-amber-500/20 text-amber-400"}">
              AQI ${e.aqi} • ${e.status}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center text-xs my-3">
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">PM2.5</span>
              <div id="overlay-pm25" class="font-bold text-white mt-0.5">${e.pm25} µg/m³</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">Temp</span>
              <div id="overlay-temp" class="font-bold text-white mt-0.5">${e.temp}</div>
            </div>
            <div class="p-2 rounded-lg bg-surface-container-high/60">
              <span class="text-[10px] text-outline uppercase">Wind</span>
              <div id="overlay-wind" class="font-bold text-white mt-0.5">${e.wind}</div>
            </div>
          </div>

          <p id="overlay-advisory" class="text-[11px] text-on-surface-variant leading-relaxed line-clamp-2">
            ${e.advisory}
          </p>

          <div class="flex items-center gap-2 mt-3 pt-2 border-t border-outline-variant/20">
            <button id="view-deep-audit-btn" class="flex-1 py-1.5 rounded-lg bg-primary-container text-white text-xs font-semibold hover:brightness-110 transition-all">
              Inspect Telemetry Mesh
            </button>
            <button id="jump-dashboard-btn" class="py-1.5 px-3 rounded-lg bg-surface-container-high text-xs text-outline hover:text-white transition-all">
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function de(){if(!document.getElementById("leaflet-airmap"))return;const{country:e,city:s}=d.getCurrentLocation();g&&(g.remove(),g=null),g=I.map("leaflet-airmap",{zoomControl:!0,attributionControl:!1}).setView(e.center,e.defaultZoom),I.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{maxZoom:19,subdomains:"abcd"}).addTo(g),$=I.layerGroup().addTo(g),_(e,s);const n=document.getElementById("map-country-selector");n&&(n.onchange=()=>{const r=n.value,c=d.setCountry(r);m(`AirMap relocated to ${c.country.flag} ${c.country.name}`,"info"),g.flyTo(c.country.center,c.country.defaultZoom,{duration:1.5}),pe(c.country,c.city),_(c.country,c.city),q(c.country,c.city)});const a=document.getElementById("map-city-selector");a&&(a.onchange=()=>{const r=a.value,c=d.setCity(r);m(`Selected city: ${c.city.name} (AQI ${c.city.aqi})`,"info"),g.flyTo(c.city.coords,10,{duration:1.2}),_(c.country,c.city),q(c.country,c.city)});const i=document.getElementById("recenter-map-btn");i&&(i.onclick=()=>{const r=d.getCurrentLocation();g.flyTo(r.country.center,r.country.defaultZoom,{duration:1}),m(`Recentered on ${r.country.name}`,"info")});const o=document.getElementById("toggle-heatmap-btn");o&&(o.onclick=()=>{o.classList.toggle("bg-primary-container"),o.classList.toggle("text-white"),m("Atmospheric PM2.5 particle dispersion vector layer toggled.","info")}),document.querySelectorAll(".altitude-btn").forEach(r=>{r.onclick=()=>{document.querySelectorAll(".altitude-btn").forEach(c=>{c.classList.remove("bg-primary-container","text-white","font-medium"),c.classList.add("text-outline")}),r.classList.add("bg-primary-container","text-white","font-medium"),r.classList.remove("text-outline"),m(`Atmospheric layer shifted to ${r.innerText}`,"info")}});const l=document.getElementById("view-deep-audit-btn");l&&(l.onclick=()=>{const r=d.getCurrentLocation();S({title:`${r.city.name} Atmospheric Node Telemetry`,content:`
          <div class="flex flex-col gap-3">
            <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
              <div>
                <span class="text-xs text-outline uppercase font-semibold">Station Calibration</span>
                <div class="text-base font-bold text-white">${r.city.station}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-bold ${r.city.aqi<=50?"bg-emerald-500/20 text-emerald-400":"bg-amber-500/20 text-amber-400"}">
                AQI ${r.city.aqi} • ${r.city.status}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">PM10:</span> <strong class="text-white">${r.city.pm10} µg/m³</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">NO2:</span> <strong class="text-white">${r.city.no2} ppb</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">Ozone (O3):</span> <strong class="text-white">${r.city.o3} ppb</strong></div>
              <div class="p-2.5 rounded bg-surface-container"><span class="text-outline">TVOC:</span> <strong class="text-white">${r.city.tvoc} ppb</strong></div>
            </div>
            <div class="p-2.5 rounded bg-surface-container text-xs">
              <span class="text-outline block mb-1 font-semibold">Microclimate Dynamics:</span>
              <p class="text-on-surface-variant leading-relaxed">${r.city.inversionRisk} • Atmospheric pressure: ${r.city.pressure} • Humidity: ${r.city.humidity}</p>
            </div>
          </div>
        `,confirmText:"Done",onConfirm:()=>{}})});const u=document.getElementById("jump-dashboard-btn");u&&(u.onclick=()=>{window.location.hash="#overview"})}function _(t,e){!g||!$||($.clearLayers(),t.cities.forEach(s=>{s.id,e.id;const n=s.aqi<=50?"#4ade80":s.aqi<=100?"#fbbf24":s.aqi<=200?"#fb923c":"#f43f5e",a=`
      <div class="relative flex items-center justify-center cursor-pointer">
        <div class="absolute w-8 h-8 rounded-full animate-ping opacity-40" style="background-color: ${n}"></div>
        <div class="relative px-2 py-1 rounded-full text-xs font-bold text-white shadow-xl flex items-center gap-1 border border-white/20"
          style="background-color: #0f131e; border-color: ${n}; box-shadow: 0 0 16px ${n}60;">
          <span class="w-2 h-2 rounded-full" style="background-color: ${n}"></span>
          <span>${s.name}</span>
          <span class="text-[10px] opacity-80">${s.aqi}</span>
        </div>
      </div>
    `,i=I.divIcon({className:"custom-aqi-marker",html:a,iconSize:[80,30],iconAnchor:[40,15]});I.marker(s.coords,{icon:i}).addTo($).on("click",()=>{d.setCity(s.id),g.flyTo(s.coords,10,{duration:1}),_(t,s),q(t,s),m(`Selected ${s.name} (${t.name}) • AQI ${s.aqi}`,"info");const l=document.getElementById("map-city-selector");l&&(l.value=s.id)})}))}function pe(t,e){const s=document.getElementById("map-city-selector");s&&(s.innerHTML=t.cities.map(n=>`
    <option value="${n.id}" class="bg-[#1b1f2b] text-white" ${n.id===e.id?"selected":""}>
      ${n.name} (AQI ${n.aqi})
    </option>
  `).join(""))}function q(t,e){const s=document.getElementById("overlay-city-name");s&&(s.innerHTML=`<span>${t.flag}</span><span>${e.name}, ${e.state||t.name}</span>`);const n=document.getElementById("overlay-aqi-badge");n&&(n.innerText=`AQI ${e.aqi} • ${e.status}`,n.className=`px-2.5 py-1 rounded-full text-xs font-bold ${e.aqi<=50?"bg-emerald-500/20 text-emerald-400":e.aqi>100?"bg-rose-500/20 text-rose-400":"bg-amber-500/20 text-amber-400"}`);const a=document.getElementById("overlay-pm25");a&&(a.innerText=`${e.pm25} µg/m³`);const i=document.getElementById("overlay-temp");i&&(i.innerText=e.temp);const o=document.getElementById("overlay-wind");o&&(o.innerText=e.wind);const l=document.getElementById("overlay-advisory");l&&(l.innerText=e.advisory)}const U={getSuggestedPrompts(){const{city:t,country:e}=d.getCurrentLocation();return[`Can my child play outside in ${t.name} today?`,`When should I ventilate my home in ${t.name}?`,`Optimal low-emission commute route in ${t.name}?`,`How does ${t.name}'s microclimate affect asthma?`,`Is ${t.recreationSpot} safe for outdoor exercise?`]},async queryCopilot(t,e="Family Health Guard"){await new Promise(l=>setTimeout(l,600));const{city:s,country:n}=d.getCurrentLocation(),a=t.toLowerCase();let i="",o=[];return a.includes("child")||a.includes("outside")||a.includes("play")?(i=`**Pediatric Advisory for ${s.name}, ${n.name}:**

Current ambient AQI in ${s.name} is **${s.aqi} (${s.status})** with PM2.5 measured at **${s.pm25} µg/m³**.

• **Topography & Inversion:** ${s.inversionRisk}.
• **Safe Recreation Window:** 16:15 - 17:45 today, when solar thermal lift maximizes dispersion.
• **Safe Green Zone:** **${s.recreationSpot}** exhibits significantly lower particulate saturation than road corridors.`,o=[`Set play alert for ${s.name}`,"View Indoor Sanctuary Zones","Check pediatric asthma thresholds"]):a.includes("ventilate")||a.includes("window")||a.includes("fresh air")?(i=`**Building Envelope & Ventilation Intelligence (${s.name}):**

• **Current Microclimate:** Temperature ${s.temp}, Humidity ${s.humidity}, Wind ${s.wind}.
• **Advisory:** ${s.advisory}
• **Optimal Clean-Air Window:** Open windows between **16:30 - 17:15** when local AQI drops to ${Math.round(s.aqi*.7)}.
• Auto-Sanctuary will trigger a 15-minute Pre-Purge flush automatically at 16:15.`,o=["Arm Pre-Purge cycle",`AirMap ${s.name} heatmap`,"Adjust ventilation alert"]):a.includes("commute")||a.includes("route")||a.includes("metro")||a.includes("traffic")?(i=`**Commute Exposure Analysis for ${s.name}:**

• **Clean Recommendation:** **${s.commuteClean}** (Avg Exposure: AQI ${Math.round(s.aqi*.45)} | **-72% toxicity**).
• **High-Risk Corridor:** Avoid **${s.commuteDirty}** where diesel soot and stagnant exhaust concentrate.

Recommendation: Utilize subterranean / electric rapid transit during morning and evening rush hours.`,o=[`Open ${s.name} Commute Matrix`,"Log transit mitigation","Sync schedule departure"]):(i=`**Atmospheric Synthesis for ${s.name}, ${n.flag} ${n.name} [Mode: ${e}]:**

DeepOrbital Array telemetry shows current air quality index at **AQI ${s.aqi} (${s.status})** with ${s.wind} wind vector.

• **Microclimate Insight:** ${s.advisory}
• **Recommended Transit:** ${s.commuteClean}.
• **Recommended Outdoor Spot:** ${s.recreationSpot}.`,o=[`Inspect ${s.name} microclimate`,`View AirMap for ${n.name}`,"Run Sanctuary audit"]),{reply:i,followUps:o}}};function me(){const{city:t,country:e}=d.getCurrentLocation(),s=U.getSuggestedPrompts();return`
    <div class="relative w-full flex-1 flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-hidden">
      
      <!-- Top Copilot Status Bar -->
      <div class="px-4 md:px-8 py-3 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center text-primary shadow-lg shadow-indigo-500/20">
            <span class="material-symbols-outlined text-lg">neurology</span>
          </div>
          <div>
            <h2 class="font-headline-sm text-sm md:text-base font-bold text-white flex items-center gap-1.5">
              <span>Atmospheric Intelligence Copilot</span>
              <span class="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-normal">v2.4</span>
            </h2>
            <p class="text-[11px] text-outline flex items-center gap-1">
              <span>${e.flag} ${t.name}, ${e.name}</span>
              <span>•</span>
              <span class="text-emerald-400">Context Mesh Connected</span>
            </p>
          </div>
        </div>

        <!-- Mode Selectors -->
        <div class="flex items-center gap-1.5 p-1 rounded-xl bg-surface-container border border-outline-variant/20 text-xs">
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg bg-primary-container text-white font-medium">Family Health Guard</button>
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg text-outline hover:text-white">Commute Optimizer</button>
          <button class="copilot-mode-btn px-2.5 py-1 rounded-lg text-outline hover:text-white">Home Protocol</button>
        </div>
      </div>

      <!-- Chat Feed Conversation Area -->
      <div id="copilot-chat-feed" class="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-4">
        <!-- Initial Assistant Message -->
        <div class="flex gap-3 justify-start animate-fade-in my-1">
          <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-primary text-sm">neurology</span>
          </div>
          <div class="max-w-2xl bg-surface-container border border-outline-variant/30 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-xl leading-relaxed">
            Good morning Dr. Vance. Synced with **DeepOrbital Array for ${t.name}, ${e.flag} ${e.name}**.<br/><br/>
            Current atmospheric telemetry indicates <strong>AQI ${t.aqi} (${t.status})</strong> with ${t.wind} wind flow. ${t.inversionRisk} is currently monitored across the regional boundary layer. How can I assist your health and protective schedule today?
            <div class="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-outline-variant/30">
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Optimal ${t.name} commute
              </button>
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Ventilation window in ${t.name}
              </button>
              <button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">
                Pediatric advice for ${t.name}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Suggested Question Prompt Chips Dock -->
      <div class="px-4 md:px-8 py-2 bg-surface/80 border-t border-outline-variant/10 flex items-center gap-2 overflow-x-auto">
        <span class="text-[10px] uppercase font-bold text-outline shrink-0">Suggested:</span>
        ${s.map(n=>`
          <button class="prompt-chip shrink-0 text-xs px-3 py-1 rounded-full bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-white hover:border-primary/50 transition-colors">
            ${n}
          </button>
        `).join("")}
      </div>

      <!-- Chat Input Dock -->
      <div class="p-4 md:px-8 bg-surface-container border-t border-outline-variant/30">
        <div class="flex items-center gap-2 max-w-4xl mx-auto bg-surface-container-low border border-outline-variant/40 rounded-2xl p-2 shadow-xl">
          <input type="text" id="copilot-input"
            placeholder="Ask atmospheric copilot about air quality, commute routing, or protective ventilation in ${t.name}..."
            class="flex-1 bg-transparent px-3 text-sm text-white focus:outline-none" />
          <button id="copilot-send-btn" class="p-2.5 rounded-xl bg-primary-container text-white hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all">
            <span class="material-symbols-outlined text-lg">send</span>
          </button>
        </div>
      </div>
    </div>
  `}function ue(){const t=document.getElementById("copilot-input"),e=document.getElementById("copilot-send-btn");document.getElementById("copilot-chat-feed");let s="Family Health Guard";document.querySelectorAll(".copilot-mode-btn").forEach(a=>{a.onclick=()=>{document.querySelectorAll(".copilot-mode-btn").forEach(i=>{i.classList.remove("bg-primary-container","text-white","font-medium"),i.classList.add("text-outline")}),a.classList.add("bg-primary-container","text-white","font-medium"),a.classList.remove("text-outline"),s=a.innerText,m(`Copilot mode: ${s}`,"info")}});const n=async(a=null)=>{const i=a||(t?t.value.trim():"");if(!i)return;t&&(t.value=""),G("user",i);const o=xe(),{reply:l,followUps:u}=await U.queryCopilot(i,s);o&&o.remove(),G("assistant",l,u)};e&&(e.onclick=()=>n()),t&&t.addEventListener("keydown",a=>{a.key==="Enter"&&(a.preventDefault(),n())}),document.querySelectorAll(".prompt-chip, .followup-chip").forEach(a=>{a.onclick=()=>{n(a.innerText.trim())}})}function G(t,e,s=[]){const n=document.getElementById("copilot-chat-feed");if(!n)return;const a=document.createElement("div");a.className=`flex gap-3 ${t==="user"?"justify-end":"justify-start"} animate-fade-in my-1`;const i=e.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>");if(t==="user")a.innerHTML=`
      <div class="max-w-xl bg-primary-container text-white p-3.5 rounded-2xl rounded-tr-sm text-sm shadow-lg">
        ${i}
      </div>
    `;else{const o=s.length>0?`<div class="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-outline-variant/30">
          ${s.map(l=>`<button class="followup-chip text-xs px-2.5 py-1 rounded-full bg-surface-container-high border border-primary/30 text-primary hover:bg-primary-container hover:text-white transition-all">${l}</button>`).join("")}
        </div>`:"";a.innerHTML=`
      <div class="w-8 h-8 rounded-xl bg-secondary-container flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-primary text-sm">neurology</span>
      </div>
      <div class="max-w-2xl bg-surface-container border border-outline-variant/30 text-on-surface p-4 rounded-2xl rounded-tl-sm text-sm shadow-xl leading-relaxed">
        ${i}
        ${o}
      </div>
    `,a.querySelectorAll(".followup-chip").forEach(l=>{l.onclick=()=>{const u=document.getElementById("copilot-input");u&&(u.value=l.innerText,u.focus())}})}n.appendChild(a),n.scrollTo({top:n.scrollHeight,behavior:"smooth"})}function xe(){const t=document.getElementById("copilot-chat-feed");if(!t)return null;const e=document.createElement("div");return e.className="flex gap-3 items-center my-2 text-xs text-outline",e.innerHTML=`
    <div class="w-7 h-7 rounded-lg bg-surface-container-high flex items-center justify-center">
      <span class="material-symbols-outlined text-xs text-primary animate-spin">cyclone</span>
    </div>
    <span>Synthesizing localized satellite LIDAR vectors...</span>
  `,t.appendChild(e),t.scrollTo({top:t.scrollHeight,behavior:"smooth"}),e}const fe={sanctuaryHealthIndex:94,purgeActive:!1,purgeTimeRemaining:0,zones:[{id:"living-room",name:"Living Room",icon:"weekend",aqi:12,status:"Pristine",pm25:1.8,co2:540,temp:21.5,humidity:46,purifierMode:"Auto",fanSpeed:35,filterLife:82},{id:"kitchen",name:"Kitchen & Dining",icon:"soup_kitchen",aqi:28,status:"Good",pm25:5.4,co2:680,temp:22.1,humidity:52,purifierMode:"Standby",fanSpeed:20,filterLife:74},{id:"primary-bedroom",name:"Primary Bedroom",icon:"bed",aqi:8,status:"Pristine Sanctuary",pm25:1.1,co2:480,temp:19.8,humidity:49,purifierMode:"Whisper Silent",fanSpeed:15,filterLife:91},{id:"home-office",name:"Workspace & Home Lab",icon:"desktop_windows",aqi:15,status:"Optimal",pm25:2.2,co2:610,temp:21,humidity:45,purifierMode:"Auto",fanSpeed:40,filterLife:88}],togglePurge(){return this.purgeActive=!this.purgeActive,this.purgeActive},setZoneFanSpeed(t,e){const s=this.zones.find(n=>n.id===t);return s&&(s.fanSpeed=e),s}};function be(){return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full gap-space-lg">
<!-- Top Sanctuary Control & KPI Summary Banner -->
<section class="flex flex-col gap-space-md">
<div class="flex flex-col xl:flex-row xl:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs max-w-3xl">
<div class="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-sm animate-pulse">shield_with_heart</span>
<span class="font-label-sm text-label-sm uppercase tracking-widest text-primary">Bio-Architectural Shield active</span>
<span class="w-1 h-1 rounded-full bg-primary"></span>
<span class="font-label-sm text-label-sm text-on-surface-variant">4 Micro-Zones Monitored</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
          Indoor Intelligence <span class="text-primary font-normal">•</span> Sanctuary Health Index
        </h1>
<p class="font-body-md text-body-md text-on-surface-variant">
          Real-time room microclimate diagnostics, dynamic building envelope monitoring, autonomous filtration, and AI mitigation protocols.
        </p>
</div>
<!-- Action controls -->
<div class="flex items-center flex-wrap gap-space-sm">
<button class="group relative flex items-center gap-2 px-space-md py-2.5 rounded-xl bg-primary-container text-on-primary-container font-title-md text-title-md transition-all duration-200 hover:shadow-[0_0_24px_rgba(80,70,229,0.55)]" id="purge-btn" onclick="togglePurge()" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220);">
<span class="material-symbols-outlined text-xl group-hover:rotate-180 transition-transform duration-500">cyclone</span>
<span>Trigger Pre-Ventilation Purge</span>
</button>
<button class="flex items-center gap-2 px-space-md py-2.5 rounded-xl bg-surface-container-high text-on-surface font-title-md text-title-md transition-all duration-200 hover:bg-surface-variant hover:text-primary">
<span class="material-symbols-outlined text-xl text-primary">assessment</span>
<span>Generate Room Audit</span>
</button>
<div class="flex items-center gap-2 px-space-md py-2 rounded-xl bg-surface-container-low">
<span class="font-label-md text-label-md text-outline uppercase tracking-wider">Auto-Mesh</span>
<button class="relative w-11 h-6 rounded-full bg-primary-container transition-colors duration-200 focus:outline-none" id="mesh-toggle" onclick="toggleAutoMesh()">
<span class="absolute left-6 top-1 w-4 h-4 rounded-full bg-surface shadow-md transition-all duration-200" id="mesh-knob"></span>
</button>
</div>
</div>
</div>
<!-- 4 High-Impact Telemetry KPI Modules -->
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">
<!-- Card 1: Sanctuary Health Score -->
<div class="relative overflow-hidden rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-md flex flex-col justify-between shadow-xl">
<div class="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-primary-container/20 blur-2xl pointer-events-none"></div>
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Telemetry Analysis</span>
<span class="font-title-md text-title-md text-on-surface">Sanctuary Health Score</span>
</div>
<span class="p-2 rounded-xl bg-primary-container/20 text-primary material-symbols-outlined">verified</span>
</div>
<div class="flex items-baseline gap-2 mt-3">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">94</span>
<span class="font-headline-sm text-headline-sm text-outline">/ 100</span>
</div>
<div class="mt-3 pt-3 flex flex-col gap-1">
<div class="flex items-center justify-between font-label-sm text-label-sm">
<span class="text-primary font-semibold flex items-center gap-1">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span> Optimal Sanctuary
            </span>
<span class="text-on-surface-variant font-medium">Outdoor AQI 142 → Indoor 18</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
<div class="bg-primary h-full rounded-full w-[94%]"></div>
</div>
</div>
</div>
<!-- Card 2: Differential Infiltration -->
<div class="relative overflow-hidden rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-md flex flex-col justify-between shadow-xl">
<div class="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none"></div>
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Differential Metric</span>
<span class="font-title-md text-title-md text-on-surface">Outdoor vs Indoor</span>
</div>
<span class="p-2 rounded-xl bg-secondary-container/20 text-secondary material-symbols-outlined">compare_arrows</span>
</div>
<div class="flex items-baseline gap-1 mt-3">
<span class="font-telemetry-num text-telemetry-num text-primary font-extrabold tracking-tight" style="color: rgb(123, 145, 156);">-87.3%</span>
<span class="font-body-sm text-body-sm text-secondary font-medium uppercase tracking-wider">PM2.5 Delta</span>
</div>
<div class="mt-3 pt-3 flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
<div class="flex flex-col">
<span class="text-outline">Exterior Array</span>
<span class="text-error font-semibold">56.4 µg/m³</span>
</div>
<span class="material-symbols-outlined text-outline">arrow_forward</span>
<div class="flex flex-col items-end">
<span class="text-outline">Indoor Core</span>
<span class="text-primary font-semibold">7.2 µg/m³</span>
</div>
</div>
</div>
<!-- Card 3: Infiltration Barrier Status -->
<div class="relative overflow-hidden rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-md flex flex-col justify-between shadow-xl">
<div class="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-primary/10 blur-2xl pointer-events-none"></div>
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Envelope Barrier</span>
<span class="font-title-md text-title-md text-on-surface">Ventilation Window</span>
</div>
<span class="p-2 rounded-xl bg-surface-container-high text-primary material-symbols-outlined">lock</span>
</div>
<div class="flex items-baseline gap-2 mt-3">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">SEALED</span>
</div>
<div class="mt-3 pt-3 flex items-center justify-between font-label-sm text-label-sm">
<div class="flex items-center gap-1.5 text-on-surface-variant">
<span class="material-symbols-outlined text-sm text-secondary">schedule</span>
<span>Next Safe Intake Window:</span>
</div>
<span class="text-primary font-semibold">16:15 - 18:30</span>
</div>
</div>
<!-- Card 4: Scrubber Mesh Fleet -->
<div class="relative overflow-hidden rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-md flex flex-col justify-between shadow-xl">
<div class="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-primary-container/20 blur-2xl pointer-events-none"></div>
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Active Air Scrubber Mesh</span>
<span class="font-title-md text-title-md text-on-surface">Fleet Telemetry</span>
</div>
<span class="p-2 rounded-xl bg-primary-container/20 text-primary material-symbols-outlined" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(123, 145, 156);">arrow_forward_ios</span>
</div>
<div class="flex items-baseline gap-2 mt-3">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">4 / 4</span>
<span class="font-body-sm text-body-sm text-primary font-medium uppercase">Units Online</span>
</div>
<div class="mt-3 pt-3 flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
<span>Aggregate CADR: <strong class="text-on-surface">480 m³/h</strong></span>
<span class="text-primary">84% Filter Avg</span>
</div>
</div>
</div>
</section>
<!-- Section 2: Room-Based Intelligence Matrix -->
<section class="flex flex-col gap-space-md">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
<div>
<h2 class="font-headline-md text-headline-md font-bold text-on-surface">Microclimate Sanctuary Zones</h2>
<p class="font-body-sm text-body-sm text-outline">Real-time multi-sensor telemetry, hazardous emission warnings, and device autonomous throttling</p>
</div>
<div class="flex items-center gap-space-xs font-label-sm text-label-sm text-outline">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span>Sampling interval: 2.5s • Direct Mesh Node Sync</span>
</div>
</div>
<!-- 4 Room Bento Cards Grid -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
<!-- ROOM 1: LIVING ROOM -->
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(80,70,229,0.3)]">
<!-- Room Header -->
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="p-2.5 rounded-xl bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-2xl">weekend</span>
</div>
<div>
<div class="flex items-center gap-2">
<h3 class="font-title-md text-title-md font-bold text-on-surface">Living Room</h3>
<span class="px-2 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm">Primary Zone • Windward</span>
</div>
<p class="font-body-sm text-body-sm text-outline">South-Facing Exposure • 42 m²</p>
</div>
</div>
<div class="flex flex-col items-end">
<div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Grade A • 96/100
            </div>
<span class="font-label-sm text-label-sm text-outline mt-0.5">Estimated Health Index</span>
</div>
</div>
<!-- Metric Readout Strip -->
<div class="grid grid-cols-5 gap-2 p-space-sm rounded-xl bg-surface-container-low">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">PM2.5</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">8.1</span>
<span class="font-label-sm text-label-sm text-primary">µg/m³ (Good)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">CO2</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">640</span>
<span class="font-label-sm text-label-sm text-outline">ppm</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">TVOC</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">0.12</span>
<span class="font-label-sm text-label-sm text-outline">mg/m³</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Humidity</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">46%</span>
<span class="font-label-sm text-label-sm text-outline">Relative</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Temp</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">21.4</span>
<span class="font-label-sm text-label-sm text-outline">°C</span>
</div>
</div>
<!-- AI Diagnostics & Infiltration -->
<div class="flex flex-col gap-space-xs text-body-sm font-body-sm">
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-lg mt-0.5">auto_awesome</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-primary font-semibold uppercase">AI Recommended Mitigation</span>
<p class="text-on-surface">Maintain HEPA Smart Unit 01 at Auto-Eco (35% RPM). Keep double-glazed balcony slider latched until 16:15 inversion lift.</p>
</div>
</div>
<div class="flex items-center justify-between px-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-outline">warning</span>
              Sources: Window micro-drafts (street facade), foot traffic particulate resuspension.
            </span>
</div>
</div>
<!-- Device Telemetry Bar -->
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">mode_fan</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-surface">Smart Air Scrubber 01</span>
<span class="font-label-sm text-label-sm text-outline">Active Auto-Boost • CADR 320 m³/h • H13 HEPA (82%)</span>
</div>
</div>
<button class="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors">
            Configure
          </button>
</div>
<!-- Interactive Room Tasks -->
<div class="flex flex-col gap-2 pt-1">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Sanctuary Maintenance Checklist</span>
<div class="flex flex-col gap-1.5">
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">South-facing sill foam seal inspected</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">HEPA unit intake grille vacuumed (3d ago)</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Dust damp-cloth wipe down prior to evening workout</span>
</label>
</div>
</div>
</div>
<!-- ROOM 2: KITCHEN & DINING -->
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(80,70,229,0.3)]">
<!-- Room Header -->
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="p-2.5 rounded-xl bg-error-container/20 text-error">
<span class="material-symbols-outlined text-2xl">soup_kitchen</span>
</div>
<div>
<div class="flex items-center gap-2">
<h3 class="font-title-md text-title-md font-bold text-on-surface">Kitchen &amp; Dining</h3>
<span class="px-2 py-0.5 rounded-full bg-error-container/40 text-on-error-container font-label-sm text-label-sm">Combustion Zone</span>
</div>
<p class="font-body-sm text-body-sm text-outline">Active Hazard Zone • 26 m²</p>
</div>
</div>
<div class="flex flex-col items-end">
<div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container/30 text-error font-label-md text-label-md font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-error animate-ping"></span>
              Grade B+ • 86/100
            </div>
<span class="font-label-sm text-label-sm text-error mt-0.5">Cooking Activity Spike</span>
</div>
</div>
<!-- Metric Readout Strip -->
<div class="grid grid-cols-5 gap-2 p-space-sm rounded-xl bg-surface-container-low">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">PM2.5</span>
<span class="font-headline-sm text-headline-sm text-error font-bold">14.8</span>
<span class="font-label-sm text-label-sm text-error">µg/m³ (Spike)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">NO2</span>
<span class="font-headline-sm text-headline-sm text-error font-bold">32.4</span>
<span class="font-label-sm text-label-sm text-error">ppb (Residual)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">TVOC</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">0.48</span>
<span class="font-label-sm text-label-sm text-outline">mg/m³</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">CO2</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">780</span>
<span class="font-label-sm text-label-sm text-outline">ppm</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Temp</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">23.8</span>
<span class="font-label-sm text-label-sm text-outline">°C</span>
</div>
</div>
<!-- AI Diagnostics & Actions -->
<div class="flex flex-col gap-space-xs text-body-sm font-body-sm">
<div class="p-space-sm rounded-xl bg-error-container/10 flex items-start gap-2">
<span class="material-symbols-outlined text-error text-lg mt-0.5">priority_high</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-error font-semibold uppercase">AI Emission Countermeasure</span>
<p class="text-on-surface">Run range hood exhaust on High (Level 3) for 12 minutes post-simmer. Isolate kitchen sliding door to prevent aerosol migration into hallway.</p>
</div>
</div>
<div class="flex items-center justify-between px-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-outline">skillet</span>
              Sources: Gas range combustion byproduct, high-heat oil aerosolization, spice vapor.
            </span>
</div>
</div>
<!-- Device Telemetry Bar -->
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-error-container/30 flex items-center justify-center text-error">
<span class="material-symbols-outlined text-lg animate-spin">cyclone</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-surface">Kitchen Air Scrubber Pro</span>
<span class="font-label-sm text-label-sm text-outline">Turbo Extract engaged • 60% fan speed • VOC filter 91%</span>
</div>
</div>
<button class="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md shadow-sm" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220);">
            Boost 100%
          </button>
</div>
<!-- Interactive Room Tasks -->
<div class="flex flex-col gap-2 pt-1">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Sanctuary Maintenance Checklist</span>
<div class="flex flex-col gap-1.5">
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Range hood exhaust activated before pan ignition</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Back burner lid seal placed to trap aromatic compounds</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Kitchen corridor pocket door latched</span>
</label>
</div>
</div>
</div>
<!-- ROOM 3: PRIMARY BEDROOM (Child & Rest Sanctuary) -->
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(80,70,229,0.3)]">
<!-- Room Header -->
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="p-2.5 rounded-xl bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-2xl">bed</span>
</div>
<div>
<div class="flex items-center gap-2">
<h3 class="font-title-md text-title-md font-bold text-on-surface">Primary Bedroom</h3>
<span class="px-2 py-0.5 rounded-full bg-secondary-container/40 text-secondary font-label-sm text-label-sm">Asthma Guard Zone</span>
</div>
<p class="font-body-sm text-body-sm text-outline">Child &amp; Rest Sanctuary • 32 m²</p>
</div>
</div>
<div class="flex flex-col items-end">
<div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Grade A+ • 98/100
            </div>
<span class="font-label-sm text-label-sm text-primary mt-0.5">Pediatric Guard Locked</span>
</div>
</div>
<!-- Metric Readout Strip -->
<div class="grid grid-cols-5 gap-2 p-space-sm rounded-xl bg-surface-container-low">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">PM2.5</span>
<span class="font-headline-sm text-headline-sm text-primary font-bold">3.4</span>
<span class="font-label-sm text-label-sm text-primary">µg/m³ (Ultra)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">CO2</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">520</span>
<span class="font-label-sm text-label-sm text-outline">ppm</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">HCHO</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">0.01</span>
<span class="font-label-sm text-label-sm text-outline">mg/m³</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Sound</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">22</span>
<span class="font-label-sm text-label-sm text-outline">dB (Silent)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">RH</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">48%</span>
<span class="font-label-sm text-label-sm text-outline">Balanced</span>
</div>
</div>
<!-- AI Diagnostics & Actions -->
<div class="flex flex-col gap-space-xs text-body-sm font-body-sm">
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-lg mt-0.5">health_and_safety</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-primary font-semibold uppercase">Pediatric Allergy Defense</span>
<p class="text-on-surface">Whisper-Quiet laminar flow engaged for sleep cycle. Ozone-free true medical HEPA running at 18 dB. Infiltration zero-breach confirmed.</p>
</div>
</div>
<div class="flex items-center justify-between px-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-outline">air</span>
              Sources: Bedding textile lint microfibers, overnight CO2 accumulation.
            </span>
</div>
</div>
<!-- Device Telemetry Bar -->
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">nightlight</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-surface">Medical Air Purifier 03</span>
<span class="font-label-sm text-label-sm text-outline">Ultra-Silent Sleep Mode • UV-C neutralizer passive • Filter 89%</span>
</div>
</div>
<button class="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors">
            Configure
          </button>
</div>
<!-- Interactive Room Tasks -->
<div class="flex flex-col gap-2 pt-1">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Sanctuary Maintenance Checklist</span>
<div class="flex flex-col gap-1.5">
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Bedroom airlock protocol active</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Pediatric night air quality threshold lock (PM2.5 &lt; 5 µg/m³)</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Fresh linen particulate tumble cycle prior to bed turn-down</span>
</label>
</div>
</div>
</div>
<!-- ROOM 4: WORKSPACE & HOME LAB -->
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(80,70,229,0.3)]">
<!-- Room Header -->
<div class="flex items-start justify-between gap-space-sm">
<div class="flex items-center gap-space-sm">
<div class="p-2.5 rounded-xl bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-2xl">terminal</span>
</div>
<div>
<div class="flex items-center gap-2">
<h3 class="font-title-md text-title-md font-bold text-on-surface">Workspace &amp; Home Lab</h3>
<span class="px-2 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm">Cognitive Zone</span>
</div>
<p class="font-body-sm text-body-sm text-outline">North-Facing Studio • 18 m²</p>
</div>
</div>
<div class="flex flex-col items-end">
<div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md font-semibold">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Grade A • 92/100
            </div>
<span class="font-label-sm text-label-sm text-outline mt-0.5">High Focus Retained</span>
</div>
</div>
<!-- Metric Readout Strip -->
<div class="grid grid-cols-5 gap-2 p-space-sm rounded-xl bg-surface-container-low">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">PM2.5</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">6.8</span>
<span class="font-label-sm text-label-sm text-primary">µg/m³</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">CO2</span>
<span class="font-headline-sm text-headline-sm text-error font-bold">810</span>
<span class="font-label-sm text-label-sm text-error">ppm (Alert)</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">TVOC</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">0.18</span>
<span class="font-label-sm text-label-sm text-outline">mg/m³</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">VOC</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">0.05</span>
<span class="font-label-sm text-label-sm text-outline">ppm</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Temp</span>
<span class="font-headline-sm text-headline-sm text-on-surface font-bold">20.8</span>
<span class="font-label-sm text-label-sm text-outline">°C</span>
</div>
</div>
<!-- AI Diagnostics & Actions -->
<div class="flex flex-col gap-space-xs text-body-sm font-body-sm">
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex items-start gap-2">
<span class="material-symbols-outlined text-primary text-lg mt-0.5">psychology</span>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-primary font-semibold uppercase">Cognitive Focus Alert</span>
<p class="text-on-surface">CO2 at 810 ppm reduces executive focus by ~6%. Brief 3-minute mechanical fresh air intake cycle recommended to flush CO2 down to ~550 ppm without outdoor PM2.5 infiltration.</p>
</div>
</div>
<div class="flex items-center justify-between px-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span class="flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-outline">print</span>
              Sources: Laser printer toner micro-aerosols, closed-door respiration.
            </span>
</div>
</div>
<!-- Device Telemetry Bar -->
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
<span class="material-symbols-outlined text-lg">desk</span>
</div>
<div class="flex flex-col">
<span class="font-title-md text-title-md text-on-surface">Compact Desktop Purifier</span>
<span class="font-label-sm text-label-sm text-outline">Active Eco • 45% RPM • Carbon Recirculator • Filter 78%</span>
</div>
</div>
<button class="px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors">
            Configure
          </button>
</div>
<!-- Interactive Room Tasks -->
<div class="flex flex-col gap-2 pt-1">
<span class="font-label-sm text-label-sm text-outline uppercase tracking-wider">Sanctuary Maintenance Checklist</span>
<div class="flex flex-col gap-1.5">
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Printer micro-filter trap engaged</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Trigger 3-minute mechanical CO2 flush</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low/60 hover:bg-surface-container-high/50 cursor-pointer transition-colors">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Monitor desk level VOC sensor</span>
</label>
</div>
</div>
</div>
</div>
</section>
<!-- Section 3: Lower Section - Fleet Mesh & Interactive Master Protocol Checklist -->
<section class="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
<!-- Left Panel: Autonomous Air Purifier & Building Envelope Mesh (7 Cols) -->
<div class="xl:col-span-7 flex flex-col gap-space-md">
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<div class="p-2 rounded-xl bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-2xl">device_hub</span>
</div>
<div>
<h2 class="font-title-md text-title-md font-bold text-on-surface">Autonomous Scrubber Fleet &amp; Envelope Barrier</h2>
<p class="font-body-sm text-body-sm text-outline">Decentralized peer-to-peer purification mesh balancing pressure cascades</p>
</div>
</div>
<span class="font-label-sm text-label-sm text-primary bg-primary-container/20 px-2.5 py-1 rounded-full font-semibold">Continuous Mesh Sync</span>
</div>
<!-- Envelope Tightness Gauge Graphic Component -->
<div class="grid grid-cols-1 sm:grid-cols-3 gap-space-md p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<!-- Inline SVG Gauge (Tightness ACH50) -->
<div class="relative w-14 h-14 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
<circle class="text-surface-container-highest" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-width="3.5"></circle>
<circle class="text-primary" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-dasharray="88" stroke-dashoffset="24" stroke-linecap="round" stroke-width="3.5"></circle>
</svg>
<span class="absolute font-label-md text-label-md font-bold text-on-surface">1.8</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Envelope Tightness</span>
<span class="font-title-md text-title-md text-on-surface font-bold">1.8 ACH50</span>
<span class="font-label-sm text-label-sm text-primary">High-Performance Seal</span>
</div>
</div>
<div class="flex items-center gap-space-sm">
<!-- Inline SVG Gauge (Air Infiltration) -->
<div class="relative w-14 h-14 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
<circle class="text-surface-container-highest" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-width="3.5"></circle>
<circle class="text-secondary" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-dasharray="88" stroke-dashoffset="15" stroke-linecap="round" stroke-width="3.5"></circle>
</svg>
<span class="absolute font-label-md text-label-md font-bold text-on-surface">0.12</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Air Infiltration</span>
<span class="font-title-md text-title-md text-on-surface font-bold">0.12 CFM/ft²</span>
<span class="font-label-sm text-label-sm text-secondary">Near Zero Seepage</span>
</div>
</div>
<div class="flex items-center gap-space-sm">
<!-- Inline SVG Gauge (Positive Pressure) -->
<div class="relative w-14 h-14 flex items-center justify-center">
<svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
<circle class="text-surface-container-highest" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-width="3.5"></circle>
<circle class="text-primary-container" cx="18" cy="18" fill="none" r="14" stroke="currentColor" stroke-dasharray="88" stroke-dashoffset="30" stroke-linecap="round" stroke-width="3.5"></circle>
</svg>
<span class="absolute font-label-md text-label-md font-bold text-on-surface">+14</span>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm text-outline">Cascade Pressure</span>
<span class="font-title-md text-title-md text-on-surface font-bold">+14 Pascals</span>
<span class="font-label-sm text-label-sm text-primary">Outward Barrier Active</span>
</div>
</div>
</div>
<!-- Fleet Table -->
<div class="overflow-x-auto">
<table class="w-full text-left font-body-sm text-body-sm">
<thead>
<tr class="font-label-sm text-label-sm uppercase tracking-wider text-outline">
<th class="py-2.5 px-3">Unit Hardware</th>
<th class="py-2.5 px-3">Zone</th>
<th class="py-2.5 px-3">Filter Matrix</th>
<th class="py-2.5 px-3">Health</th>
<th class="py-2.5 px-3">Power</th>
<th class="py-2.5 px-3">State</th>
</tr>
</thead>
<tbody class="text-on-surface">
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3 font-medium flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-primary"></span>
                  Scrubber 01 (HEPA Prime)
                </td>
<td class="py-3 px-3 text-on-surface-variant">Living Room</td>
<td class="py-3 px-3 text-on-surface-variant">True HEPA H13 + Carbon</td>
<td class="py-3 px-3 font-semibold text-primary">82%</td>
<td class="py-3 px-3 text-outline">18W</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">Auto-Eco (35%)</span>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3 font-medium flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-error"></span>
                  Kitchen Scrubber Pro
                </td>
<td class="py-3 px-3 text-on-surface-variant">Kitchen &amp; Dining</td>
<td class="py-3 px-3 text-on-surface-variant">Granular Carbon + Grease Trap</td>
<td class="py-3 px-3 font-semibold text-primary">91%</td>
<td class="py-3 px-3 text-outline">54W</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-error-container/40 text-on-error-container font-label-sm text-label-sm">Turbo Extract (60%)</span>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3 font-medium flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-primary"></span>
                  Medical Purifier 03
                </td>
<td class="py-3 px-3 text-on-surface-variant">Primary Bedroom</td>
<td class="py-3 px-3 text-on-surface-variant">Medical H14 + UV Neutralizer</td>
<td class="py-3 px-3 font-semibold text-primary">89%</td>
<td class="py-3 px-3 text-outline">9W</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm">Whisper Silent (18dB)</span>
</td>
</tr>
<tr class="hover:bg-surface-container-high/40 transition-colors">
<td class="py-3 px-3 font-medium flex items-center gap-2">
<span class="w-2 h-2 rounded-full bg-primary"></span>
                  Compact Desktop 04
                </td>
<td class="py-3 px-3 text-on-surface-variant">Home Lab</td>
<td class="py-3 px-3 text-on-surface-variant">Micro-Carbon Sieve</td>
<td class="py-3 px-3 font-semibold text-secondary">78%</td>
<td class="py-3 px-3 text-outline">12W</td>
<td class="py-3 px-3">
<span class="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">Active Eco (45%)</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<!-- Right Panel: Master Clean-Air Protocol Checklist (5 Cols) -->
<div class="xl:col-span-5 flex flex-col gap-space-md">
<div class="rounded-2xl bg-surface-container/60 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl flex-1 justify-between">
<div class="flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<div class="p-2 rounded-xl bg-primary-container/20 text-primary">
<span class="material-symbols-outlined text-2xl">checklist</span>
</div>
<h2 class="font-title-md text-title-md font-bold text-on-surface">Interactive Protocol Tasks</h2>
</div>
<button class="font-label-sm text-label-sm text-primary hover:underline" onclick="markAllCompleted()">Complete All</button>
</div>
<!-- Protocol Filter Tabs -->
<div class="flex items-center gap-1 p-1 rounded-xl bg-surface-container-low overflow-x-auto">
<button class="px-3 py-1 rounded-lg bg-primary-container text-on-primary-container font-label-sm text-label-sm transition-colors whitespace-nowrap" id="tab-all" onclick="filterChecklist('all')">All Rooms</button>
<button class="px-3 py-1 rounded-lg text-outline hover:text-on-surface font-label-sm text-label-sm transition-colors whitespace-nowrap" id="tab-urgent" onclick="filterChecklist('urgent')">Urgent</button>
<button class="px-3 py-1 rounded-lg text-outline hover:text-on-surface font-label-sm text-label-sm transition-colors whitespace-nowrap" id="tab-routine" onclick="filterChecklist('routine')">Daily Routine</button>
<button class="px-3 py-1 rounded-lg text-outline hover:text-on-surface font-label-sm text-label-sm transition-colors whitespace-nowrap" id="tab-asthma" onclick="filterChecklist('asthma')">Leo's Guard</button>
</div>
<!-- Master Checklist Dynamic List -->
<div class="flex flex-col gap-2 pt-2" id="protocol-list">
<!-- Item 1 -->
<div class="protocol-item urgent flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high/60 transition-colors">
<label class="flex items-center gap-3 cursor-pointer">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<div class="flex flex-col">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Deploy Kitchen Back Burner Seal</span>
<span class="font-label-sm text-label-sm text-outline">Kitchen • Stop spice &amp; aerosol diffusion</span>
</div>
</label>
<span class="px-2 py-0.5 rounded-full bg-error-container/30 text-error font-label-sm text-label-sm">Urgent</span>
</div>
<!-- Item 2 -->
<div class="protocol-item urgent flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high/60 transition-colors">
<label class="flex items-center gap-3 cursor-pointer">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<div class="flex flex-col">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Trigger 3-min CO2 Flush in Workspace</span>
<span class="font-label-sm text-label-sm text-outline">Home Lab • Cognitive threshold exceeded (810 ppm)</span>
</div>
</label>
<button class="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary-container font-label-sm text-label-sm hover:shadow-[0_0_12px_rgba(80,70,229,0.5)]" onclick="triggerMiniFlush(this)" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220);">
                Execute
              </button>
</div>
<!-- Item 3 -->
<div class="protocol-item asthma flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high/60 transition-colors">
<label class="flex items-center gap-3 cursor-pointer">
<input checked="" class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<div class="flex flex-col">
<span class="font-body-sm text-body-sm text-on-surface-variant line-through">Bedside PM2.5 Medical Gate (&lt; 5 µg/m³)</span>
<span class="font-label-sm text-label-sm text-outline">Primary Bed • Pediatric lock active</span>
</div>
</label>
<span class="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">Guarded</span>
</div>
<!-- Item 4 -->
<div class="protocol-item routine flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high/60 transition-colors">
<label class="flex items-center gap-3 cursor-pointer">
<input class="w-4 h-4 rounded text-primary-container bg-surface-variant border-none focus:ring-0" type="checkbox">
<div class="flex flex-col">
<span class="font-body-sm text-body-sm text-on-surface font-medium">Living Room Dust Wipe Down</span>
<span class="font-label-sm text-label-sm text-outline">Routine Maintenance • Before evening workout</span>
</div>
</label>
<span class="px-2 py-0.5 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm">Routine</span>
</div>
</div>
</div>
<!-- AI Educational Tip Card -->
<div class="mt-4 p-space-md rounded-xl bg-primary-container/10 flex items-start gap-space-sm">
<span class="material-symbols-outlined text-primary text-xl mt-0.5">lightbulb</span>
<div class="flex flex-col gap-1">
<span class="font-title-md text-title-md font-semibold text-primary">Why Indoor Air Dynamics Matter</span>
<p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              During atmospheric inversion and stagnation, indoor accumulation of cooking byproducts, metabolic CO2, and structural micro-seepage causes indoor pollutant exposure to exceed outdoor ambient levels by <strong class="text-on-surface">2 to 5 times</strong> without active building pressure balancing.
            </p>
</div>
</div>
</div>
</div>
</section>
<!-- Script for client-side interactions -->

</div>
    </div>
  `}function ge(){document.querySelectorAll("button").forEach(t=>{(t.innerText.includes("Trigger Pre-Ventilation Purge")||t.id==="purge-btn")&&(t.onclick=()=>{fe.togglePurge()?(t.classList.add("bg-primary-container","text-white","animate-pulse"),m("Pre-Ventilation Purge triggered! All 4 scrubber nodes running at 100% capacity.","success")):(t.classList.remove("bg-primary-container","text-white","animate-pulse"),m("Purge cycle completed. Envelope sealed.","info"))}),t.innerText.includes("Generate Room Audit")&&(t.onclick=()=>{S({title:"Sanctuary Environmental Health Audit",content:`
            <div class="flex flex-col gap-3">
              <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
                <div>
                  <span class="text-xs text-outline uppercase font-semibold">Overall Sanctuary Health Index</span>
                  <div class="text-2xl font-bold text-white">94 / 100 • Pristine</div>
                </div>
                <span class="material-symbols-outlined text-3xl text-emerald-400">verified_user</span>
              </div>
            </div>
          `,confirmText:"Download PDF Audit",onConfirm:()=>{m("Sanctuary audit report downloaded successfully.","success")}})}),t.innerText.includes("Boost 100%")&&(t.onclick=()=>{t.classList.add("bg-primary-container","text-white"),m("Zone scrubber boosted to maximum 100% airflow for 15 minutes.","success")})})}function ve(){const{city:t,country:e}=d.getCurrentLocation();return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Planner Header -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xl">${e.flag}</span>
            <span class="text-xs uppercase font-bold tracking-wider text-secondary">${e.name} • ${t.name} Observatory</span>
          </div>
          <h2 class="font-headline-sm text-lg md:text-xl font-bold text-white mt-0.5">
            Atmospheric Daily Planner & Routine Shifting — ${t.name}
          </h2>
          <p class="text-xs md:text-sm text-on-surface-variant mt-1">
            Dynamic hourly exposure protection customized for ${t.name}'s diurnal inversion patterns.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button id="auto-reschedule-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">bolt</span>
            <span>1-Click Auto-Reschedule</span>
          </button>
          <button id="sync-cal-btn" class="px-3 py-2 rounded-xl bg-surface-container-high text-xs text-outline hover:text-white transition-colors flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">sync</span>
            <span>Sync Calendar</span>
          </button>
        </div>
      </div>

      <!-- Household Profile Tabs -->
      <div class="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold flex items-center gap-1.5" data-profile="all">
          <span class="material-symbols-outlined text-sm">groups</span> All Household
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="elena">
          <span class="material-symbols-outlined text-sm">person</span> Elena (Solo)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="leo">
          <span class="material-symbols-outlined text-sm">child_care</span> Leo (Pediatric Asthma)
        </button>
        <button class="planner-profile-tab px-4 py-2 rounded-xl bg-surface-container text-outline hover:text-white text-xs font-medium flex items-center gap-1.5" data-profile="mark">
          <span class="material-symbols-outlined text-sm">directions_bike</span> Mark (Transit)
        </button>
      </div>

      <!-- Schedule Timeline Cards -->
      <div class="space-y-3.5">
        
        <!-- Event 1: Morning Exercise -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-primary shrink-0 mt-0.5">
              <span class="material-symbols-outlined">fitness_center</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-primary">07:00 - 08:00</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">Shifted to Indoor Gym</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Morning Aerobic Routine</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                ${t.name} morning inversion particulate spike averted (${t.name} street AQI ${t.aqi} vs Indoor Sanctuary AQI 12).
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 self-end md:self-auto">Risk Averted</span>
        </div>

        <!-- Event 2: Commute -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-secondary shrink-0 mt-0.5">
              <span class="material-symbols-outlined">directions_subway</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-secondary">08:30 - 09:15</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Optimal Route</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Low-Exposure Commute: ${t.commuteClean}</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Avoiding ${t.commuteDirty} reduces toxic ultrafine particulate exposure by 72%.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary self-end md:self-auto">Certified Route</span>
        </div>

        <!-- Event 3: Pre-Ventilation Window -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-emerald-400 shrink-0 mt-0.5">
              <span class="material-symbols-outlined">cyclone</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-emerald-400">16:30 - 17:15</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">Clean Air Window</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Pre-Ventilation Building Envelope Purge</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Peak atmospheric dispersion window across ${t.name}. Air quality drops to optimal AQI ${Math.round(t.aqi*.7)}.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 self-end md:self-auto">Prime Window</span>
        </div>

        <!-- Event 4: Outdoor Recreation -->
        <div class="p-4 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="p-2.5 rounded-xl bg-surface-container-high text-amber-400 shrink-0 mt-0.5">
              <span class="material-symbols-outlined">park</span>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-amber-400">17:45 - 18:45</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary">Family Outdoor</span>
              </div>
              <h3 class="text-sm font-bold text-white mt-0.5">Family Walk: ${t.recreationSpot}</h3>
              <p class="text-xs text-on-surface-variant mt-1">
                Canopy microclimate provides pristine clean air pocket in ${t.name} before evening thermal inversion.
              </p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary self-end md:self-auto">Recommended</span>
        </div>
      </div>
    </div>
  `}function ye(){document.querySelectorAll(".planner-profile-tab").forEach(s=>{s.onclick=()=>{document.querySelectorAll(".planner-profile-tab").forEach(n=>{n.classList.remove("bg-primary-container","text-white","font-semibold"),n.classList.add("bg-surface-container","text-outline")}),s.classList.add("bg-primary-container","text-white","font-semibold"),s.classList.remove("bg-surface-container","text-outline"),m(`Filtered schedule for: ${s.innerText.trim()}`,"info")}});const t=document.getElementById("auto-reschedule-btn");t&&(t.onclick=()=>{const{city:s}=d.getCurrentLocation();m(`Autonomous Copilot synchronized schedule with ${s.name}'s diurnal inversion cycle!`,"success")});const e=document.getElementById("sync-cal-btn");e&&(e.onclick=()=>{const{city:s}=d.getCurrentLocation();S({title:`Calendar Sync (${s.name})`,content:`
          <div class="flex flex-col gap-3">
            <p class="text-sm">AirAware AI synchronizes your outdoor events with real-time satellite predictions for ${s.name}.</p>
            <div class="p-3 bg-surface-container rounded-xl flex items-center gap-2.5">
              <span class="material-symbols-outlined text-primary text-xl">event_available</span>
              <div class="text-xs">
                <div class="font-bold text-white">Google Calendar & Outlook Synced</div>
                <div class="text-outline">4 protective shifts published for today</div>
              </div>
            </div>
          </div>
        `,confirmText:"Sync Now",onConfirm:()=>{m("Calendar updated with protective clean air alerts.","success")}})})}function he(){return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full gap-space-xl">
<section class="flex flex-col gap-space-lg">
<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div class="flex flex-col gap-space-xs max-w-2xl">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase text-primary tracking-widest">07 // Collective Action Hub</span>
<span class="w-1 h-1 rounded-full bg-outline"></span>
<span class="font-label-sm text-label-sm uppercase text-outline">Basin Sector 04</span>
</div>
<h1 class="font-headline-lg text-headline-lg text-on-surface">Community / Clean-Air Syndicate &amp; Challenges</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Synchronized neighborhood decarbonization and collective particulate mitigation across Metropolitan District 04.</p>
</div>
<div class="flex flex-wrap items-center gap-space-md">
<button class="inline-flex items-center gap-space-sm px-space-md py-2.5 rounded-xl bg-surface-container-high/80 backdrop-blur-xl text-secondary hover:bg-surface-bright hover:text-on-surface transition-all duration-200 font-label-md text-label-md" id="district-filter-btn">
<span class="material-symbols-outlined text-lg">tune</span>
<span>Filter by District: <span class="text-on-surface" id="active-district-label">All (04)</span></span>
</button>
<button class="inline-flex items-center gap-space-sm px-space-lg py-2.5 rounded-xl bg-primary-container text-on-primary-container shadow-[0_0_20px_rgba(80,70,229,0.45)] hover:shadow-[0_0_28px_rgba(139,124,246,0.65)] transition-all duration-200 font-label-md text-label-md" id="create-pact-btn" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.4) 0px 0px 20px;">
<span class="material-symbols-outlined text-lg">add_circle</span>
<span>Create Neighborhood Pact</span>
</button>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
<div class="relative overflow-hidden rounded-2xl bg-surface-container/70 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase text-outline">Active Syndicate Households</span>
<span class="material-symbols-outlined text-primary text-xl">groups</span>
</div>
<div class="flex items-baseline gap-space-sm">
<span class="font-telemetry-num text-telemetry-num text-on-surface tabular-nums">1,420</span>
<span class="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-container/25 text-primary" style="background-color: rgb(87, 112, 122);">+14%</span>
</div>
<div class="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
<span>This month</span>
<span class="text-secondary">District 04</span>
</div>
</div>
<div class="relative overflow-hidden rounded-2xl bg-surface-container/70 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase text-outline">Collective CO2e Avoided</span>
<span class="material-symbols-outlined text-primary text-xl">co2</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-telemetry-num text-telemetry-num text-on-surface tabular-nums">1,148</span>
<span class="font-title-md text-title-md text-secondary">t</span>
</div>
<div class="flex flex-col gap-1.5">
<div class="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
<div class="h-full rounded-full bg-primary-container w-[76.5%]"></div>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant">76.5% of 1,500t basin goal</span>
</div>
</div>
<div class="relative overflow-hidden rounded-2xl bg-surface-container/70 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase text-outline">Peak Inversion Trips Shifted</span>
<span class="material-symbols-outlined text-primary text-xl">subway</span>
</div>
<div class="flex items-baseline gap-space-sm">
<span class="font-telemetry-num text-telemetry-num text-on-surface tabular-nums">8,940</span>
</div>
<div class="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">
<span>Metro &amp; EV Carpool</span>
<span class="text-primary">Verified</span>
</div>
</div>
<div class="relative overflow-hidden rounded-2xl bg-surface-container/70 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<span class="font-label-sm text-label-sm uppercase text-outline">Weekly Community Goal</span>
<span class="material-symbols-outlined text-primary text-xl">shield_with_heart</span>
</div>
<div class="flex items-baseline gap-space-xs">
<span class="font-telemetry-num text-telemetry-num text-primary tabular-nums">92%</span>
</div>
<div class="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span>On track for Basin Guardian Tier</span>
</div>
</div>
</div>
</section>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
<div class="lg:col-span-8 flex flex-col gap-space-xl">
<section class="flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase text-primary">01 //</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Active Community Challenges</h2>
</div>
<span class="font-label-sm text-label-sm uppercase text-outline">3 Live Protocols</span>
</div>
<div class="flex flex-col gap-space-md">
<article class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-lg hover:bg-surface-container-high/70 transition-colors">
<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md">
<div class="flex flex-col gap-1.5 min-w-0">
<div class="flex items-center gap-space-sm">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/30 text-primary font-label-sm text-label-sm uppercase">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    Active Protocol
                  </span>
<span class="font-label-sm text-label-sm text-outline">4d 12h remaining</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">District 04 Winter Inversion Zero-Idling Pact</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Goal: Eliminate 500 hrs of cold-start vehicle idling near school zones.</p>
</div>
<button class="challenge-toggle-btn shrink-0 inline-flex items-center gap-space-xs px-space-md py-2 rounded-xl bg-primary-container/25 text-primary font-label-md text-label-md hover:bg-primary-container/40 transition-all" data-challenge="1" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(123, 145, 156); border: 1px solid rgba(123, 145, 156, 0.3);">
<span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">check_circle</span>
<span>Active</span>
</button>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface-variant"><strong class="text-on-surface">842</strong> households participating</span>
<span class="text-primary font-semibold tabular-nums">78%</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
<div class="h-full rounded-full bg-primary-container w-[78%] transition-all duration-500" style="background-color: rgb(87, 112, 122);"></div>
</div>
</div>
<div class="flex items-center justify-between pt-1 font-label-sm text-label-sm text-outline">
<span class="inline-flex items-center gap-1.5 text-secondary">
<span class="material-symbols-outlined text-base text-primary">military_tech</span>
                Reward: “Inversion Guardian” badge
              </span>
<span>390 / 500 hrs verified</span>
</div>
</article>
<article class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-lg hover:bg-surface-container-high/70 transition-colors">
<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md">
<div class="flex flex-col gap-1.5 min-w-0">
<div class="flex items-center gap-space-sm">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm uppercase">
                    Transit Shift
                  </span>
<span class="font-label-sm text-label-sm text-outline">1d 18h remaining</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Subterranean Transit Week</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Goal: Shift 3,000 solo car commutes to Metro Line 4 during morning stagnation (07:00–10:00).</p>
</div>
<button class="challenge-toggle-btn shrink-0 inline-flex items-center gap-space-xs px-space-md py-2 rounded-xl bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(80,70,229,0.4)] hover:shadow-[0_0_24px_rgba(139,124,246,0.6)] transition-all font-label-md text-label-md" data-challenge="2" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.4) 0px 0px 16px;">
<span class="material-symbols-outlined text-base">add</span>
<span>Join Challenge</span>
</button>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface-variant"><strong class="text-on-surface">1,120</strong> participants</span>
<span class="text-primary font-semibold tabular-nums">91%</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
<div class="h-full rounded-full bg-primary-container w-[91%] transition-all duration-500" style="background-color: rgb(123, 145, 156);"></div>
</div>
</div>
<div class="flex items-center justify-between pt-1 font-label-sm text-label-sm text-outline">
<span class="inline-flex items-center gap-1.5 text-secondary">
<span class="material-symbols-outlined text-base text-primary">bolt</span>
                +450 pts &amp; Clean Corridor Lead progress
              </span>
<span>2,730 / 3,000 commutes</span>
</div>
</article>
<article class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-lg hover:bg-surface-container-high/70 transition-colors">
<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-space-md">
<div class="flex flex-col gap-1.5 min-w-0">
<div class="flex items-center gap-space-sm">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm uppercase">
                    Indoor Mesh
                  </span>
<span class="font-label-sm text-label-sm text-outline">6d 04h remaining</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">HEPA &amp; Clean Sanctuary Mesh Drive</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Goal: Synchronize smart indoor purifiers for automated pre-ventilation purges during 16:15–18:30 clean-air windows.</p>
</div>
<button class="challenge-toggle-btn shrink-0 inline-flex items-center gap-space-xs px-space-md py-2 rounded-xl bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(80,70,229,0.4)] hover:shadow-[0_0_24px_rgba(139,124,246,0.6)] transition-all font-label-md text-label-md" data-challenge="3" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.4) 0px 0px 16px;">
<span class="material-symbols-outlined text-base">add</span>
<span>Join Challenge</span>
</button>
</div>
<div class="flex flex-col gap-space-xs">
<div class="flex items-center justify-between font-body-sm text-body-sm">
<span class="text-on-surface-variant"><strong class="text-on-surface">415</strong> households</span>
<span class="text-primary font-semibold tabular-nums">64%</span>
</div>
<div class="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
<div class="h-full rounded-full bg-primary-container w-[64%] transition-all duration-500" style="background-color: rgb(87, 112, 122);"></div>
</div>
</div>
<div class="flex items-center justify-between pt-1 font-label-sm text-label-sm text-outline">
<span class="inline-flex items-center gap-1.5 text-secondary">
<span class="material-symbols-outlined text-base text-primary">hub</span>
                Reward: “Mesh Synchronizer” badge
              </span>
<span>415 / 650 nodes</span>
</div>
</article>
</div>
</section>
<section class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-lg shadow-xl">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div class="flex flex-col gap-1">
<span class="font-label-sm text-label-sm uppercase text-primary">02 // Mitigation Attribution</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Collective Sustainable Actions &amp; Neighborhood Goals</h2>
</div>
<span class="font-label-sm text-label-sm text-outline uppercase">District 04 Telemetry</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
<div class="md:col-span-4 flex items-center justify-center">
<div class="relative w-40 h-40 flex items-center justify-center">
<svg class="w-full h-full -rotate-90" viewBox="0 0 120 120">
<circle class="text-surface-container-highest" cx="60" cy="60" fill="none" r="48" stroke="currentColor" stroke-width="12"></circle>
<circle class="text-primary-container" cx="60" cy="60" fill="none" r="48" stroke="currentColor" stroke-dasharray="144.76 301.59" stroke-dashoffset="0" stroke-width="12" style="stroke: rgb(87, 112, 122);"></circle>
<circle class="text-primary" cx="60" cy="60" fill="none" r="48" stroke="currentColor" stroke-dasharray="81.43 301.59" stroke-dashoffset="-144.76" stroke-width="12" style="stroke: rgb(123, 145, 156);"></circle>
<circle class="text-secondary" cx="60" cy="60" fill="none" r="48" stroke="currentColor" stroke-dasharray="45.24 301.59" stroke-dashoffset="-226.19" stroke-width="12"></circle>
<circle class="text-tertiary-container" cx="60" cy="60" fill="none" r="48" stroke="currentColor" stroke-dasharray="30.16 301.59" stroke-dashoffset="-271.43" stroke-width="12"></circle>
</svg>
<div class="absolute inset-0 flex flex-col items-center justify-center text-center">
<span class="font-headline-md text-headline-md text-on-surface tabular-nums">100%</span>
<span class="font-label-sm text-label-sm uppercase text-outline">Verified</span>
</div>
</div>
</div>
<div class="md:col-span-8 flex flex-col gap-space-md">
<div class="w-full h-3 rounded-full bg-surface-container-highest overflow-hidden flex">
<div class="h-full bg-primary-container w-[48%]" title="Transit Shifting 48%" style="background-color: rgb(87, 112, 122);"></div>
<div class="h-full bg-primary w-[27%]" title="EV Carpooling 27%" style="background-color: rgb(123, 145, 156);"></div>
<div class="h-full bg-secondary w-[15%]" title="Smart Building Purge 15%"></div>
<div class="h-full bg-tertiary-container w-[10%]" title="Micro-Mobility 10%"></div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<span class="w-2.5 h-2.5 rounded-full bg-primary-container" style="background-color: rgb(87, 112, 122);"></span>
<span class="font-body-md text-body-md text-on-surface">Transit Shifting</span>
</div>
<span class="font-title-md text-title-md text-on-surface tabular-nums">48%</span>
</div>
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<span class="w-2.5 h-2.5 rounded-full bg-primary" style="background-color: rgb(123, 145, 156);"></span>
<span class="font-body-md text-body-md text-on-surface">EV Carpooling</span>
</div>
<span class="font-title-md text-title-md text-on-surface tabular-nums">27%</span>
</div>
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<span class="w-2.5 h-2.5 rounded-full bg-secondary"></span>
<span class="font-body-md text-body-md text-on-surface">Smart Building Purge</span>
</div>
<span class="font-title-md text-title-md text-on-surface tabular-nums">15%</span>
</div>
<div class="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-sm">
<span class="w-2.5 h-2.5 rounded-full bg-tertiary-container"></span>
<span class="font-body-md text-body-md text-on-surface">Micro-Mobility</span>
</div>
<span class="font-title-md text-title-md text-on-surface tabular-nums">10%</span>
</div>
</div>
</div>
</div>
</section>
<section class="flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<span class="font-label-sm text-label-sm uppercase text-primary">03 //</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Upcoming Environmental Awareness Events</h2>
</div>
<span class="font-label-sm text-label-sm uppercase text-outline">Clean-Window Scheduled</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<article class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-lg">
<div class="flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Expected AQI 28 (Optimum)
                </span>
<span class="font-label-sm text-label-sm text-outline">Sat • 16:30</span>
</div>
<h3 class="font-title-md text-title-md text-on-surface">Sentinel-5P &amp; Local Sensor Calibration Workshop</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
<span class="material-symbols-outlined text-base text-primary">location_on</span>
                District 04 Hub • Clean Window
              </p>
</div>
<button class="rsvp-btn w-full py-2 rounded-xl bg-surface-container-high text-secondary hover:bg-primary-container hover:text-on-primary-container transition-all font-label-md text-label-md">
              RSVP to Workshop
            </button>
</article>
<article class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col justify-between gap-space-md shadow-lg">
<div class="flex flex-col gap-space-sm">
<div class="flex items-center justify-between">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">
<span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Expected AQI 42 (Good)
                </span>
<span class="font-label-sm text-label-sm text-outline">Sun • 17:00</span>
</div>
<h3 class="font-title-md text-title-md text-on-surface">North Ridge Botanical Reserve Clean-Air Walk</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5">
<span class="material-symbols-outlined text-base text-primary">location_on</span>
                North Ridge Trailhead • Sector 04
              </p>
</div>
<button class="rsvp-btn w-full py-2 rounded-xl bg-surface-container-high text-secondary hover:bg-primary-container hover:text-on-primary-container transition-all font-label-md text-label-md">
              RSVP to Walk
            </button>
</article>
</div>
</section>
</div>
<aside class="lg:col-span-4 flex flex-col gap-space-xl" style="background: rgba(15, 23, 34, 0.65); backdrop-filter: blur(16px) saturate(180%); border-right: 1px solid rgba(255, 255, 255, 0.08); box-shadow: rgba(255, 255, 255, 0.05) -1px 0px 0px 0px inset, rgba(0, 0, 0, 0.35) 0px 0px 40px;">
<section class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<div class="flex flex-col gap-0.5">
<span class="font-label-sm text-label-sm uppercase text-primary">04 // Verified Rankings</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface">District 04 Leaderboard</h2>
</div>
<span class="material-symbols-outlined text-primary text-2xl">leaderboard</span>
</div>
<div class="flex flex-col gap-space-sm">
<div class="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-md min-w-0">
<span class="font-title-md text-title-md text-primary w-6 tabular-nums">#1</span>
<div class="flex flex-col min-w-0">
<span class="font-body-md text-body-md font-semibold text-on-surface truncate">Riverside Block A</span>
<span class="font-label-sm text-label-sm text-outline">42 Households</span>
</div>
</div>
<span class="font-label-md text-label-md text-on-surface tabular-nums shrink-0">14,280 pts</span>
</div>
<div class="flex items-center justify-between p-space-md rounded-xl bg-primary-container/25 shadow-[0_0_20px_rgba(80,70,229,0.2)]" style="background-color: rgba(87, 112, 122, 0.2); border: 1px solid rgba(123, 145, 156, 0.35); box-shadow: rgba(87, 112, 122, 0.25) 0px 0px 20px;">
<div class="flex items-center gap-space-md min-w-0">
<span class="font-title-md text-title-md text-primary w-6 tabular-nums" style="color: rgb(123, 145, 156);">#2</span>
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-1.5">
<span class="font-body-md text-body-md font-semibold text-on-surface truncate">Dr. Elena Vance &amp; Household</span>
</div>
<span class="font-label-sm text-label-sm text-primary uppercase" style="color: rgb(123, 145, 156);">You • Station 04</span>
</div>
</div>
<span class="font-label-md text-label-md text-primary tabular-nums shrink-0" style="color: rgb(222, 220, 220); font-weight: 600;">12,940 pts</span>
</div>
<div class="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-md min-w-0">
<span class="font-title-md text-title-md text-outline w-6 tabular-nums">#3</span>
<div class="flex flex-col min-w-0">
<span class="font-body-md text-body-md font-semibold text-on-surface truncate">North Hill Collective</span>
<span class="font-label-sm text-label-sm text-outline">28 Households</span>
</div>
</div>
<span class="font-label-md text-label-md text-on-surface-variant tabular-nums shrink-0">11,850 pts</span>
</div>
<div class="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-md min-w-0">
<span class="font-title-md text-title-md text-outline w-6 tabular-nums">#4</span>
<div class="flex flex-col min-w-0">
<span class="font-body-md text-body-md font-semibold text-on-surface truncate">Tech Corridor Lofts</span>
<span class="font-label-sm text-label-sm text-outline">64 Units</span>
</div>
</div>
<span class="font-label-md text-label-md text-on-surface-variant tabular-nums shrink-0">10,420 pts</span>
</div>
<div class="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low">
<div class="flex items-center gap-space-md min-w-0">
<span class="font-title-md text-title-md text-outline w-6 tabular-nums">#5</span>
<div class="flex flex-col min-w-0">
<span class="font-body-md text-body-md font-semibold text-on-surface truncate">St. Jude School Pod</span>
<span class="font-label-sm text-label-sm text-outline">19 Families</span>
</div>
</div>
<span class="font-label-md text-label-md text-on-surface-variant tabular-nums shrink-0">9,890 pts</span>
</div>
</div>
</section>
<section class="rounded-2xl bg-surface-container/80 backdrop-blur-xl p-space-lg flex flex-col gap-space-md shadow-xl">
<div class="flex items-center justify-between">
<div class="flex flex-col gap-0.5">
<span class="font-label-sm text-label-sm uppercase text-primary">05 // Credentials</span>
<h2 class="font-headline-sm text-headline-sm text-on-surface">Achievements &amp; Merit Badges</h2>
</div>
<span class="font-label-sm text-label-sm text-outline">2 / 4 Unlocked</span>
</div>
<div class="grid grid-cols-2 gap-space-md">
<div class="p-space-md rounded-xl bg-primary-container/20 flex flex-col items-center text-center gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-primary-container/30 flex items-center justify-center text-primary">
<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
<polygon points="12 2 20 7 20 17 12 22 4 17 4 7"></polygon>
<circle cx="12" cy="12" fill="currentColor" r="3"></circle>
</svg>
</div>
<div class="flex flex-col gap-0.5">
<span class="font-label-md text-label-md text-on-surface">Basin Guardian</span>
<span class="font-label-sm text-label-sm text-primary uppercase">Unlocked</span>
</div>
</div>
<div class="p-space-md rounded-xl bg-primary-container/20 flex flex-col items-center text-center gap-space-sm">
<div class="w-12 h-12 rounded-xl bg-primary-container/30 flex items-center justify-center text-primary">
<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="9"></circle>
<path d="M12 7v5l3 3"></path>
</svg>
</div>
<div class="flex flex-col gap-0.5">
<span class="font-label-md text-label-md text-on-surface">Zero-Idling Pioneer</span>
<span class="font-label-sm text-label-sm text-primary uppercase">Unlocked</span>
</div>
</div>
<div class="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-space-sm opacity-80">
<div class="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-outline">
<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
<path d="M4 17L10 11L14 15L20 9"></path>
<polyline points="15 9 20 9 20 14"></polyline>
</svg>
</div>
<div class="flex flex-col gap-0.5 w-full">
<span class="font-label-md text-label-md text-on-surface-variant">Clean Corridor Lead</span>
<span class="font-label-sm text-label-sm text-outline">82% Progress</span>
</div>
</div>
<div class="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-space-sm opacity-80">
<div class="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-outline">
<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
<rect height="6" rx="1" width="6" x="4" y="4"></rect>
<rect height="6" rx="1" width="6" x="14" y="14"></rect>
<path d="M10 7h4v10h0"></path>
</svg>
</div>
<div class="flex flex-col gap-0.5 w-full">
<span class="font-label-md text-label-md text-on-surface-variant">Mesh Synchronizer</span>
<span class="font-label-sm text-label-sm text-outline">64% Progress</span>
</div>
</div>
</div>
</section>
</aside>
</div>
</div>

    </div>
  `}function we(){document.querySelectorAll("button").forEach(t=>{const e=t.innerText.trim();(e.includes("Join Challenge")||e.includes("Active"))&&(t.onclick=()=>{t.innerText.includes("Active")?(t.innerHTML='<span class="material-symbols-outlined text-sm">add</span> Join Challenge',t.classList.remove("bg-emerald-500/20","text-emerald-400"),m("Left community challenge.","info")):(t.innerHTML='<span class="material-symbols-outlined text-sm">check_circle</span> Active',t.classList.add("bg-emerald-500/20","text-emerald-400"),m("Successfully joined challenge! Your actions now count towards District 04 milestones.","success"))}),e.includes("Create Neighborhood Pact")&&(t.onclick=()=>{S({title:"Establish Clean-Air Syndicate Pact",content:`
            <div class="flex flex-col gap-3">
              <label class="text-xs font-semibold uppercase text-outline">Pact Title</label>
              <input type="text" placeholder="e.g. River District Clean Commute Pledge" class="w-full bg-surface-container p-2.5 rounded-lg border border-outline-variant/40 text-sm text-white" />
            </div>
          `,confirmText:"Launch Pact",onConfirm:()=>{m("New community pact published to District 04 Syndicate!","success")}})}),e.includes("RSVP")&&(t.onclick=()=>{t.innerText="RSVP Confirmed",t.classList.add("bg-primary-container","text-white"),m("RSVP confirmed! Added to your schedule with air-quality weather sync.","success")})})}j.register(...W);let O=null;function ke(){return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      <div class="flex flex-col w-full">
<!-- Top Command & Action Bar -->
<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md mb-space-lg">
<div class="flex flex-col gap-1 max-w-3xl">
<div class="inline-flex items-center gap-2 px-space-sm py-0.5 rounded-full bg-surface-container-high/70 w-fit mb-1 shadow-sm">
<span class="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
<span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Verified Mitigation Epoch • Block #904-B</span>
</div>
<h1 class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight flex items-center gap-space-sm">
        My Impact <span class="text-outline font-light">/</span> <span class="text-primary font-headline-md text-headline-md tracking-normal">Atmospheric Mitigation Ledger</span>
</h1>
<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
        Verifiable environmental accounting, avoided particulate inhalation, and community-synchronized decarbonization metrics for <span class="text-on-surface font-medium">Dr. Elena Vance &amp; Household</span>.
      </p>
</div>
<!-- Controls & Actions -->
<div class="flex flex-wrap items-center gap-space-sm">
<!-- Time Range Pills -->
<div class="flex items-center p-1 bg-surface-container-low rounded-xl shadow-inner">
<button class="px-space-md py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all duration-150">This Week</button>
<button class="px-space-md py-1.5 rounded-lg font-label-md text-label-md bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(80,70,229,0.4)] transition-all duration-150" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.4) 0px 0px 16px;">Monthly Ledger</button>
<button class="px-space-md py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all duration-150">Year-to-Date</button>
<button class="px-space-md py-1.5 rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all duration-150">Lifetime</button>
</div>
<!-- Action Buttons -->
<button class="px-space-md py-2 rounded-xl bg-surface-container-high hover:bg-surface-bright text-secondary font-label-md text-label-md flex items-center gap-1.5 transition-colors shadow-sm" onclick="document.getElementById('methodology-dialog').showModal()">
<span class="material-symbols-outlined text-base">science</span>
        Methodology &amp; Model
      </button>
<button class="px-space-lg py-2 rounded-xl bg-primary-container hover:bg-inverse-primary text-on-primary-container font-label-md text-label-md flex items-center gap-2 shadow-[0_0_24px_rgba(80,70,229,0.35)] transition-all transform active:scale-95" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.35) 0px 0px 24px;">
<span class="material-symbols-outlined text-lg">verified_user</span>
        Export Certified Statement
      </button>
</div>
</div>
<!-- Primary KPI Telemetry Ribbon (4 Pillars) -->
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter mb-space-xl">
<!-- KPI 1: Avoided CO2e -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.35)] group hover:bg-surface-container-high/60 transition-all duration-300">
<div class="absolute -right-6 -top-6 w-28 h-28 bg-primary-container/20 rounded-full blur-2xl group-hover:bg-primary-container/30 transition-all"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-primary">cloud_done</span>
            Avoided Carbon Mass
          </span>
<span class="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-semibold">Verified</span>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">48.2</span>
<span class="font-body-md text-body-md text-primary font-semibold">kg CO₂e</span>
</div>
<div class="flex items-center gap-1.5 font-label-md text-label-md text-primary mb-3">
<span class="material-symbols-outlined text-sm">trending_up</span>
<span>↑ 22% higher than metro baseline</span>
</div>
</div>
<div class="pt-3 bg-surface-container-lowest/40 -mx-space-lg -mb-space-lg px-space-lg pb-space-md rounded-b-2xl">
<div class="flex justify-between items-center text-outline font-label-sm text-label-sm mb-1.5">
<span>Combustion Transit Equivalence</span>
<span class="text-on-surface font-medium">198 km avoided</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
<div class="bg-gradient-to-r from-secondary-container to-primary h-1.5 rounded-full w-[78%]"></div>
</div>
</div>
</div>
<!-- KPI 2: PM2.5 Inhalation Avoided -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.35)] group hover:bg-surface-container-high/60 transition-all duration-300">
<div class="absolute -right-6 -top-6 w-28 h-28 bg-secondary/15 rounded-full blur-2xl group-hover:bg-secondary/25 transition-all"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-secondary">pulmonology</span>
            Pulmonary Load Spared
          </span>
<span class="px-2 py-0.5 rounded-full bg-secondary-container/40 text-secondary-fixed font-label-sm text-label-sm font-semibold">Acute Defense</span>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">1.42</span>
<span class="font-body-md text-body-md text-secondary font-semibold">mg PM2.5</span>
</div>
<div class="flex items-center gap-1.5 font-label-md text-label-md text-tertiary mb-3">
<span class="material-symbols-outlined text-sm">shield</span>
<span>-74.6% personal bronchial exposure</span>
</div>
</div>
<div class="pt-3 bg-surface-container-lowest/40 -mx-space-lg -mb-space-lg px-space-lg pb-space-md rounded-b-2xl">
<div class="flex justify-between items-center text-outline font-label-sm text-label-sm mb-1.5">
<span>Comparative Exposure Averted</span>
<span class="text-secondary font-medium">≈ 41.2 toxic cig equiv.</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
<div class="bg-gradient-to-r from-secondary to-primary-container h-1.5 rounded-full w-[84%]"></div>
</div>
</div>
</div>
<!-- KPI 3: Commute Mode Share -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.35)] group hover:bg-surface-container-high/60 transition-all duration-300">
<div class="absolute -right-6 -top-6 w-28 h-28 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-primary">directions_subway</span>
            Sustainable Transit Index
          </span>
<span class="px-2 py-0.5 rounded-full bg-surface-bright text-on-surface font-label-sm text-label-sm font-semibold">+18.2% QoQ</span>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">84.5</span>
<span class="font-body-md text-body-md text-primary font-semibold">% Mode Share</span>
</div>
<div class="flex items-center gap-1 font-label-sm text-label-sm text-outline mb-3 truncate">
<span>Metro (52%)</span> • <span>Walk (24%)</span> • <span>EV (8.5%)</span>
</div>
</div>
<div class="pt-3 bg-surface-container-lowest/40 -mx-space-lg -mb-space-lg px-space-lg pb-space-md rounded-b-2xl">
<div class="flex justify-between items-center text-outline font-label-sm text-label-sm mb-1.5">
<span>Non-Emission Trajectory</span>
<span class="text-on-surface font-medium">Target: 90%</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-1.5 flex overflow-hidden">
<div class="bg-primary h-1.5 w-[52%]"></div>
<div class="bg-secondary h-1.5 w-[24%]"></div>
<div class="bg-tertiary-container h-1.5 w-[8.5%]"></div>
<div class="bg-outline-variant h-1.5 w-[15.5%]"></div>
</div>
</div>
</div>
<!-- KPI 4: Sanctuary Energy & Scrubbing -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.35)] group hover:bg-surface-container-high/60 transition-all duration-300">
<div class="absolute -right-6 -top-6 w-28 h-28 bg-primary-container/20 rounded-full blur-2xl group-hover:bg-primary-container/30 transition-all"></div>
<div>
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline flex items-center gap-1">
<span class="material-symbols-outlined text-sm text-primary">hvac</span>
            Sanctuary Filtration
          </span>
<span class="px-2 py-0.5 rounded-full bg-primary-container/30 text-on-primary-container font-label-sm text-label-sm font-semibold">Adaptive Mesh</span>
</div>
<div class="flex items-baseline gap-2 mb-1">
<span class="font-telemetry-num text-telemetry-num text-on-surface font-extrabold tracking-tight">91.8</span>
<span class="font-body-md text-body-md text-primary font-semibold">% Optimal</span>
</div>
<div class="flex items-center gap-1.5 font-label-md text-label-md text-primary mb-3">
<span class="material-symbols-outlined text-sm">bolt</span>
<span>142 kWh grid energy conserved</span>
</div>
</div>
<div class="pt-3 bg-surface-container-lowest/40 -mx-space-lg -mb-space-lg px-space-lg pb-space-md rounded-b-2xl">
<div class="flex justify-between items-center text-outline font-label-sm text-label-sm mb-1.5">
<span>Predictive Clean-Air Throttle</span>
<span class="text-on-surface font-medium">9.8 hrs/wk free flush</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
<div class="bg-gradient-to-r from-primary to-primary-fixed h-1.5 rounded-full w-[91.8%]"></div>
</div>
</div>
</div>
</div>
<!-- Primary Interactive Split Section -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-space-xl items-start">
<!-- LEFT COLUMN: Main Chart & Activity Ledger (8 of 12 cols) -->
<div class="lg:col-span-8 flex flex-col gap-space-lg">
<!-- Chart Card -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] flex flex-col">
<!-- Chart Header -->
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-md">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Synergy Telemetry Matrix</span>
<h2 class="font-headline-sm text-headline-sm font-bold text-on-surface flex items-center gap-2">
              Decarbonization &amp; Clean-Air Synergy Curve
              <span class="material-symbols-outlined text-primary text-base cursor-help" title="Correlates transit carbon reductions with avoided particulate deposition">info</span>
</h2>
</div>
<!-- Series Selector Toggles -->
<div class="flex flex-wrap items-center gap-1.5 bg-surface-container-low p-1 rounded-xl">
<button class="px-space-sm py-1 rounded-lg font-label-sm text-label-sm font-semibold bg-primary-container text-on-primary-container flex items-center gap-1 shadow-sm" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220);">
<span class="w-2 h-2 rounded-full bg-primary" style="background-color: rgb(152, 157, 170);"></span>
              CO₂ Avoided (kg)
            </button>
<button class="px-space-sm py-1 rounded-lg font-label-sm text-label-sm font-medium text-on-surface-variant hover:text-on-surface flex items-center gap-1" style="background-color: rgb(87, 112, 122); color: rgb(222, 220, 220); box-shadow: rgba(87, 112, 122, 0.4) 0px 0px 16px;">
<span class="w-2 h-2 rounded-full bg-secondary"></span>
              PM2.5 Spared (µg)
            </button>
<button class="px-space-sm py-1 rounded-lg font-label-sm text-label-sm font-medium text-on-surface-variant hover:text-on-surface flex items-center gap-1">
<span class="w-2 h-2 rounded-full bg-outline"></span>
              Active Transit (km)
            </button>
</div>
</div>
<!-- Annotation Callout Badge -->
<div class="mb-space-md p-space-sm px-space-md rounded-xl bg-surface-container-high/60 flex items-center justify-between text-on-surface">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-secondary text-lg">flag_circle</span>
<span class="font-body-sm text-body-sm"><strong class="text-primary">Peak Vector:</strong> Thursday Metro Corridor Re-route averted peak ambient thermal smog layer.</span>
</div>
<span class="font-label-sm text-label-sm text-secondary px-2 py-0.5 rounded-full bg-secondary-container/30 font-semibold">+12.4 kg CO₂e / 380µg PM2.5</span>
</div>
<!-- Vector Multi-layered Telemetry Chart (SVG) -->
<div class="relative w-full h-72 sm:h-80 overflow-hidden rounded-xl bg-surface-container-lowest/60 p-space-sm flex flex-col justify-end">
<svg class="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 700 240"><defs><linearGradient id="co2Grad" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#57707A" stop-opacity="0.45"></stop><stop offset="100%" stop-color="#57707A" stop-opacity="0.0"></stop></linearGradient><linearGradient id="pmGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#7B919C" stop-opacity="0.3"></stop><stop offset="100%" stop-color="#7B919C" stop-opacity="0.0"></stop></linearGradient><filter height="140%" id="glow" width="140%" x="-20%" y="-20%"><feGaussianBlur result="blur" stdDeviation="3"></feGaussianBlur><feComposite in="SourceGraphic" in2="blur" operator="over"></feComposite></filter></defs><line stroke="#313441" stroke-dasharray="4 4" stroke-opacity="0.4" x1="0" x2="700" y1="40" y2="40"></line><line stroke="#313441" stroke-dasharray="4 4" stroke-opacity="0.4" x1="0" x2="700" y1="90" y2="90"></line><line stroke="#313441" stroke-dasharray="4 4" stroke-opacity="0.4" x1="0" x2="700" y1="140" y2="140"></line><line stroke="#313441" stroke-dasharray="4 4" stroke-opacity="0.4" x1="0" x2="700" y1="190" y2="190"></line><path d="M 40 180 Q 140 150 240 140 T 440 45 T 560 110 T 660 80 L 660 210 L 40 210 Z" fill="url(#co2Grad)"></path><path d="M 40 195 Q 140 180 240 160 T 440 70 T 560 140 T 660 120 L 660 210 L 40 210 Z" fill="url(#pmGrad)"></path><path d="M 40 180 Q 140 150 240 140 T 440 45 T 560 110 T 660 80" filter="url(#glow)" stroke="#989DAA" stroke-linecap="round" stroke-width="3"></path><path d="M 40 195 Q 140 180 240 160 T 440 70 T 560 140 T 660 120" stroke="#7B919C" stroke-dasharray="3 3" stroke-linecap="round" stroke-width="2"></path><line stroke="#57707A" stroke-dasharray="2 2" stroke-opacity="0.8" stroke-width="1.5" x1="440" x2="440" y1="45" y2="210"></line><circle cx="440" cy="45" fill="#57707A" filter="url(#glow)" r="6" stroke="#DEDCDC" stroke-width="2"></circle><circle cx="40" cy="180" fill="#989DAA" r="3.5"></circle><circle cx="140" cy="155" fill="#989DAA" r="3.5"></circle><circle cx="240" cy="140" fill="#989DAA" r="3.5"></circle><circle cx="340" cy="100" fill="#989DAA" r="3.5"></circle><circle cx="560" cy="110" fill="#989DAA" r="3.5"></circle><circle cx="660" cy="80" fill="#989DAA" r="3.5"></circle></svg>
<!-- Day Labels Axis -->
<div class="flex justify-between items-center px-6 pt-2 text-outline font-label-sm text-label-sm border-t border-outline-variant/30">
<span>Mon (4.1kg)</span>
<span>Tue (5.8kg)</span>
<span>Wed (6.2kg)</span>
<span class="text-primary font-bold">Thu (+12.4kg ★)</span>
<span>Fri (7.1kg)</span>
<span>Sat (5.9kg)</span>
<span>Sun (6.7kg)</span>
</div>
</div>
<div class="flex items-center justify-between mt-space-md text-outline font-body-sm text-body-sm">
<div class="flex items-center gap-4">
<span class="flex items-center gap-1.5"><span class="w-3 h-0.5 bg-primary"></span> Measured Carbon Abatement</span>
<span class="flex items-center gap-1.5"><span class="w-3 h-0.5 bg-secondary border-dashed"></span> Estimated PM2.5 Microgram Shield</span>
</div>
<span class="font-label-sm text-label-sm text-outline">Synchronized with Copernicus Sat Sentinel-5P</span>
</div>
</div>
<!-- Weekly Sustainable Action Ledger -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
<div class="flex items-center justify-between mb-space-md">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Granular Execution History</span>
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Weekly Sustainable Action Ledger</h3>
</div>
<span class="px-space-sm py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-secondary font-medium">4 Verified Events Logged</span>
</div>
<div class="flex flex-col gap-space-sm">
<!-- Ledger Item 1 -->
<div class="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high/70 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div class="flex items-start gap-space-md">
<div class="w-10 h-10 rounded-xl bg-primary-container/30 text-primary flex items-center justify-center shrink-0 mt-0.5" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(152, 157, 170);">
<span class="material-symbols-outlined">subway</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-2">
<span class="font-title-md text-title-md font-semibold text-on-surface">Subterranean Metro Line 4 Routine</span>
<span class="px-2 py-0.2 rounded-full bg-primary/20 text-primary font-label-sm text-label-sm" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">Elena Vance</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Substituted 14 km solo ICE vehicle driving along Highway 101 heavy-congestion corridor during peak morning commute.
                </p>
<div class="flex flex-wrap items-center gap-2 mt-2">
<span class="px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">-3.8 kg CO₂e</span>
<span class="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">-84 µg PM2.5 Inhaled</span>
<span class="inline-flex items-center gap-1 font-label-sm text-label-sm text-outline">
<span class="material-symbols-outlined text-xs text-primary" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">done_all</span>
                    Confirmed GPS &amp; Metro Transit Mesh Sync
                  </span>
</div>
</div>
</div>
<div class="text-right shrink-0">
<span class="font-label-sm text-label-sm text-outline block">Today, 08:42 AM</span>
<span class="font-label-sm text-label-sm text-primary font-semibold" style="color: rgb(123, 145, 156);">Ledger Hash: #4F12-A</span>
</div>
</div>
<!-- Ledger Item 2 -->
<div class="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high/70 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div class="flex items-start gap-space-md">
<div class="w-10 h-10 rounded-xl bg-secondary-container/30 text-secondary flex items-center justify-center shrink-0 mt-0.5" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(123, 145, 156);">
<span class="material-symbols-outlined">mode_fan</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-2">
<span class="font-title-md text-title-md font-semibold text-on-surface">Synchronized Building Pre-Ventilation Purge</span>
<span class="px-2 py-0.2 rounded-full bg-secondary-container/30 text-secondary font-label-sm text-label-sm" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(123, 145, 156);">Automated Sanctuary</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Flushed indoor CO₂ using natural clean atmospheric window (16:15–18:30), shutting off secondary electric compressors.
                </p>
<div class="flex flex-wrap items-center gap-2 mt-2">
<span class="px-2.5 py-0.5 rounded-full bg-primary-container/40 text-on-primary-container font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">-2.4 kWh Grid Energy</span>
<span class="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-primary font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(123, 145, 156);">Sanctuary Score +6 pts</span>
<span class="inline-flex items-center gap-1 font-label-sm text-label-sm text-outline">
<span class="material-symbols-outlined text-xs text-primary" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">sensors</span>
                    Automated Home IoT Array Trigger
                  </span>
</div>
</div>
</div>
<div class="text-right shrink-0">
<span class="font-label-sm text-label-sm text-outline block">Yesterday, 16:15 PM</span>
<span class="font-label-sm text-label-sm text-primary font-semibold" style="color: rgb(123, 145, 156);">Ledger Hash: #8E09-C</span>
</div>
</div>
<!-- Ledger Item 3 -->
<div class="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high/70 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div class="flex items-start gap-space-md">
<div class="w-10 h-10 rounded-xl bg-primary-container/30 text-primary flex items-center justify-center shrink-0 mt-0.5" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(152, 157, 170);">
<span class="material-symbols-outlined">electric_car</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-2">
<span class="font-title-md text-title-md font-semibold text-on-surface">Carpooling EV School Transit</span>
<span class="px-2 py-0.2 rounded-full bg-primary/20 text-primary font-label-sm text-label-sm" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">Leo Vance (Carpool)</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Consolidated 3 neighborhood households into 1 zero-emission vehicle morning run to St. Jude Elementary.
                </p>
<div class="flex flex-wrap items-center gap-2 mt-2">
<span class="px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">-5.1 kg CO₂e</span>
<span class="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">Mitigated School-Gate Hotspot</span>
</div>
</div>
</div>
<div class="text-right shrink-0">
<span class="font-label-sm text-label-sm text-outline block">Thu, Oct 24, 07:50 AM</span>
<span class="font-label-sm text-label-sm text-primary font-semibold" style="color: rgb(123, 145, 156);">Ledger Hash: #2B77-F</span>
</div>
</div>
<!-- Ledger Item 4 -->
<div class="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high/70 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div class="flex items-start gap-space-md">
<div class="w-10 h-10 rounded-xl bg-secondary-container/30 text-secondary flex items-center justify-center shrink-0 mt-0.5" style="background-color: rgba(87, 112, 122, 0.25); color: rgb(123, 145, 156);">
<span class="material-symbols-outlined">pedal_bike</span>
</div>
<div class="flex flex-col">
<div class="flex items-center gap-2">
<span class="font-title-md text-title-md font-semibold text-on-surface">Local Micro-Mobility &amp; Errand Route</span>
<span class="px-2 py-0.2 rounded-full bg-primary/20 text-primary font-label-sm text-label-sm" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">Dr. Elena Vance</span>
</div>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Cargo e-bike grocery circuit replacing commercial delivery diesel van run during afternoon optimum wind dispersion window.
                </p>
<div class="flex flex-wrap items-center gap-2 mt-2">
<span class="px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.3); color: rgb(222, 220, 220);">-1.9 kg CO₂e</span>
<span class="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-secondary font-label-sm text-label-sm font-semibold" style="background-color: rgba(87, 112, 122, 0.2); color: rgb(152, 157, 170);">Zero Inhalation Surcharge</span>
</div>
</div>
</div>
<div class="text-right shrink-0">
<span class="font-label-sm text-label-sm text-outline block">Wed, Oct 23, 17:10 PM</span>
<span class="font-label-sm text-label-sm text-primary font-semibold" style="color: rgb(123, 145, 156);">Ledger Hash: #11C9-E</span>
</div>
</div>
</div>
</div>
</div>
<!-- RIGHT COLUMN: Goals, Methodology & Syndicate Impact (4 of 12 cols) -->
<div class="lg:col-span-4 flex flex-col gap-space-lg">
<!-- Household Personal Goals & Milestones -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] flex flex-col">
<div class="flex items-center justify-between mb-space-md">
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Tier Progression</span>
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Household Milestone</h3>
</div>
<span class="material-symbols-outlined text-primary text-2xl">workspace_premium</span>
</div>
<!-- Circular Dial & Level -->
<div class="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl mb-space-md">
<div class="relative w-24 h-24 shrink-0 flex items-center justify-center">
<svg class="w-full h-full -rotate-90" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="40" stroke="#313441" stroke-width="8"></circle>
<circle cx="50" cy="50" fill="none" r="40" stroke="#7B919C" stroke-dasharray="251.2" stroke-dashoffset="45.2" stroke-linecap="round" stroke-width="8"></circle>
</svg>
<div class="absolute flex flex-col items-center justify-center">
<span class="font-headline-sm text-headline-sm font-extrabold text-on-surface">82%</span>
<span class="font-label-sm text-label-sm text-outline uppercase text-[9px]">Pace</span>
</div>
</div>
<div class="flex flex-col">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">Active Accreditation</span>
<h4 class="font-title-md text-title-md font-bold text-on-surface leading-snug">Clean-Air Steward Level 4</h4>
<span class="font-body-sm text-body-sm text-outline mt-0.5">205 / 250 kg CO₂e threshold to Level 5 (Basin Guardian)</span>
</div>
</div>
<!-- Earned Accreditations / Badges -->
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline mb-2">Decorations of Merit</span>
<div class="grid grid-cols-3 gap-2">
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex flex-col items-center text-center gap-1">
<div class="w-9 h-9 rounded-lg bg-primary-container/30 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">filter_drama</span>
</div>
<span class="font-label-sm text-label-sm font-medium text-on-surface leading-tight">Inversion Pilot</span>
</div>
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex flex-col items-center text-center gap-1">
<div class="w-9 h-9 rounded-lg bg-secondary-container/40 text-secondary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">train</span>
</div>
<span class="font-label-sm text-label-sm font-medium text-on-surface leading-tight">Sub-Transit Pro</span>
</div>
<div class="p-space-sm rounded-xl bg-surface-container-high/60 flex flex-col items-center text-center gap-1">
<div class="w-9 h-9 rounded-lg bg-primary-container/30 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-lg">home_pin</span>
</div>
<span class="font-label-sm text-label-sm font-medium text-on-surface leading-tight">Sanctuary Master</span>
</div>
</div>
</div>
<!-- District & Community Multiplier Impact -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] relative overflow-hidden flex flex-col">
<div class="flex items-center justify-between mb-space-sm">
<span class="font-label-sm text-label-sm uppercase tracking-wider text-outline">Network Multiplier</span>
<span class="flex items-center gap-1 text-primary font-label-sm text-label-sm">
<span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Sync Active
          </span>
</div>
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface mb-2">District 04 Clean Air Syndicate</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-space-md leading-relaxed">
          Your household contributed <strong class="text-secondary font-bold">4.2%</strong> of Station 04’s monthly basin reduction goal. 1,420 households are collectively mitigating ambient smog during nocturnal thermal trapping events.
        </p>
<!-- Progress Bar for District -->
<div class="bg-surface-container-low p-space-md rounded-xl mb-space-md">
<div class="flex justify-between items-center text-outline font-label-sm text-label-sm mb-2">
<span>District 04 Basin Target</span>
<span class="text-on-surface font-semibold">1,148 / 1,500 Tonnes CO₂e</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
<div class="bg-gradient-to-r from-primary-container via-primary to-secondary h-2 rounded-full w-[76.5%]"></div>
</div>
<span class="text-outline font-label-sm text-label-sm mt-1.5 block">76.5% reached with 7 days remaining in billing epoch</span>
</div>
<a class="inline-flex items-center justify-between px-space-md py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright text-primary font-label-md text-label-md transition-colors group" href="#">
<span>Explore Syndicate Challenges</span>
<span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
<!-- Scientific Transparency Box -->
<div class="p-space-lg rounded-2xl bg-surface-container/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] flex flex-col">
<div class="flex items-center gap-2 mb-space-sm text-secondary">
<span class="material-symbols-outlined text-lg">account_tree</span>
<h4 class="font-title-md text-title-md font-bold text-on-surface">Scientific Foundation</h4>
</div>
<div class="space-y-space-xs text-on-surface-variant font-body-sm text-body-sm leading-relaxed mb-space-md">
<p>
            • <strong class="text-on-surface">Emissions Baseline:</strong> Modeled using the EPA MOVES3 motor vehicle emission simulator at 0.404 kg CO₂ per vehicle-mile for Class 1 passenger ICE vehicles.
          </p>
<p>
            • <strong class="text-on-surface">Pulmonary Deposition:</strong> Standardized on the ICRP Human Respiratory Tract Model with baseline adult ventilation volumes (12 L/min resting, 42 L/min active transit).
          </p>
</div>
<div class="p-space-sm px-space-md rounded-xl bg-surface-container-lowest text-outline font-label-sm text-label-sm leading-normal">
          Reductions are validated against regional orbital satellite arrays and hyper-local micro-station sensor mesh nodes.
        </div>
</div>
</div>
</div>
<!-- Transparent Methodology Dialog / Modal -->
<dialog class="backdrop:bg-surface-container-lowest/80 backdrop:backdrop-blur-md bg-surface-container p-0 rounded-2xl max-w-2xl w-full text-on-surface border-0 shadow-2xl" id="methodology-dialog">
<div class="p-space-xl flex flex-col gap-space-md">
<div class="flex items-center justify-between pb-space-sm border-b border-outline-variant/30">
<div class="flex items-center gap-space-sm">
<div class="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
<span class="material-symbols-outlined text-lg">science</span>
</div>
<h3 class="font-headline-sm text-headline-sm font-bold text-on-surface">Mitigation Model &amp; Math Assumptions</h3>
</div>
<button class="p-1 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors" onclick="document.getElementById('methodology-dialog').close()">
<span class="material-symbols-outlined text-xl">close</span>
</button>
</div>
<div class="space-y-space-md font-body-md text-body-md text-on-surface-variant">
<div>
<h5 class="font-title-md text-title-md font-semibold text-primary mb-1">1. Avoided Combustion Engine Emissions</h5>
<p class="font-body-sm text-body-sm">
            We compute passenger vehicle emissions avoided by multiplying telemetry-verified non-motorized or electrified travel distance by the localized fleet-average emissions factor (EPA MOVES3 model). For the Metro District, the current standard factor is <strong>404 grams CO₂ equivalent per passenger-vehicle mile</strong>.
          </p>
</div>
<div>
<h5 class="font-title-md text-title-md font-semibold text-secondary mb-1">2. Acute Inhalation Reduction Modeling</h5>
<p class="font-body-sm text-body-sm">
            Personal lung exposure delta is calculated using ambient concentration data from Station 04 and satellite aerosol optical depth (AOD) sensors. The respiratory formula integrates instantaneous ventilation rate:
            <code class="block my-2 p-2 bg-surface-container-lowest rounded-lg font-mono text-xs text-primary">
              Avoided Mass (µg) = ∫ (C_ambient_hotspot - C_route_actual) × V_e dt
            </code>
            Where <code class="text-secondary font-mono">V_e</code> varies from 12 L/min (passive/subterranean) to 45 L/min (strenuous cycling).
          </p>
</div>
<div>
<h5 class="font-title-md text-title-md font-semibold text-tertiary mb-1">3. Sanctuary Smart Throttling</h5>
<p class="font-body-sm text-body-sm">
            HEPA filter duty cycles are optimized against outdoor particulate waves. By ventilating ahead of smog spikes, mechanical scrubbing energy is cut by up to 24% without sacrificing indoor air cleanliness.
          </p>
</div>
</div>
<div class="flex items-center justify-end gap-space-sm pt-space-sm border-t border-outline-variant/30">
<button class="px-space-lg py-2 rounded-xl bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-inverse-primary transition-colors" onclick="document.getElementById('methodology-dialog').close()">
          Acknowledge &amp; Return
        </button>
</div>
</div>
</dialog>
</div>
    </div>
  `}function Ce(){const t=document.querySelectorAll("button");t.forEach(e=>{const s=e.innerText.trim();["This Week","Monthly Ledger","Year-to-Date","Lifetime"].includes(s)&&(e.onclick=()=>{t.forEach(n=>{["This Week","Monthly Ledger","Year-to-Date","Lifetime"].includes(n.innerText.trim())&&(n.classList.remove("bg-primary-container","text-white"),n.classList.add("text-outline"))}),e.classList.add("bg-primary-container","text-white"),e.classList.remove("text-outline"),m(`Loaded ledger timeframe: ${s}`,"info")}),s.includes("Export Certified Statement")&&(e.onclick=()=>{S({title:"Export Certified Atmospheric Mitigation Ledger",content:`
            <div class="flex flex-col gap-3">
              <div class="p-4 rounded-xl bg-surface-container border border-primary/20 text-xs space-y-2">
                <div class="flex justify-between">
                  <span class="text-outline">Account:</span>
                  <strong class="text-white">Dr. Aris Vance (Station 04 Mesh)</strong>
                </div>
                <div class="flex justify-between">
                  <span class="text-outline">Total CO₂ Avoided:</span>
                  <strong class="text-emerald-400">428.6 kg (Certified)</strong>
                </div>
              </div>
            </div>
          `,confirmText:"Download Official PDF",onConfirm:()=>{m("Certified Mitigation Ledger Statement downloaded successfully.","success")}})})}),Se()}function Se(){let t=null;if(document.querySelectorAll("h2, h3").forEach(a=>{a.innerText.includes("Decarbonization & Clean-Air Synergy Curve")&&(t=a.closest("section")||a.parentElement)}),!t)return;let e=t.querySelector("canvas");if(!e){e=document.createElement("canvas"),e.id="impact-chart-canvas",e.style.maxHeight="240px",e.style.width="100%";const a=t.querySelector("svg");a&&a.parentElement?a.parentElement.replaceChild(e,a):t.appendChild(e)}const s=e.getContext("2d");O&&O.destroy();const n=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];O=new j(s,{type:"bar",data:{labels:n,datasets:[{label:"CO₂ Avoided (kg)",data:[42,68,55,84,91,52,36],backgroundColor:"rgba(80, 70, 229, 0.7)",borderRadius:6},{label:"Clean Air Cycled (x100 L)",data:[35,50,48,62,75,40,30],backgroundColor:"rgba(74, 222, 128, 0.6)",borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{labels:{color:"#918fa1",font:{size:11}}}},scales:{x:{grid:{color:"rgba(145, 143, 161, 0.1)"},ticks:{color:"#918fa1"}},y:{grid:{color:"rgba(145, 143, 161, 0.1)"},ticks:{color:"#918fa1"}}}}})}function Ae(){const{country:t,city:e}=d.getCurrentLocation(),s=d.countries,n=w.getCurrentUser()||{name:"Dr. Aris Vance",email:"aris.vance@deeporbital.org"};return`
    <div class="relative w-full flex-1 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container/40 via-surface-container-lowest to-surface-container-lowest overflow-y-auto px-4 md:px-8 py-6">
      
      <!-- Top Title -->
      <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 class="font-headline-sm text-xl font-bold text-white">User Profile & Atmospheric Settings</h2>
          <p class="text-xs text-outline mt-0.5">Manage global observatory location, account profile, and respiratory sensitivity thresholds</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="save-settings-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">save</span>
            <span>Save Preferences</span>
          </button>
          <button id="profile-logout-btn" class="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <!-- 1. Dedicated Global Location Section -->
      <div class="mb-6 p-5 rounded-2xl bg-surface-container/80 border border-primary/30 shadow-xl">
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/20">
          <div class="flex items-center gap-2.5">
            <div class="p-2 rounded-xl bg-primary/20 text-primary">
              <span class="material-symbols-outlined text-xl">public</span>
            </div>
            <div>
              <h3 class="text-sm md:text-base font-bold text-white">Global Atmospheric Location & Country Setting</h3>
              <p class="text-xs text-outline">Adapts AirMap, AI Advisor, Dashboard and Daily Planner globally</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
            Active: ${t.flag} ${t.name}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Country Selector -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Country Selection</label>
            <div class="relative">
              <select id="profile-country-select" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                ${s.map(a=>`
                  <option value="${a.code}" ${a.code===t.code?"selected":""}>
                    ${a.flag} ${a.name}
                  </option>
                `).join("")}
              </select>
              <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
            </div>
          </div>

          <!-- City Selector -->
          <div>
            <label class="block text-xs font-semibold text-outline uppercase tracking-wider mb-1.5">Observatory City</label>
            <div class="relative">
              <select id="profile-city-select" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer appearance-none">
                <!-- Populated dynamically -->
              </select>
              <span class="material-symbols-outlined absolute right-3 top-3 text-sm text-outline pointer-events-none">expand_more</span>
            </div>
          </div>
        </div>

        <!-- Current Location Summary & Telemetry Info -->
        <div class="mt-4 p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-3">
            <span class="text-2xl">${t.flag}</span>
            <div>
              <div class="font-bold text-white" id="profile-location-summary">${e.name}, ${t.name}</div>
              <div class="text-outline text-[11px]" id="profile-location-station">${e.station} • Coordinates: [${e.coords.join(", ")}]</div>
            </div>
          </div>
          <button id="update-location-btn" class="px-4 py-2 rounded-xl bg-primary-container text-white text-xs font-semibold hover:brightness-110 shadow-md transition-all flex items-center gap-1.5">
            <span class="material-symbols-outlined text-sm">my_location</span>
            <span>Update Global Location</span>
          </button>
        </div>
      </div>

      <!-- 2. Household Profile & Sensitivities -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl">
          <div class="flex items-center gap-3 pb-3 mb-4 border-b border-outline-variant/20">
            <img src="/assets/avatar.png" alt="User" class="w-12 h-12 rounded-xl object-cover ring-2 ring-primary/40" onerror="this.src='/assets/avatar.png'" />
            <div>
              <h3 class="text-sm font-bold text-white">${n.name}</h3>
              <p class="text-xs text-outline">${n.email}</p>
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-semibold text-outline uppercase mb-1">Display Name</label>
              <input type="text" id="profile-name-input" value="${n.name}" class="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-sm text-white" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-outline uppercase mb-1">Email Account</label>
              <input type="text" readonly value="${n.email}" class="w-full bg-surface-container-low/50 border border-outline-variant/30 rounded-xl px-3 py-2 text-sm text-outline cursor-not-allowed" />
            </div>
          </div>
        </div>

        <!-- Respiratory Sensitivity Matrix -->
        <div class="p-5 rounded-2xl bg-surface-container/70 border border-outline-variant/30 shadow-xl">
          <h3 class="text-sm font-bold text-white mb-1 flex items-center gap-2">
            <span class="material-symbols-outlined text-primary text-base">vital_signs</span>
            <span>Household Respiratory Sensitivities</span>
          </h3>
          <p class="text-xs text-outline mb-4">Triggers autonomous warnings when localized AQI exceeds threshold</p>

          <div class="space-y-3 text-xs">
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Leo Pediatric Asthma Sensitivity</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Ground-Level Ozone Peak Alerts</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Nocturnal Thermal Inversion Warning</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
            <label class="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer">
              <span>Fine Mineral & Desert Dust Detection</span>
              <input type="checkbox" checked class="accent-primary w-4 h-4 rounded" />
            </label>
          </div>
        </div>
      </div>
    </div>
  `}function Ie(){const t=document.getElementById("profile-country-select"),e=document.getElementById("profile-city-select"),s=document.getElementById("update-location-btn"),n=document.getElementById("save-settings-btn"),a=document.getElementById("profile-logout-btn"),{country:i,city:o}=d.getCurrentLocation(),l=d.countries,u=r=>{const c=l.find(p=>p.code===r)||l[0];e&&(e.innerHTML=c.cities.map(p=>`
        <option value="${p.id}" ${p.id===o.id?"selected":""}>
          ${p.name} (AQI ${p.aqi} • ${p.status})
        </option>
      `).join(""))};t&&(u(t.value),t.onchange=()=>{u(t.value)}),s&&(s.onclick=()=>{const r=t.value,c=e.value;d.setCountry(r),d.setCity(c);const p=d.getCurrentLocation(),x=document.getElementById("profile-location-summary");x&&(x.innerText=`${p.city.name}, ${p.country.name}`);const v=document.getElementById("profile-location-station");v&&(v.innerText=`${p.city.station} • Coordinates: [${p.city.coords.join(", ")}]`),m(`Global Observatory successfully updated to ${p.country.flag} ${p.city.name}, ${p.country.name}!`,"success")}),n&&(n.onclick=()=>{const r=document.getElementById("profile-name-input");if(r){const c=r.value.trim()||"Dr. Aris Vance",p=w.getCurrentUser()||{};p.name=c,localStorage.setItem("airaware_session",JSON.stringify(p)),localStorage.setItem("airaware_user",JSON.stringify({name:c,email:p.email}))}m("Profile and environmental preferences saved securely.","success")}),a&&(a.onclick=()=>{w.logout(),m("Signed out of Atmospheric Observatory.","info"),setTimeout(()=>{window.location.hash="#login"},200)})}const f={login:{title:"Sign In",render:te,init:se,isAuth:!0},signup:{title:"Create Account",render:ae,init:ne,isAuth:!0},overview:{title:"Atmospheric Intelligence Dashboard",render:ie,init:oe},airmap:{title:"AirMap / Atmospheric Heatmap",render:ce,init:de},"ai-advisor":{title:"Atmospheric Intelligence Copilot",render:me,init:ue},"indoor-intelligence":{title:"Indoor Intelligence & Sanctuary",render:be,init:ge},"daily-planner":{title:"Atmospheric Daily Planner",render:ve,init:ye},"my-impact":{title:"Atmospheric Mitigation Ledger",render:ke,init:Ce},community:{title:"Community Clean Air Challenges",render:he,init:we},settings:{title:"User Profile & Settings",render:Ae,init:Ie}};let C="overview";function N(){const t=window.location.hash.replace("#","").trim();return f[t]?t:"overview"}function L(t){const e=w.isAuthenticated(),s=t==="login"||t==="signup";!e&&!s?(t="login",window.location.hash="#login"):e&&s&&(t="overview",window.location.hash="#overview"),f[t]||(t="overview"),C=t,window.location.hash=`#${t}`;const n=f[t].isAuth;document.body.classList.toggle("auth-mode",!!n);const{city:a,country:i}=d.getCurrentLocation();if(document.title=`${f[t].title} • AirAware AI`,!n){const l=document.getElementById("app-sidebar");l&&(l.innerHTML=ee(t),Me());const u=document.getElementById("app-header");u&&(u.innerHTML=V(),Q())}const o=document.getElementById("app-main");o&&(o.innerHTML=f[t].render(),window.scrollTo({top:0,behavior:"smooth"}),f[t].init&&f[t].init()),H()}function Le(){var s;if(!((s=f[C])==null?void 0:s.isAuth)){const n=document.getElementById("app-header");n&&(n.innerHTML=V(),Q())}const e=document.getElementById("app-main");e&&f[C]&&(e.innerHTML=f[C].render(),f[C].init&&f[C].init())}function Me(){const t=document.getElementById("app-sidebar");if(!t)return;t.querySelectorAll("a[data-path]").forEach(s=>{s.addEventListener("click",n=>{n.preventDefault();const a=s.getAttribute("data-path");L(a)})});const e=document.getElementById("sidebar-close-btn");e&&(e.onclick=H)}function Q(){if(!document.getElementById("app-header"))return;const e=document.getElementById("mobile-menu-btn");e&&(e.onclick=Ee);const s=document.getElementById("mobile-overlay");s&&(s.onclick=H);const n=document.getElementById("header-logout-btn");n&&(n.onclick=()=>{w.logout(),m("Signed out of Atmospheric Observatory.","info"),setTimeout(()=>{L("login")},200)});const a=document.getElementById("district-picker-btn"),i=document.getElementById("district-dropdown");a&&i&&(a.onclick=c=>{c.stopPropagation(),i.classList.toggle("hidden")},i.querySelectorAll(".country-switch-btn").forEach(c=>{c.onclick=p=>{p.stopPropagation();const x=c.getAttribute("data-country");d.setCountry(x)}}),i.querySelectorAll(".city-switch-btn").forEach(c=>{c.onclick=p=>{p.stopPropagation();const x=c.getAttribute("data-city");d.setCity(x),i.classList.add("hidden")}}));const o=document.getElementById("notifications-btn"),l=document.getElementById("notifications-drawer");if(o&&l){o.onclick=p=>{p.stopPropagation(),l.classList.toggle("hidden")};const c=document.getElementById("clear-notifications-btn");c&&(c.onclick=()=>{m("All atmospheric alerts marked as acknowledged.","info"),l.classList.add("hidden")})}const u=document.getElementById("theme-toggle-btn");u&&(u.onclick=()=>{document.documentElement.classList.contains("dark")?(document.documentElement.classList.remove("dark"),document.documentElement.classList.add("light"),u.querySelector(".material-symbols-outlined").innerText="light_mode",localStorage.setItem("airaware_theme","light"),m("Switched to Nordic Light Theme","info")):(document.documentElement.classList.remove("light"),document.documentElement.classList.add("dark"),u.querySelector(".material-symbols-outlined").innerText="dark_mode",localStorage.setItem("airaware_theme","dark"),m("Switched to Atmospheric Dark Theme","info"))});const r=document.getElementById("header-user-profile");r&&(r.onclick=()=>{L("settings")}),document.addEventListener("click",()=>{i&&!i.classList.contains("hidden")&&i.classList.add("hidden"),l&&!l.classList.contains("hidden")&&l.classList.add("hidden")})}function Ee(){const t=document.getElementById("app-sidebar"),e=document.getElementById("mobile-overlay");t&&t.classList.add("open"),e&&e.classList.add("active")}function H(){const t=document.getElementById("app-sidebar"),e=document.getElementById("mobile-overlay");t&&t.classList.remove("open"),e&&e.classList.remove("active")}document.addEventListener("DOMContentLoaded",()=>{(localStorage.getItem("airaware_theme")||"dark")==="light"?(document.documentElement.classList.remove("dark"),document.documentElement.classList.add("light")):document.documentElement.classList.add("dark"),d.subscribe(e=>{Le()}),window.addEventListener("hashchange",()=>{const e=N();e!==C&&L(e)}),L(N())});
