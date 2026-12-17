import { useEffect, useId, useLayoutEffect, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'

const email = 'festusabboah10@gmail.com'
const availability: { status: string | null; engagement: string } = {
  status: 'Open to full-time remote roles and contract builds',
  engagement: 'Full-time remote or contract',
}
const contract = 'Customer app, rider app, admin dashboard and backend, scoped up front'
const stack = ['Flutter', 'Next.js', 'React', 'Supabase', 'Firebase', 'Stripe', 'Mapbox', 'Claude and Gemini APIs']
const github = 'https://github.com/abboah'
const linkedin = 'https://www.linkedin.com/in/festus-abboah'
const shell = 'mx-auto w-full max-w-[1312px] px-5 sm:px-8 lg:px-12'
const arrowMotion = 'motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-300 motion-safe:hover:[&_svg]:translate-x-0.5 motion-safe:focus-visible:[&_svg]:translate-x-0.5'
const primary = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-accent px-5 text-sm font-semibold text-on-accent transition duration-200 ease-interface hover:brightness-110 active:scale-[.97] motion-reduce:active:scale-100 ${arrowMotion}`
const secondary = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-line bg-paper px-5 text-sm font-semibold text-ink transition duration-200 ease-interface hover:border-accent hover:bg-tint active:scale-[.97] motion-reduce:active:scale-100 ${arrowMotion}`
const textLink = 'inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline'
const label = 'font-mono text-sm font-medium tracking-[0.075em] uppercase'
const title = 'font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.99] tracking-[-0.055em]'
const sectionTitle = 'font-display text-[clamp(2.4rem,4.7vw,4rem)] leading-none tracking-[-0.05em]'
const enter = 'motion-safe:animate-[interface-rise_550ms_var(--ease-interface)_var(--beat,0ms)_both] focus-within:animate-none'
const rise = 'motion-safe:data-[in-view=true]:animate-[interface-rise_600ms_var(--ease-interface)_var(--beat,0ms)_both] focus-within:animate-none'
const beat = (ms: number) => ({ '--beat': `${ms}ms` } as CSSProperties)

// Content stays visible before observation and still works without IntersectionObserver.
let revealObserver: IntersectionObserver | undefined
function reveal(node: HTMLElement | null) {
  if (!node) return
  if (!('IntersectionObserver' in window)) {
    node.dataset.inView = 'true'
    return
  }
  revealObserver ??= new IntersectionObserver((entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) {
        (target as HTMLElement).dataset.inView = 'true'
        observer.unobserve(target)
      }
    }
  }, { threshold: 0.14 })
  const observer = revealObserver
  observer.observe(node)
  return () => observer.unobserve(node)
}

const icons = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  moon: <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  brief: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a20 20 0 0 0 18 0"/></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 4 4"/></>,
  terminal: <path d="m4 6 6 6-6 6m8 0h8"/>,
  replay: <path d="M4 11a8 8 0 1 1 2 6m-2-13v7h7"/>,
}

