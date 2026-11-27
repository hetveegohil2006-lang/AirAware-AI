// Indoor Intelligence & Sanctuary Health Diagnostics Page
import { SanctuaryService } from '../services/sanctuaryService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';

export function renderIndoorSanctuary() {
  return `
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
  `;
}

export function initIndoorSanctuary() {
  document.querySelectorAll('button').forEach(btn => {
    if (btn.innerText.includes('Trigger Pre-Ventilation Purge') || btn.id === 'purge-btn') {
      btn.onclick = () => {
        const isPurging = SanctuaryService.togglePurge();
        if (isPurging) {
          btn.classList.add('bg-primary-container', 'text-white', 'animate-pulse');
          showToast('Pre-Ventilation Purge triggered! All 4 scrubber nodes running at 100% capacity.', 'success');
        } else {
          btn.classList.remove('bg-primary-container', 'text-white', 'animate-pulse');
          showToast('Purge cycle completed. Envelope sealed.', 'info');
        }
      };
    }

    if (btn.innerText.includes('Generate Room Audit')) {
      btn.onclick = () => {
        showModal({
          title: 'Sanctuary Environmental Health Audit',
          content: `
            <div class="flex flex-col gap-3">
              <div class="p-3 rounded-xl bg-surface-container-low border border-primary/20 flex items-center justify-between">
                <div>
                  <span class="text-xs text-outline uppercase font-semibold">Overall Sanctuary Health Index</span>
                  <div class="text-2xl font-bold text-white">94 / 100 • Pristine</div>
                </div>
                <span class="material-symbols-outlined text-3xl text-emerald-400">verified_user</span>
              </div>
            </div>
          `,
          confirmText: 'Download PDF Audit',
          onConfirm: () => {
            showToast('Sanctuary audit report downloaded successfully.', 'success');
          }
        });
      };
    }

    if (btn.innerText.includes('Boost 100%')) {
      btn.onclick = () => {
        btn.classList.add('bg-primary-container', 'text-white');
        showToast('Zone scrubber boosted to maximum 100% airflow for 15 minutes.', 'success');
      };
    }
  });
}
