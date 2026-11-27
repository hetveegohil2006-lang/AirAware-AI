// My Impact / Atmospheric Mitigation Ledger Page
import { ImpactService } from '../services/impactService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

let impactChart = null;

export function renderMyImpact() {
  return `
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
  `;
}

export function initMyImpact() {
  const timeBtns = document.querySelectorAll('button');
  timeBtns.forEach(btn => {
    const text = btn.innerText.trim();
    if (['This Week', 'Monthly Ledger', 'Year-to-Date', 'Lifetime'].includes(text)) {
      btn.onclick = () => {
        timeBtns.forEach(b => {
          if (['This Week', 'Monthly Ledger', 'Year-to-Date', 'Lifetime'].includes(b.innerText.trim())) {
            b.classList.remove('bg-primary-container', 'text-white');
            b.classList.add('text-outline');
          }
        });
        btn.classList.add('bg-primary-container', 'text-white');
        btn.classList.remove('text-outline');
        showToast(`Loaded ledger timeframe: ${text}`, 'info');
      };
    }

    if (text.includes('Export Certified Statement')) {
      btn.onclick = () => {
        showModal({
          title: 'Export Certified Atmospheric Mitigation Ledger',
          content: `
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
          `,
          confirmText: 'Download Official PDF',
          onConfirm: () => {
            showToast('Certified Mitigation Ledger Statement downloaded successfully.', 'success');
          }
        });
      };
    }
  });

  initImpactChart();
}

function initImpactChart() {
  let targetContainer = null;
  document.querySelectorAll('h2, h3').forEach(heading => {
    if (heading.innerText.includes('Decarbonization & Clean-Air Synergy Curve')) {
      targetContainer = heading.closest('section') || heading.parentElement;
    }
  });

  if (!targetContainer) return;

  let canvas = targetContainer.querySelector('canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'impact-chart-canvas';
    canvas.style.maxHeight = '240px';
    canvas.style.width = '100%';
    const svgElem = targetContainer.querySelector('svg');
    if (svgElem && svgElem.parentElement) {
      svgElem.parentElement.replaceChild(canvas, svgElem);
    } else {
      targetContainer.appendChild(canvas);
    }
  }

  const ctx = canvas.getContext('2d');
  if (impactChart) impactChart.destroy();

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  impactChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [
        {
          label: 'CO₂ Avoided (kg)',
          data: [42, 68, 55, 84, 91, 52, 36],
          backgroundColor: 'rgba(80, 70, 229, 0.7)',
          borderRadius: 6
        },
        {
          label: 'Clean Air Cycled (x100 L)',
          data: [35, 50, 48, 62, 75, 40, 30],
          backgroundColor: 'rgba(74, 222, 128, 0.6)',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#918fa1', font: { size: 11 } }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(145, 143, 161, 0.1)' },
          ticks: { color: '#918fa1' }
        },
        y: {
          grid: { color: 'rgba(145, 143, 161, 0.1)' },
          ticks: { color: '#918fa1' }
        }
      }
    }
  });
}