function Icon({ name, size = 18 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

const featured = [
  {
    id: 'kram2', name: 'Kram2', category: 'Delivery platform', area: 'Canada', art: 'blue',
    summary: 'A customer app, rider app and admin dashboard for on-demand services and delivery.',
    tags: ['Mobile', 'Supabase', 'Stripe'],
    sections: [
      ['Problem', 'Support on-demand services and delivery across the customer, rider and operations teams.'],
      ['My role', 'I designed and built the customer app, rider app and admin dashboard.'],
      ['Constraints', 'The platform needed three distinct surfaces for customers, riders and administrators.'],
      ['Decisions', 'Use Supabase for the backend and Stripe for payments.'],
      ['Solution', 'A customer app, a rider app and an admin dashboard built around the same delivery service.'],
      ['Outcome', 'The apps are currently in app store review.'],
    ],
  },
  {
    id: 'edferd-group', name: 'Edferd Group', category: 'Performance & maps', area: 'Camfriq', art: 'orange',
    summary: 'Cut cold starts from 20–28s to 2–6s and moved maps to Mapbox to reduce costs.',
    tags: ['Performance', 'Mapbox'],
    sections: [
      ['Problem', 'Camfriq had cold starts of 20–28 seconds and needed to lower its mapping costs.'],
      ['My role', 'I worked on startup performance and the mapping migration.'],
      ['Constraints', 'The product still needed mapping, but at a lower cost.'],
      ['Decisions', 'Move from Google Maps to Mapbox to reduce mapping costs.'],
      ['Solution', 'Improve cold-start performance and move the map integration to Mapbox.'],
      ['Outcome', 'Cold starts fell from 20–28 seconds to 2–6 seconds.'],
    ],
  },
  {
    id: 'echolocate', name: 'EchoLocate', category: 'Accessible navigation', area: 'Android', art: 'purple',
    summary: 'Indoor mapping and navigation for Android, built as an accessibility aid.',
    tags: ['Android', 'Accessibility'],
    sections: [
      ['Problem', 'Navigation inside buildings calls for a different kind of map than outdoor wayfinding.'],
      ['My role', 'I built EchoLocate with two teammates as our final year project at KNUST.'],
      ['Constraints', 'The scope was indoor mapping and navigation on Android.'],
      ['Decisions', 'Focus on indoor wayfinding and build it as a dedicated Android experience.'],
      ['Solution', 'An Android project combining indoor mapping and navigation.'],
      ['Outcome', 'A Flutter app for visually impaired users, with turn-by-turn voice and haptic guidance and an AR mode.'],
    ],
  },
] as const

const more = [
  { name: 'Orvo', category: 'E-commerce · Flutter template', summary: 'A multi-vendor shopping app with search, cart, wallet, rewards, chat and a seller centre. An on-device MVP with a stand-in backend and payments.', links: [['View on GitHub', 'https://github.com/abboah/Orvo']] },
  { name: 'ABHODE', category: 'Marketplace · Ghana', summary: 'A rental marketplace for Kumasi and Accra.', links: [['Visit ABHODE', 'https://myabhode.com']] },
  { name: 'Iwest', category: 'Booking · Australia', summary: 'A Flutter Web booking app with an admin dashboard, live chat and Stripe.', links: [] },
  { name: 'Robin', category: 'Developer tools', summary: 'An AI-assisted web IDE, built as a school project in a team of three.', links: [] },
  { name: 'KNUST TekMed', category: 'Mobile · Ghana', summary: 'Published with a partner: an iOS and Android wrapper for the university appointment portal, with emergency contacts and directions.', links: [['App Store', 'https://apps.apple.com/us/app/knust-tekmed/id6834343634'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.uhs.tekmed']] },
]

function Brand() {
  return <a href="/" className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-sm font-bold sm:text-base">
    <span aria-hidden="true" className="grid size-9 place-items-center rounded-md border border-accent/30 bg-tint text-accent"><Icon name="terminal" size={19}/></span>
    <span>Festus Abboah</span>
  </a>
}

function Header({ path, dark, toggle }: { path: string; dark: boolean; toggle: () => void }) {
  return <header className="sticky top-0 z-20 border-b border-line bg-paper">
    <div className={`${shell} grid min-h-[72px] grid-cols-[1fr_auto] items-center gap-x-2 md:grid-cols-[1fr_auto_1fr] md:gap-x-5`}>
      <div className="col-start-1 row-start-1 py-2"><Brand /></div>
      <nav aria-label="Main navigation" className="col-span-2 row-start-2 flex justify-center gap-1 border-t border-line md:col-span-1 md:col-start-2 md:row-start-1 md:gap-0.5 md:rounded-lg md:border md:bg-panel md:p-0.5">
        {[['Home', '/'], ['Work', '/work'], ['About', '/about'], ['Contact', '/contact']].map(([name, href]) => {
          const active = path === href || (href === '/work' && path.startsWith('/work/'))
          return <a key={href} href={href} aria-current={active ? (path === href ? 'page' : 'location') : undefined} className={`group relative inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-tint hover:text-accent sm:px-3.5 ${active ? 'bg-tint text-accent' : 'text-muted'}`}>
            {name}<span aria-hidden="true" className={`absolute inset-x-2.5 bottom-1.5 h-px origin-left bg-accent transition-transform duration-300 ease-interface ${active ? 'scale-x-100 motion-safe:animate-[trace-in_350ms_var(--ease-interface)_both]' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'}`}/>
          </a>
        })}
      </nav>
      <div className="col-start-2 row-start-1 flex items-center justify-end gap-1 sm:gap-3 md:col-start-3">
        <button type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggle} className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-muted hover:bg-panel hover:text-accent"><span className="transition-transform duration-300 ease-interface motion-safe:group-hover:rotate-15"><Icon name={dark ? 'sun' : 'moon'} /></span></button>
        <a href="/contact" className={`${primary} !min-h-11 whitespace-nowrap !px-2.5 sm:!px-4`}>Hire me <span className="hidden min-[375px]:inline"><Icon name="diagonal" size={15} /></span></a>
      </div>
    </div>
    <span aria-hidden="true" data-reading-progress className="pointer-events-none absolute inset-x-0 -bottom-px hidden h-px origin-left bg-accent"/>
  </header>
}

function Footer() {
  return <footer className="border-t border-line">
    <div ref={reveal} className={`${shell} ${rise} grid gap-5 py-8 sm:grid-cols-[1fr_auto] sm:items-center`}>
      <div><Brand /><p className="mt-1 text-sm text-muted">Mobile & full-stack product engineer · Kumasi, Ghana</p></div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 text-sm">
        {[[github, 'GitHub'], [linkedin, 'LinkedIn'], ['/accessibility', 'Accessibility'], ['/privacy', 'Privacy']].map(([href, name]) => <a key={href} href={href} className={textLink}>{name}{href.startsWith('https') && <Icon name="diagonal" size={14} />}</a>)}
      </nav>
    </div>
  </footer>
}

function Blueprint({ run }: { run: number }) {
  const pattern = useId()
  const routes = [
    'M54 66h60l55 35', 'M364 66h-60l-55 35',
    'M54 170h60l54-31', 'M364 170h-60l-54-31',
  ]
  return <div key={run} ref={reveal} className="group/blueprint">
  <svg aria-hidden="true" viewBox="0 0 420 222" fill="none" className="block aspect-[420/222] w-full bg-[#121629]">
    <defs><pattern id={pattern} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H16M0 0V16" stroke="#2b3354" strokeWidth="0.8"/></pattern></defs>
    <path d="M0 0H420V222H0z" fill={`url(#${pattern})`}/>
    <circle cx="210" cy="112" r="91" stroke="#3e4772" strokeDasharray="2 5"/>
    <circle cx="210" cy="112" r="74" stroke="#343d65"/>
    <path d="M13 31V14h17m360 0h17v17m0 160v17h-17m-360 0H13v-17" stroke="#6978b2"/>
    {routes.map((d, i) => <g key={d} style={beat(i * 90)}>
      <path d={d} stroke="#4a5c99" strokeWidth="1.25"/>
      <path d={d} pathLength="1" stroke="#96a9ff" strokeWidth="1.5" strokeDasharray="1" className="motion-safe:group-data-[in-view=true]/blueprint:animate-[circuit-draw_750ms_var(--ease-interface)_var(--beat)_both]"/>
      <circle r="3" fill="#dbe3ff" stroke="#a9beff" strokeWidth="1" style={{ offsetPath: `path('${d}')`, offsetRotate: '0deg' }} className="opacity-0 motion-safe:group-data-[in-view=true]/blueprint:animate-[signal-travel_850ms_linear_calc(650ms+var(--beat))_2_both]"/>
    </g>)}
    <path d="m210 121 72 36-72 36-72-36 72-36Z" fill="#1b254a" stroke="#6075c8" className="[--layer-start:15px] motion-safe:group-data-[in-view=true]/blueprint:animate-[blueprint-settle_780ms_var(--ease-interface)_both]"/>
    <path d="m210 97 72 36-72 36-72-36 72-36Z" fill="#222e5b" stroke="#778fe9" className="[--layer-start:24px] motion-safe:group-data-[in-view=true]/blueprint:animate-[blueprint-settle_850ms_var(--ease-interface)_70ms_both]"/>
    <g className="[--layer-start:32px] motion-safe:group-data-[in-view=true]/blueprint:animate-[blueprint-settle_900ms_var(--ease-interface)_140ms_both]">
      <path d="m138 108 72 36 72-36v13l-72 36-72-36v-13Z" fill="#354890" stroke="#a4b5ff"/>
      <path d="m210 72 72 36-72 36-72-36 72-36Z" fill="#5268bc" stroke="#cbd5ff" strokeWidth="1.5"/>
      <path d="m210 88 39 20-39 20-39-20 39-20Z" fill="#273875" stroke="#d0d9ff"/>
      <path d="m201 102 12 6-12 6m15 2 11-6" stroke="#edf0ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    {[[54, 66], [364, 66], [54, 170], [364, 170]].map(([x, y], i) => <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
      <rect x="-17" y="-17" width="34" height="34" rx="5" fill="#1d2649" stroke="#7185d7"/>
      <g stroke="#c9d4ff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {[
          <><rect x="-5" y="-8" width="10" height="16" rx="2"/><path d="M-1 5h2"/></>,
          <><rect x="-8" y="-6" width="16" height="12" rx="2"/><path d="M-8-2H8"/></>,
          <><ellipse cy="-5" rx="7" ry="3"/><path d="M-7-5V5a7 3 0 0 0 14 0V-5M-7 0a7 3 0 0 0 14 0"/></>,
          <path d="M0-8 2-2l6 2-6 2-2 6-2-6-6-2 6-2 2-6Z"/>,
        ][i]}
      </g>
    </g>)}
  </svg>
  </div>
}

