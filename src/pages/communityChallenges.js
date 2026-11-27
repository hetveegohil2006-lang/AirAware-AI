// Community Clean Air Challenges Page
import { CommunityService } from '../services/communityService.js';
import { showToast } from '../utils/toast.js';
import { showModal } from '../utils/modal.js';

export function renderCommunityChallenges() {
  return `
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
  `;
}

export function initCommunityChallenges() {
  document.querySelectorAll('button').forEach(btn => {
    const text = btn.innerText.trim();
    if (text.includes('Join Challenge') || text.includes('Active')) {
      btn.onclick = () => {
        if (btn.innerText.includes('Active')) {
          btn.innerHTML = '<span class="material-symbols-outlined text-sm">add</span> Join Challenge';
          btn.classList.remove('bg-emerald-500/20', 'text-emerald-400');
          showToast('Left community challenge.', 'info');
        } else {
          btn.innerHTML = '<span class="material-symbols-outlined text-sm">check_circle</span> Active';
          btn.classList.add('bg-emerald-500/20', 'text-emerald-400');
          showToast('Successfully joined challenge! Your actions now count towards District 04 milestones.', 'success');
        }
      };
    }

    if (text.includes('Create Neighborhood Pact')) {
      btn.onclick = () => {
        showModal({
          title: 'Establish Clean-Air Syndicate Pact',
          content: `
            <div class="flex flex-col gap-3">
              <label class="text-xs font-semibold uppercase text-outline">Pact Title</label>
              <input type="text" placeholder="e.g. River District Clean Commute Pledge" class="w-full bg-surface-container p-2.5 rounded-lg border border-outline-variant/40 text-sm text-white" />
            </div>
          `,
          confirmText: 'Launch Pact',
          onConfirm: () => {
            showToast('New community pact published to District 04 Syndicate!', 'success');
          }
        });
      };
    }

    if (text.includes('RSVP')) {
      btn.onclick = () => {
        btn.innerText = 'RSVP Confirmed';
        btn.classList.add('bg-primary-container', 'text-white');
        showToast('RSVP confirmed! Added to your schedule with air-quality weather sync.', 'success');
      };
    }
  });
}
