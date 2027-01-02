import React, { useMemo, useState } from 'react';
import { geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry, LineString } from 'geojson';
import worldData from 'world-atlas/countries-110m.json';
import { Compass, MapPin, Plane } from 'lucide-react';
import { TRAVEL_STOPS, type TravelStop } from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

type MapScope = 'asia' | 'world';

// ISO 3166-1 numeric IDs in world-atlas/countries-110m.json
const ISO_HIGHLIGHTS: Record<string, TravelStop['role']> = {
  '050': 'home', // Bangladesh
  '356': 'visited', // India
  '392': 'visited', // Japan
};

const MAP_WIDTH = 920;
const MAP_HEIGHT = 500;

interface TravelMapProps {
  onOpenDetail?: (id: DetailPageId) => void;
  theme?: 'dark' | 'light';
}

export const TravelMap: React.FC<TravelMapProps> = ({ onOpenDetail, theme = 'dark' }) => {
  const isLight = theme === 'light';
  const [scope, setScope] = useState<MapScope>('asia');
  const [activeId, setActiveId] = useState<string>('japan-2026');

  const countriesGeo = useMemo(() => {
    const topo = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    return feature(topo, topo.objects.countries) as FeatureCollection<Geometry>;
  }, []);

  const projection = useMemo(() => {
    if (scope === 'asia') {
      return geoMercator()
        .center([105, 25])
        .scale(620)
        .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 12]);
    }
    return geoNaturalEarth1()
      .scale(175)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 18]);
  }, [scope]);

  const pathGenerator = useMemo(() => geoPath().projection(projection), [projection]);

  const homeStop = TRAVEL_STOPS.find((s) => s.role === 'home')!;
  const visitedStops = TRAVEL_STOPS.filter((s) => s.role === 'visited');
  const activeStop =
    TRAVEL_STOPS.find((s) => s.id === activeId) ?? TRAVEL_STOPS[TRAVEL_STOPS.length - 1];

  const flightRoutes: { id: string; geo: LineString; active: boolean }[] = useMemo(
    () =>
      visitedStops.map((dest) => ({
        id: dest.id,
        active: dest.id === activeId,
        geo: {
          type: 'LineString',
          coordinates: [homeStop.coordinates, dest.coordinates],
        },
      })),
    [homeStop, visitedStops, activeId]
  );

  return (
    <section id="travel" className="border-b border-[#1c202c] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                Global Footprint
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                Countries{' '}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                  Visited
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#a6abb9]">
                From home in Bangladesh to India (2018) and Japan (2026) · Click a pin or
                card to inspect
              </p>
              {onOpenDetail && (
                <SeeDetailsButton
                  label="See Travel Journal Details"
                  onClick={() => onOpenDetail('travel')}
                  className="mt-4"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Map zoom view"
              className="flex shrink-0 gap-2"
            >
              {[
                { id: 'asia' as MapScope, label: 'Asia View' },
                { id: 'world' as MapScope, label: 'World View' },
              ].map((tab) => {
                const active = scope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScope(tab.id)}
                    className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                      active
                        ? 'bg-[#f97316] text-[#140b05]'
                        : 'border border-[#2f2620] bg-[#121114] text-[#b4b9c7] hover:border-[#f97316]/60 hover:text-[#f4f1ec]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Map Card Frame matching portfolio obsidian + bronze border */}
        <Reveal delayMs={80}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#4a3220]/80 bg-gradient-to-b from-[#15110e] via-[#0e1016] to-[#0a0b0e] p-3 shadow-[0_24px_70px_-24px_rgba(249,115,22,0.28)] sm:p-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#d9823c]/25 bg-[#090b10]">
              {/* Subtle atmospheric radial glow behind Asia */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/10 blur-[100px]"
              />

              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                role="img"
                aria-label="Interactive travel map showing Bangladesh, India visited in 2018, and Japan visited in 2026"
                className="relative block h-auto w-full select-none"
              >
                <defs>
                  <linearGradient id="travelArcActive" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#fdba74" />
                    <stop offset="50%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#fb923c" />
                  </linearGradient>
                  <filter id="pinGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle graticule grid lines */}
                <g
                  opacity={isLight ? '0.45' : '0.16'}
                  stroke={isLight ? '#d5c7b5' : '#4a3a2e'}
                  strokeWidth="0.6"
                  fill="none"
                >
                  {[100, 200, 300, 400].map((y) => (
                    <line key={`h-${y}`} x1="0" y1={y} x2={MAP_WIDTH} y2={y} />
                  ))}
                  {[160, 320, 480, 640, 800].map((x) => (
                    <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={MAP_HEIGHT} />
                  ))}
                </g>

                {/* World Atlas Country Shapes */}
                <g>
                  {countriesGeo.features.map((geo, idx) => {
                    const idStr = String(geo.id ?? '').padStart(3, '0');
                    const role = ISO_HIGHLIGHTS[idStr];
                    const d = pathGenerator(geo);
                    if (!d) return null;

                    const isSelected =
                      (idStr === '050' && activeId === 'bangladesh-home') ||
                      (idStr === '356' && activeId === 'india-2018') ||
                      (idStr === '392' && activeId === 'japan-2026');

                    let fill = isLight ? '#e4dacb' : '#161a24';
                    let stroke = isLight ? '#cbbda9' : '#252a38';
                    let strokeWidth = 0.6;

                    if (role === 'home') {
                      fill = isLight
                        ? isSelected
                          ? '#d97706'
                          : '#b45309'
                        : isSelected
                          ? '#fdba74'
                          : '#d9823c';
                      stroke = isLight ? '#78350f' : '#fde68a';
                      strokeWidth = 1.2;
                    } else if (role === 'visited') {
                      fill = isLight
                        ? isSelected
                          ? '#ea580c'
                          : '#fdba74'
                        : isSelected
                          ? '#f97316'
                          : '#7c3f18';
                      stroke = isLight
                        ? isSelected
                          ? '#9a3412'
                          : '#c2410c'
                        : isSelected
                          ? '#fdba74'
                          : '#d9823c';
                      strokeWidth = isSelected ? 1.4 : 0.9;
                    }

                    return (
                      <path
                        key={`${idStr || 'geo'}-${idx}`}
                        d={d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        onClick={() => {
                          if (idStr === '050') setActiveId('bangladesh-home');
                          if (idStr === '356') setActiveId('india-2018');
                          if (idStr === '392') setActiveId('japan-2026');
                        }}
                        className={
                          role
                            ? 'cursor-pointer transition-colors duration-200 hover:brightness-115'
                            : ''
                        }
                      />
                    );
                  })}
                </g>

                {/* Curved Great-Circle Flight Arcs */}
                <g fill="none" strokeLinecap="round">
                  {flightRoutes.map((route) => {
                    const d = pathGenerator(route.geo);
                    if (!d) return null;
                    return (
                      <path
                        key={route.id}
                        d={d}
                        stroke={route.active ? 'url(#travelArcActive)' : '#d9823c'}
                        strokeWidth={route.active ? 2.6 : 1.6}
                        strokeDasharray={route.active ? '6 5' : '4 5'}
                        opacity={route.active ? 0.98 : 0.55}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </g>

                {/* Interactive Country Markers + Clean Non-Overlapping Labels */}
                {TRAVEL_STOPS.map((stop) => {
                  const pt = projection(stop.coordinates);
                  if (!pt) return null;
                  const [x, y] = pt;
                  const isActive = stop.id === activeId;
                  const isHome = stop.role === 'home';

                  // Place labels cleanly without colliding on Asia view
                  let lx = x + 12;
                  let ly = y + 4;
                  let anchor: 'start' | 'end' | 'middle' = 'start';
                  if (stop.id === 'india-2018') {
                    lx = x - 14;
                    ly = y + 20;
                    anchor = 'end';
                  } else if (stop.id === 'bangladesh-home') {
                    lx = x;
                    ly = y - 16;
                    anchor = 'middle';
                  } else if (stop.id === 'japan-2026') {
                    lx = scope === 'asia' ? x - 12 : x + 12;
                    ly = y - 14;
                    anchor = scope === 'asia' ? 'end' : 'start';
                  }

                  return (
                    <g
                      key={stop.id}
                      onClick={() => setActiveId(stop.id)}
                      className="cursor-pointer"
                    >
                      {/* Outer ring */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 13 : 9}
                        fill={isHome ? '#fde68a' : '#f97316'}
                        opacity={isActive ? 0.25 : 0.14}
                      />
                      {/* Inner pin dot */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 6 : 4.5}
                        fill={
                          isLight
                            ? isHome
                              ? '#b45309'
                              : '#ea580c'
                            : isHome
                              ? '#fde68a'
                              : '#fb923c'
                        }
                        stroke={isLight ? '#faf6f0' : '#0a0b0e'}
                        strokeWidth={2}
                        filter={isActive ? 'url(#pinGlow)' : undefined}
                      />
                      {/* Label */}
                      <text
                        x={lx}
                        y={ly}
                        textAnchor={anchor}
                        fontSize={scope === 'asia' ? 13 : 11}
                        fontWeight={700}
                        fill={
                          isLight
                            ? isActive
                              ? '#1c1713'
                              : '#4a3f35'
                            : isActive
                              ? '#f4f1ec'
                              : '#c9cedb'
                        }
                        stroke={isLight ? '#f4ede3' : '#090b10'}
                        strokeWidth={4}
                        paintOrder="stroke"
                      >
                        {stop.country}
                        {stop.yearLabel ? ` · ${stop.yearLabel}` : ''}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Active Trip Overlay Footer Inside Map Frame */}
              <div className="flex flex-col gap-2 border-t border-[#261f1a] bg-[#0e0f14]/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d9823c]/40 bg-[#18130e] text-[#fb923c]">
                    {activeStop.role === 'home' ? (
                      <Compass className="h-4 w-4" />
                    ) : (
                      <Plane className="h-4 w-4" />
                    )}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#f4f1ec]">
                      {activeStop.country}{' '}
                      <span className="text-[#fb923c]">· {activeStop.yearLabel}</span>
                    </p>
                    <p className="text-xs text-[#a6abb9]">{activeStop.summary}</p>
                  </div>
                </div>
                <span className="tabular-nums text-xs font-medium text-[#d9a87e]">
                  {activeStop.city}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Country Trip Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {TRAVEL_STOPS.map((stop, idx) => {
            const active = stop.id === activeId;
            return (
              <Reveal key={stop.id} delayMs={idx * 70}>
                <button
                  type="button"
                  onClick={() => setActiveId(stop.id)}
                  className={`flex h-full w-full cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all duration-200 ${
                    active
                      ? 'border-[#f97316] bg-gradient-to-b from-[#1a140f] to-[#101218] shadow-[0_14px_36px_-20px_rgba(249,115,22,0.42)]'
                      : 'border-[#2f2620] bg-[#101218] hover:border-[#d9823c]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fb923c]">
                      <MapPin className="h-3.5 w-3.5" />
                      {stop.yearLabel}
                    </span>
                    <span className="text-xs font-medium text-[#9ca2b2]">
                      {stop.role === 'home' ? 'Home' : 'Visited'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#f4f1ec]">
                    {stop.country}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#d9a87e]">{stop.city}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#a6abb9]">
                    {stop.summary}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