function AvailabilityPanel({ diagram = false }: { diagram?: boolean }) {
  const [run, setRun] = useState(0)
  return <aside aria-labelledby="availability-heading" className="overflow-hidden rounded-xl border border-line bg-panel">
    {diagram && <>
      <div className="flex min-h-11 items-center justify-between gap-2 border-b border-line px-3 text-sm text-muted">
        <span className="inline-flex items-center gap-2 font-mono"><Icon name="terminal" size={16}/> system.architecture</span>
        <button type="button" aria-label="Replay architecture animation" title="Replay animation" onClick={() => setRun(run + 1)} className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-accent hover:bg-tint motion-reduce:hidden">
          <span className="transition-transform duration-300 ease-interface group-hover:-rotate-45 group-focus-visible:-rotate-45"><Icon name="replay" size={17}/></span>
        </button>
      </div>
      <Blueprint run={run} />
    </>}
    <div className="px-4 pt-4 pb-2 sm:px-5">
      <h2 id="availability-heading" className={`${label} text-accent`}>{availability.status ? 'Availability' : 'Working details'}</h2>
      <dl className="mt-2 space-y-2 border-b border-line pb-3">
        {([
          ...(availability.status ? [['brief', 'Engagement', availability.engagement]] : []),
          ['globe', 'Time zone', 'Kumasi, Ghana · GMT (UTC+0)'],
          ['layers', 'Core stack', 'Flutter, Next.js, React, Supabase'],
        ] as [keyof typeof icons, string, string][]).map(([icon, name, value]) => <div key={name} className="flex items-start gap-2.5">
          <span className="pt-0.5 text-accent"><Icon name={icon} size={16} /></span>
          <dt className="sr-only">{name}</dt><dd className="text-sm font-medium leading-snug text-muted">{value}</dd>
        </div>)}
      </dl>
      <div className="flex flex-wrap gap-x-5">
        <a href="/Festus_Abboah_CV.pdf" download className={`${textLink} text-sm`}><Icon name="download" size={16} /> Download CV</a>
        <a href={`mailto:${email}`} className={`${textLink} text-sm`}><Icon name="mail" size={16} /> Email me</a>
      </div>
    </div>
  </aside>
}

function Art({ variant }: { variant: typeof featured[number]['art'] }) {
  const id = useId()
  const themes = {
    blue: ['#203488', '#526ac1', '#cfdaff', '#f2f5ff'],
    orange: ['#f3d2b4', '#ba7053', '#75402c', '#fff2e6'],
    purple: ['#e2def6', '#9888c5', '#614b9d', '#f8f5ff'],
  }
  const [bg, grid, line, light] = themes[variant]
  const trace = 'motion-safe:group-data-[in-view=true]/project:animate-[circuit-draw_950ms_var(--ease-interface)_180ms_both]'
  return <svg aria-hidden="true" viewBox="0 0 400 236" className="block aspect-[400/236] w-full transition-transform duration-500 ease-interface motion-safe:group-hover:scale-[1.055] motion-safe:group-focus-visible:scale-[1.055]" fill="none">
    <defs>
      <pattern id={id} patternUnits="userSpaceOnUse" width="20" height="20"><circle cx="2" cy="2" r="1" fill={grid} /></pattern>
    </defs>
    <path fill={bg} d="M0 0h400v236H0z" />
    <path fill={`url(#${id})`} d="M0 0h400v236H0z" />
    {variant === 'blue' && <>
      <circle cx="209" cy="127" r="104" stroke={grid}/><circle cx="209" cy="127" r="84" stroke={grid}/>
      <path d="M82 77v98m-12-86h24m234-25v30m-15-15h30" stroke={line} />
      <rect x="104" y="64" width="198" height="121" rx="8" fill="#16266e" stroke={line} strokeWidth="1.4" />
      <path d="M105 83h196m-151 0v102" stroke={grid} />
      <circle cx="116" cy="74" r="2" fill={line}/><circle cx="124" cy="74" r="2" fill={line}/><circle cx="132" cy="74" r="2" fill={line}/>
      <path d="M115 99h24m-24 11h17m-17 11h22m-22 11h13" stroke={grid} strokeWidth="3" strokeLinecap="round"/>
      <rect x="162" y="97" width="118" height="59" rx="4" fill="#293f9b" />
      <path d="m170 147 17-16 18 5 19-19 18 7 24-17" stroke={line} strokeWidth="2" pathLength="1" strokeDasharray="1" className={trace}/>
      <path d="M163 167h64m-64 7h44" stroke={grid} strokeWidth="3" strokeLinecap="round"/>
      <rect x="256" y="106" width="61" height="105" rx="9" fill={light} stroke={line} strokeWidth="2"/>
      <path d="M279 115h15m-27 12h21m-21 53h23m-23 7h14" stroke="#526ac1" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="266" y="134" width="41" height="38" rx="4" fill="#d9e2ff"/><path d="m272 160 10-13 9 7 11-12" stroke="#203488" strokeWidth="1.5"/>
    </>}
    {variant === 'orange' && <>
      <path d="M-10 185 73 85l66 38 75-98 100 58 103-58M-10 220 80 111l63 39 74-99 94 57 107-57M30 246l74-91 67 36 73-93 77 46 88-47M205 249l69-90 53 32 84-49M40-5l85 55 121 73 156 91M-5 34l103 63 103 66 118 73M124-10l87 53 87 55 102 60M235-10l64 41 110 64" stroke={light} strokeWidth="2.5"/>
      <path d="M75 183 125 120l59 35 50-66 79 49 30-35" stroke={line} strokeWidth="3" strokeLinejoin="round" strokeDasharray="6 5"/>
      <circle cx="75" cy="183" r="6" fill={light} stroke={line} strokeWidth="2"/>
      <path d="M354 95c0 9-11 17-11 17s-11-8-11-17a11 11 0 0 1 22 0Z" fill={line}/><circle cx="343" cy="95" r="3.5" fill={light}/>
      <rect x="119" y="63" width="117" height="50" rx="7" fill={light} stroke={grid}/>
      <path d="M132 78h30m-30 8h18" stroke={grid} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="m172 100 12-14 10 5 12-16 16 5" stroke={line} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" className={trace}/>
    </>}
    {variant === 'purple' && <>
      <circle cx="198" cy="122" r="101" stroke={grid} strokeDasharray="4 5"/>
      <circle cx="198" cy="122" r="84" stroke={grid}/>
      <path d="m91 99 103-54 121 60-103 59-121-65Z" fill={light} stroke={line} strokeWidth="1.6"/>
      <path d="m91 99 121 65 103-59v23l-103 60-121-66V99Z" fill="#c4b9e8" stroke={line} strokeWidth="1.6"/>
      <path d="M212 164v24m-89-106 121 64m-87-82 119 64m-148-9 104-55m-72 73 104-57m-69 75 104-57" stroke={grid} strokeWidth="1.3"/>
      <path d="m140 100 36-19 70 36 26-15" stroke={line} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className={trace}/>
      <circle cx="140" cy="100" r="5" fill={light} stroke={line} strokeWidth="2"/>
      <path d="M283 93c0 9-11 17-11 17s-11-8-11-17a11 11 0 0 1 22 0Z" fill={line}/><circle cx="272" cy="93" r="3.5" fill={light}/>
      <path d="M59 72h20m-10-10v20m255 82h20m-10-10v20" stroke={line} />
    </>}
  </svg>
}

function ProjectCard({ project, index }: { project: typeof featured[number]; index: number }) {
  return <article ref={reveal} style={beat(index * 75)} className={`group/project min-w-0 ${rise}`}>
    <a href={`/work/${project.id}`} className="group block h-full overflow-hidden rounded-xl border border-line bg-panel transition-[border-color,transform,box-shadow] duration-300 ease-interface hover:border-accent hover:shadow-[0_10px_24px_-17px_var(--accent)] motion-safe:hover:-translate-y-1">
      <div className="relative overflow-hidden border-b border-line">
        <Art variant={project.art} />
        <span className="absolute left-3 top-3 rounded bg-paper px-2 py-0.5 font-mono text-xs font-semibold text-ink">{String(index + 1).padStart(2, '0')}</span>
        <span className="absolute bottom-3 right-3 rounded bg-paper px-2 py-0.5 font-mono text-xs font-medium text-muted">Project illustration</span>
      </div>
      <div className="p-5">
        <p className="font-mono text-sm font-medium text-accent">{project.category} · {project.area}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <h3 className="font-display text-[1.9rem] leading-tight tracking-tight">{project.name}</h3>
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-line text-accent transition duration-300 ease-interface group-hover:border-accent group-hover:bg-tint motion-safe:group-hover:rotate-6"><Icon name="diagonal" size={17}/></span>
        </div>
        <p className="mt-2 text-base leading-relaxed text-muted">{project.summary}</p>
      </div>
    </a>
  </article>
}

function WorkWithMe() {
  return <section ref={reveal} aria-label="Work with me" className={`group relative isolate overflow-hidden rounded-xl border border-line bg-tint px-5 py-8 sm:p-8 lg:p-10 ${rise}`}>
    <svg aria-hidden="true" viewBox="0 0 300 170" className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-auto text-accent/25" fill="none" stroke="currentColor">
      <path pathLength="1" strokeDasharray="1" className="motion-safe:group-data-[in-view=true]:animate-[circuit-draw_1100ms_var(--ease-interface)_both]" d="M300 22h-94l-42 42H91m209-22h-77l-42 42H51m249-22h-59l-42 42H99m201-22h-41l-42 42H69m231-22h-23l-42 42H118"/>
      <circle cx="91" cy="64" r="3"/><circle cx="51" cy="84" r="3"/><circle cx="99" cy="104" r="3"/><circle cx="69" cy="124" r="3"/><circle cx="118" cy="144" r="3"/>
    </svg>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className={`${label} text-accent`}>Let’s talk</p>
        <h2 className="mt-2 font-display text-4xl tracking-[-0.045em] sm:text-5xl">Work with me</h2>
        <p className="mt-3 max-w-xl text-muted">{contract}.</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href="/contact" className={primary}>Get in touch <Icon name="diagonal" size={16}/></a>
        <a href={`mailto:${email}`} className={`${textLink} break-all text-sm`}>{email}</a>
      </div>
    </div>
  </section>
}

function Home() {
  const grid = useId()
  return <>
    <section className="relative isolate border-b border-line">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full text-line opacity-60">
        <defs><pattern id={grid} width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="currentColor" fill="none" strokeWidth="0.8"/></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#${grid})`}/>
      </svg>
      <div className={`${shell} py-10 sm:py-14 lg:py-[60px]`}>
        <div className="grid items-center gap-8 lg:grid-cols-12 xl:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className={`${label} mb-4 inline-flex items-center gap-2 bg-paper text-accent`}><Icon name="terminal" size={17}/> Mobile & Full-Stack Product Engineer</p>
            <div>{availability.status && <p className="inline-flex items-center gap-2.5 rounded-full border border-open/25 bg-open-bg px-3 py-1.5 text-sm leading-snug font-semibold text-open"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-open"/>{availability.status}</p>}</div>
            <h1 className="mt-5 text-[clamp(2.5rem,5.35vw,4.875rem)] leading-[0.99] font-bold tracking-[-0.065em]"><span className={`block ${enter}`}>I build complete products,</span> <em style={beat(115)} className={`block font-display font-normal tracking-[-0.055em] text-accent ${enter}`}>not just screens.</em></h1>
            <p style={beat(185)} className={`mt-5 max-w-[560px] text-muted sm:text-lg ${enter}`}>I design and ship complete systems: mobile, web, backend and AI. 3+ years building for teams in Ghana and clients in the US, Canada and Australia.</p>
            <div style={beat(240)} className={`mt-6 flex flex-wrap gap-3 ${enter}`}>
              <a href="/contact" className={primary}>Hire me <Icon name="diagonal" size={16}/></a>
              <a href="#selected-work" className={secondary}>View work <Icon name="down" size={16}/></a>
            </div>
          </div>
          <div ref={reveal} style={beat(90)} className={`min-w-0 max-w-[600px] lg:col-span-5 ${rise}`}><AvailabilityPanel diagram /></div>
        </div>
      </div>
    </section>
    <div className="border-b border-line bg-panel">
      <div className={`${shell} flex flex-wrap items-center gap-x-4 gap-y-2 py-4`}>
        <p className={`${label} inline-flex items-center gap-2 text-accent`}><Icon name="layers" size={16}/> Core stack</p>
        <ul aria-label="Core technologies" className="flex flex-wrap gap-2">{stack.map((tool, i) => <li key={tool} ref={reveal} style={beat(i * 35)} className={`rounded border border-line bg-paper px-2.5 py-0.5 font-mono text-sm text-muted ${rise}`}>{tool}</li>)}</ul>
      </div>
    </div>
    <section id="selected-work" tabIndex={-1} className="scroll-mt-32">
      <div className={`${shell} pt-10 pb-12 sm:pt-12 sm:pb-16`}>
        <div ref={reveal} className={`mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 sm:mb-8 ${rise}`}>
          <div><p className={`${label} flex items-center gap-2 text-accent`}><span aria-hidden="true">[01]</span> Portfolio</p><h2 className={`${sectionTitle} mt-3`}>Selected work</h2></div>
          <a className={`${textLink} text-sm`} href="/work">All projects <Icon name="arrow" size={17}/></a>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{featured.map((project, index) => <ProjectCard key={project.id} project={project} index={index}/>)}</div>
      </div>
    </section>
    <div className={`${shell} py-12 sm:py-16`}><WorkWithMe /></div>
  </>
}

function PageIntro({ kicker, heading, children }: { kicker: string; heading: string; children?: ReactNode }) {
  return <div className="mb-8 sm:mb-12">
    <p className={`${label} flex items-center gap-2 text-accent`}><span aria-hidden="true">//</span> {kicker}</p>
    <h1 className={`${title} mt-4 ${enter}`}>{heading}</h1>
    {children && <div style={beat(95)} className={`mt-5 max-w-2xl text-muted sm:text-lg ${enter}`}>{children}</div>}
  </div>
}

function Work() {
  const [query, setQuery] = useState('')
  const matches = (...values: string[]) => values.join(' ').toLowerCase().includes(query.trim().toLowerCase())
  const core = featured.filter(p => matches(p.name, p.category, p.area, p.summary, ...p.tags))
  const extra = more.filter(p => matches(p.name, p.category, p.summary))
  return <div className={`${shell} py-12 sm:py-16`}>
    <PageIntro kicker="Portfolio" heading="Work"><p>Mobile, web and backend projects, from delivery systems to accessible navigation.</p></PageIntro>
    <label htmlFor="project-search" className="block text-sm font-semibold">Find a project</label>
    <div className="mt-2 flex max-w-sm items-center gap-2.5 rounded-md border border-line bg-paper px-3 text-accent transition-colors focus-within:border-accent">
      <Icon name="search" /><input id="project-search" type="search" placeholder="Search by name or technology" value={query} onChange={e => setQuery(e.target.value)} className="min-h-12 w-full min-w-0 text-base text-ink placeholder:text-muted"/>
    </div>
    <p role="status" className="mt-2 mb-6 font-mono text-sm text-muted">{core.length + extra.length} {core.length + extra.length === 1 ? 'project' : 'projects'} found</p>
    {core.length > 0 && <section aria-label="Featured case studies" className="grid gap-5 md:grid-cols-3">{core.map(project => <ProjectCard key={project.id} project={project} index={featured.indexOf(project)}/>)}</section>}
    {extra.length > 0 && <section className={`${core.length > 0 ? 'mt-12' : ''}`}>
      <h2 ref={reveal} className={`${sectionTitle} ${rise}`}>More work</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{extra.map((project, index) => <article key={project.name} ref={reveal} style={beat((index % 2) * 75)} className={`rounded-xl border border-line bg-panel p-5 transition-colors hover:border-accent sm:p-6 ${rise}`}>
        <p className="text-sm font-semibold text-accent">{project.category}</p>
        <h3 className="mt-2 font-display text-3xl tracking-tight">{project.name}</h3>
        <p className="mt-2 text-muted">{project.summary}</p>
        {project.links.length > 0 && <div className="mt-1 flex flex-wrap gap-x-5">{project.links.map(([name, href]) => <a key={href} href={href} className={`${textLink} text-sm`}>{name} <Icon name="diagonal" size={15}/></a>)}</div>}
      </article>)}</div>
    </section>}
    {core.length + extra.length === 0 && <div className={`rounded-xl border border-line bg-panel p-6 ${enter}`}><p>No projects match that search.</p><button className={`${textLink} cursor-pointer`} onClick={() => { setQuery(''); document.getElementById('project-search')?.focus() }}>Clear search</button></div>}
    <div className="mt-12"><WorkWithMe /></div>
  </div>
}

function CaseStudy({ project }: { project: typeof featured[number] }) {
  return <article className={`${shell} py-10 sm:py-14`}>
    <a href="/work" className={`${textLink} mb-5 text-sm`}><Icon name="back" size={16}/> All work</a>
    <div className="grid items-center gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <PageIntro kicker={`${project.category} / ${project.area}`} heading={project.name}><p>{project.summary}</p></PageIntro>
        <ul aria-label="Project tags" className="flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} className="rounded-full border border-line bg-panel px-3 py-1 text-sm">{tag}</li>)}</ul>
      </div>
      <figure ref={reveal} className={`group/project overflow-hidden rounded-xl border border-line lg:col-span-5 ${rise}`}>
        <Art variant={project.art}/><figcaption className="bg-panel px-4 py-2 text-sm text-muted">Concept illustration · not a product screenshot</figcaption>
      </figure>
    </div>
    <div className="my-12 border-t border-line sm:my-16">
      {project.sections.map(([heading, body], i) => <section key={heading} ref={reveal} className={`group relative grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-5 ${rise}`}>
        <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-14 origin-left bg-accent/65 motion-safe:group-data-[in-view=true]:animate-[trace-in_800ms_var(--ease-interface)_both]"/>
        <h2 className="flex items-baseline gap-3 font-display text-2xl tracking-tight sm:col-span-4"><span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>{heading}</h2>
        <p className="max-w-2xl text-muted sm:col-span-8">{body}</p>
      </section>)}
    </div>
    <WorkWithMe />
  </article>
}

function About() {
  return <div className={`${shell} py-12 sm:py-16`}>
    <PageIntro kicker="About" heading="I’m Festus Abboah."><p>I’m a mobile and full-stack product engineer based in Kumasi, Ghana, and the founder of <a href="https://myabhode.com" className="font-semibold text-accent underline underline-offset-4">ABHODE</a>.</p></PageIntro>
    <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-8">
        <section ref={reveal} className={rise}><h2 className="font-display text-3xl tracking-tight">What I build</h2><p className="mt-3 max-w-xl text-muted">I design and ship complete systems across mobile, web, backend and AI. I’ve spent 3+ years building for teams in Ghana and clients in the US, Canada and Australia.</p></section>
        <section ref={reveal} style={beat(70)} className={rise}><h2 className="font-display text-3xl tracking-tight">Education</h2><p className="mt-3 text-muted">BSc Computer Science, KNUST (2026)</p></section>
        <section ref={reveal} style={beat(140)} className={rise}><h2 className="font-display text-3xl tracking-tight">Stack</h2><ul className="mt-3 flex flex-wrap gap-2">{stack.map(tool => <li key={tool} className="rounded-full border border-line bg-panel px-3 py-1 text-sm">{tool}</li>)}</ul></section>
      </div>
      <div ref={reveal} className={`lg:col-span-4 ${rise}`}><AvailabilityPanel /></div>
    </div>
    <div className="mt-12"><WorkWithMe /></div>
  </div>
}

const input = 'mt-1.5 w-full min-w-0 rounded-md border border-line bg-paper px-3 py-2.5 text-base text-ink min-h-12 hover:border-accent'
function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', type: '', message: '' })
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null)
  const [feedback, setFeedback] = useState('')
  const [copying, setCopying] = useState(false)
  const change = (key: keyof typeof fields, value: string) => {
    setFields(prev => ({ ...prev, [key]: value }))
    setDraft(null)
    setFeedback('')
  }
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback('')
    setDraft({ subject: `${fields.type} inquiry from ${fields.name}`, body: `Hi Festus,\n\n${fields.message}\n\n${fields.name}\n${fields.email}` })
  }
  async function copyDraft() {
    if (!draft) return
    setCopying(true)
    setFeedback('')
    try {
      await navigator.clipboard.writeText(`Subject: ${draft.subject}\n\n${draft.body}`)
      setFeedback('Draft copied. Nothing has been sent.')
    } catch {
      setFeedback('Could not copy the draft. Open it in your email app or email me directly.')
    } finally {
      setCopying(false)
    }
  }
  return <div className={`${shell} py-12 sm:py-16`}>
    <PageIntro kicker="Contact" heading="Let’s talk."><p>Tell me about the role or what you’re looking to build.</p></PageIntro>
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <form onSubmit={prepare} ref={reveal} aria-describedby="form-note" className={`grid gap-5 rounded-xl border border-line bg-panel p-5 sm:grid-cols-2 sm:p-7 lg:col-span-8 ${rise}`}>
        <p id="form-note" className="text-muted sm:col-span-2">This form prepares an email draft. It has no sending backend and won’t submit or store your details.</p>
        <label className="text-sm font-semibold">Name<input required autoComplete="name" className={input} value={fields.name} onChange={e => change('name', e.target.value)}/></label>
        <label className="text-sm font-semibold">Email<input required autoComplete="email" type="email" className={input} value={fields.email} onChange={e => change('email', e.target.value)}/></label>
        <label className="text-sm font-semibold sm:col-span-2">Role or contract<select required className={input} value={fields.type} onChange={e => change('type', e.target.value)}><option value="">Select an option</option><option>Full-time role</option><option>Contract build</option></select></label>
        <label className="text-sm font-semibold sm:col-span-2">Message<textarea required rows={5} className={input} value={fields.message} onChange={e => change('message', e.target.value)}/></label>
        <div className="sm:col-span-2"><button className={`${primary} cursor-pointer`} type="submit">Prepare email <Icon name="arrow" size={16}/></button></div>
        <p role="status" className={draft ? 'text-sm font-semibold text-muted sm:col-span-2' : 'sr-only'}>{draft ? feedback || 'Draft ready. Nothing has been sent.' : ''}</p>
        {draft && <div className={`-mt-3 flex flex-wrap gap-3 sm:col-span-2 ${enter}`}>
            <a className={secondary} href={`mailto:${email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open in email app <Icon name="diagonal" size={15}/></a>
            <button type="button" className={`${secondary} cursor-pointer disabled:cursor-wait`} onClick={copyDraft} disabled={copying}>{copying ? 'Copying…' : 'Copy draft'}</button>
        </div>}
      </form>
      <aside ref={reveal} style={beat(90)} className={`rounded-xl border border-line p-5 sm:p-6 lg:col-span-4 ${rise}`}>
        <h2 className="font-display text-2xl tracking-tight">Email me directly</h2>
        <a href={`mailto:${email}`} className={`${textLink} break-all text-sm`}>{email}</a>
        <p className="mt-3 text-muted">{contract}.</p>
        <div className="mt-3 flex flex-wrap gap-x-5 border-t border-line pt-2 text-sm"><a className={textLink} href={linkedin}>LinkedIn <Icon name="diagonal" size={15}/></a><a className={textLink} href={github}>GitHub <Icon name="diagonal" size={15}/></a></div>
      </aside>
    </div>
  </div>
}

function Policy({ privacy }: { privacy: boolean }) {
  return <section className={`${shell} py-12 sm:py-16`}>
    <PageIntro kicker="Site information" heading={privacy ? 'Privacy' : 'Accessibility'}/>
    <div ref={reveal} className={`max-w-2xl space-y-5 text-muted ${rise}`}>
      {privacy ? <>
        <p>This site does not include analytics, tracking scripts or advertising cookies. Your theme preference is saved in your browser if storage is available.</p>
        <p>The contact form prepares an email draft on this page. It does not send or store your details. If you open the draft and send it, your email provider handles delivery.</p>
        <p>Fonts are loaded from Google Fonts. External sites linked from this portfolio have their own privacy policies.</p>
      </> : <>
        <p>This site is designed for keyboard navigation, visible focus and readable contrast. Your device’s reduced-motion setting turns off the motion effects. A skip link takes you directly to the main content.</p>
        <p>If something prevents you from accessing a page or project, please email me. Include the page and what you were trying to do so I can look into it.</p>
      </>}
      <a className={`${textLink} break-all`} href={`mailto:${email}`}>{email}</a>
    </div>
  </section>
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const project = featured.find(p => path === `/work/${p.id}`)
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('fa-theme')
      if (saved) return saved === 'dark'
    } catch { /* Theme still works without storage. */ }
    return true
  })
  useLayoutEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const titles: Record<string, string> = { '/work': 'Work', '/about': 'About', '/contact': 'Contact', '/accessibility': 'Accessibility', '/privacy': 'Privacy' }
  useEffect(() => {
    if (path !== '/') document.title = `${project?.name || titles[path] || 'Page not found'} — Festus Abboah`
  }, [path, project])
  function toggle() {
    setDark(!dark)
    try { localStorage.setItem('fa-theme', dark ? 'light' : 'dark') } catch { /* Browser storage is optional. */ }
  }
  const page = project ? <CaseStudy project={project}/> : path === '/' ? <Home/> : path === '/work' ? <Work/> : path === '/about' ? <About/> : path === '/contact' ? <Contact/> : path === '/accessibility' || path === '/privacy' ? <Policy privacy={path === '/privacy'}/> : <div className={`${shell} py-14 sm:py-20`}>
    <PageIntro kicker="Error 404" heading="Page not found."><p>That page may have moved, or the address may be incorrect.</p></PageIntro>
    <a href="/" className={primary}><Icon name="back" size={16}/> Back to Home</a>
  </div>
  return <div className="flex min-h-screen flex-col">
    <a href="#main" className="sr-only z-50 rounded-md bg-accent p-3 text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <Header path={path} dark={dark} toggle={toggle}/>
    <main id="main" tabIndex={-1} className="flex-1 scroll-mt-32">{page}</main>
    <Footer />
  </div>
}
