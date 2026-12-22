import { useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, BarChart3,
  Blocks, BriefcaseBusiness, Building2, Check, ChevronDown, CircleDollarSign,
  Clapperboard, Code2, Compass, Factory, FileText, Film, GraduationCap,
  Headphones, HeartPulse, Landmark, Layers3, Menu, MessageSquare, Network,
  Play, Plug, Radio, Rocket, Scale, Search, ShieldCheck, ShoppingBag,
  Sparkles, Star, Truck, Users, WandSparkles, Workflow, X, Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Industry = { name: string; description: string; example: string; icon: LucideIcon }
type Agent = { name: string; description: string; category: string; integrations: string[]; rating: string; icon: LucideIcon; tone: string }

const industries: Industry[] = [
  { name: 'Marketing & advertising', description: 'Turn campaign signals into sharper creative and stronger results.', example: 'Campaign Strategist', icon: Radio },
  { name: 'Film & media production', description: 'Keep complex productions moving from first brief to final cut.', example: 'Production Planner', icon: Clapperboard },
  { name: 'Construction & real estate', description: 'Coordinate projects, people, and property with less friction.', example: 'Project Coordinator', icon: Building2 },
  { name: 'Software & technology', description: 'Help product and engineering teams ship with more focus.', example: 'Product Launch Agent', icon: Code2 },
  { name: 'Healthcare', description: 'Give care teams more time for the work that matters most.', example: 'Care Operations Assistant', icon: HeartPulse },
  { name: 'Finance & accounting', description: 'Make reporting, reconciliations, and analysis more dependable.', example: 'Finance Reporting Agent', icon: Landmark },
  { name: 'Retail & e-commerce', description: 'Deliver better shopping experiences at every touchpoint.', example: 'Commerce Growth Agent', icon: ShoppingBag },
  { name: 'Manufacturing', description: 'Connect production plans to the realities on your floor.', example: 'Supply Planner', icon: Factory },
  { name: 'Logistics', description: 'Keep shipments, schedules, and customer updates in sync.', example: 'Dispatch Coordinator', icon: Truck },
  { name: 'Education', description: 'Support educators and learners through everyday workflows.', example: 'Student Success Agent', icon: GraduationCap },
  { name: 'Legal & professional services', description: 'Reduce admin around research, documents, and client work.', example: 'Matter Research Agent', icon: Scale },
  { name: 'Hospitality', description: 'Make each guest journey feel personal and well coordinated.', example: 'Guest Experience Agent', icon: BriefcaseBusiness },
]

const agents: Agent[] = [
  { name: 'Growth Marketing Agent', description: 'Find the next growth opportunity and turn it into a campaign your team can act on.', category: 'Marketing', integrations: ['HubSpot', 'Google Drive', '+2'], rating: '4.9', icon: Rocket, tone: 'mint' },
  { name: 'Construction Project Coordinator', description: 'Bring project updates, documents, and next steps together before anything slips.', category: 'Construction', integrations: ['Slack', 'Procore', '+1'], rating: '4.8', icon: Building2, tone: 'sand' },
  { name: 'Production Planning Agent', description: 'Coordinate schedules, resources, and production changes across your crew.', category: 'Production', integrations: ['Notion', 'Google Drive', '+3'], rating: '4.9', icon: Film, tone: 'blue' },
  { name: 'Customer Support Agent', description: 'Resolve common requests with helpful answers grounded in your knowledge base.', category: 'Customer experience', integrations: ['Intercom', 'Slack', '+2'], rating: '4.9', icon: Headphones, tone: 'peach' },
  { name: 'Sales Research Agent', description: 'Prepare your team with timely account context and thoughtful outreach briefs.', category: 'Sales', integrations: ['Salesforce', 'Gmail', '+1'], rating: '4.8', icon: Search, tone: 'blue' },
  { name: 'Finance Reporting Agent', description: 'Turn finance data into clear monthly summaries and review-ready reports.', category: 'Finance', integrations: ['QuickBooks', 'Sheets', '+2'], rating: '4.9', icon: BarChart3, tone: 'mint' },
  { name: 'Recruiting Coordinator', description: 'Keep candidate communication, interview plans, and hiring teams aligned.', category: 'People', integrations: ['Slack', 'Calendar', '+2'], rating: '4.7', icon: Users, tone: 'sand' },
  { name: 'Operations Analyst', description: 'Surface patterns in everyday operations and recommend what to improve next.', category: 'Operations', integrations: ['PostgreSQL', 'Notion', '+3'], rating: '4.8', icon: Activity, tone: 'peach' },
]

const integrations = ['Slack', 'Gmail', 'Microsoft Teams', 'Google Drive', 'Salesforce', 'HubSpot', 'Jira', 'Notion', 'Shopify', 'QuickBooks', 'PostgreSQL']
const capabilities = [
  { title: 'Company knowledge', text: 'Ground every answer in the information your team already trusts.', icon: Compass },
  { title: 'Tool permissions', text: 'Choose exactly what an agent can see and do across connected tools.', icon: ShieldCheck },
  { title: 'Human approvals', text: 'Keep your people in control of important decisions and actions.', icon: Check },
  { title: 'Multi-agent workflows', text: 'Bring specialized agents together to complete work end to end.', icon: Workflow },
  { title: 'Monitoring & audit trails', text: 'See what happened, when it happened, and what informed the result.', icon: FileText },
  { title: 'Agent evaluations', text: 'Understand quality over time with clear, practical performance signals.', icon: BadgeCheck },
  { title: 'Cost tracking', text: 'Keep usage visible and make informed decisions as you scale.', icon: CircleDollarSign },
  { title: 'Team collaboration', text: 'Share useful agents and workflows across the people who need them.', icon: Users },
]
const examples = [
  { name: 'Marketing agency', verb: 'Manage client campaigns', copy: 'Build channel plans, summarize performance, and keep every client in the loop.', icon: Radio },
  { name: 'Construction company', verb: 'Promote new developments', copy: 'Shape launch messaging for new properties and reach the right local audience.', icon: Building2 },
  { name: 'Production company', verb: 'Promote films and projects', copy: 'Coordinate release campaigns, press moments, and audience engagement.', icon: Film },
  { name: 'Software company', verb: 'Launch product campaigns', copy: 'Translate product value into launch plans that reach the right teams.', icon: Code2 },
  { name: 'Retail company', verb: 'Create promotional campaigns', copy: 'Plan timely promotions around products, seasons, and customer needs.', icon: ShoppingBag },
]

function Logo({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label="AgentForge home"><span className="brand-mark"><Blocks size={19} strokeWidth={2.2} /></span><span>agent<span>forge</span></span></a>
}

function SectionTitle({ eyebrow, title, description, light = false }: { eyebrow: string; title: string; description?: string; light?: boolean }) {
  return <div className={`section-title ${light ? 'section-title-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function App() {
  const [activeExample, setActiveExample] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const showNotice = (message = 'Thanks for your interest — AgentForge is coming soon.') => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3200)
  }
  const navLinks = [['Marketplace', '#agents'], ['How it works', '#how-it-works'], ['Industries', '#industries'], ['Developers', '#developers'], ['Pricing', '#pricing']]

  return (
    <main id="top">
      <header className="site-header">
        <div className="nav-wrap"><Logo />
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="mobile-signin" href="#pricing" onClick={() => { setMenuOpen(false); showNotice('Sign in will be available when AgentForge launches.') }}>Sign in</a>
          </nav>
          <div className="nav-actions"><button className="text-button signin" onClick={() => showNotice('Sign in will be available when AgentForge launches.')}>Sign in</button><a className="button button-small button-accent" href="#pricing">Get started <ArrowUpRight size={15} /></a></div>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero dark-section">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy"><span className="hero-kicker"><span className="status-dot" /> THE UNIVERSAL AI AGENT MARKETPLACE</span>
            <h1>AI agents for <span>every business.</span></h1>
            <p>Discover, install, and customize intelligent agents that work across your industry and help your team get more done.</p>
            <div className="hero-actions"><a className="button button-accent" href="#agents">Explore AI agents <ArrowRight size={17} /></a><a className="button button-ghost" href="#how-it-works"><span className="play-icon"><Play size={12} fill="currentColor" /></span> See how it works</a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>One place for every workflow</strong><small>Specialized agents. Your business context.</small></div></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of connected AI agent workflows">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="connector connector-a" /><div className="connector connector-b" /><div className="connector connector-c" /><div className="connector connector-d" />
            <div className="central-workflow"><div className="central-top"><span className="sparkle-box"><Sparkles size={16} /></span><span>WORKSPACE FLOW</span><span className="live-dot" /></div><div className="central-title">Campaign launch</div><div className="central-sub">5 agents · 12 tasks coordinated</div><div className="workflow-progress"><span /></div><div className="central-bottom"><span><Check size={12} /> 8 complete</span><span>2 in progress</span></div></div>
            <div className="agent-float card-marketing"><span className="mini-icon mint"><Radio size={15} /></span><div><strong>Marketing Agent</strong><small><span className="tiny-dot green" /> Reviewing business data</small></div><span className="card-menu">···</span></div>
            <div className="agent-float card-construction"><span className="mini-icon sand"><Building2 size={15} /></span><div><strong>Construction Project</strong><small><span className="tiny-dot blue-dot" /> Connected to company tools</small></div></div>
            <div className="agent-float card-production"><span className="mini-icon blue"><Film size={15} /></span><div><strong>Production Planning</strong><small><span className="tiny-dot green" /> Workflow completed</small></div><span className="check-bubble"><Check size={11} /></span></div>
            <div className="agent-float card-sales"><span className="mini-icon peach"><ArrowUpRight size={15} /></span><div><strong>Sales Agent</strong><small><span className="tiny-dot orange" /> Awaiting approval</small></div></div>
            <div className="agent-float card-support"><span className="mini-icon lilac"><Headphones size={15} /></span><div><strong>Customer Support</strong><small>Knowledge base synced</small></div></div>
            <div className="agent-float card-finance"><span className="mini-icon green"><CircleDollarSign size={15} /></span><div><strong>Finance Agent</strong><small>Report ready to review</small></div></div>
            <div className="connection-label"><span className="tiny-dot green" /> All systems connected</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>MADE FOR TEAMS WHO DO</span><div className="hero-industries"><span>Build</span><i /> <span>Care</span><i /> <span>Create</span><i /> <span>Move</span><i /> <span>Grow</span></div><a href="#industries">Find your industry <ArrowDownRight size={15} /></a></div>
      </section>

      <section className="integrations-section"><div className="container integrations-inner"><div className="integration-heading"><span className="eyebrow">PLAYS WELL WITH OTHERS</span><h2>Works with the tools your business already uses.</h2><p>Discover intelligent agents that adapt to your industry, connect to the tools you already use, and help your team complete real business workflows.</p></div><div className="integration-cloud">{integrations.map((name, i) => <div className="integration-pill" key={name}><span className={`integration-glyph glyph-${i % 6}`}>{name.slice(0, 1)}</span>{name}</div>)}</div></div></section>

      <section className="industries-section section-pad" id="industries"><div className="container"><SectionTitle eyebrow="ONE MARKETPLACE · EVERY INDUSTRY" title="Built for the way your industry works." description="Purpose-built expertise, ready to adapt to the way your team gets things done." /><div className="industry-grid">{industries.map(({ name, description, example, icon: Icon }, index) => <article className="industry-card" key={name}><div className={`industry-icon industry-tone-${index % 4}`}><Icon size={19} strokeWidth={1.8} /></div><span className="industry-index">{String(index + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{description}</p><div className="industry-example"><span>EXAMPLE AGENT</span><strong>{example}</strong><ArrowUpRight size={15} /></div></article>)}</div><div className="industry-note"><span className="note-icon"><WandSparkles size={17} /></span><p>Don't see your industry? <strong>Agents are adaptable by design.</strong> Start with a workflow that matters to you.</p><a href="#customize">See how <ArrowRight size={15} /></a></div></div></section>

      <section className="agents-section section-pad" id="agents"><div className="container"><div className="section-heading-row"><SectionTitle eyebrow="THE AGENT CATALOG" title="Find an agent for any business workflow." description="A growing collection of specialists, each built to solve a real job to be done." /><a className="underlined-link" href="#pricing">Explore the collection <ArrowRight size={16} /></a></div><div className="agent-grid">{agents.map(({ name, description, category, integrations: tools, rating, icon: Icon, tone }) => <article className="catalog-card" key={name}><div className="catalog-top"><span className={`catalog-icon ${tone}`}><Icon size={19} /></span><span className="rating"><Star size={13} fill="currentColor" /> {rating}</span></div><span className="category-label">{category}</span><h3>{name}</h3><p>{description}</p><div className="catalog-tools">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div><a className="catalog-link" href="#pricing" onClick={() => showNotice(`${name} details are coming soon.`)}>Learn more <ArrowRight size={15} /></a></article>)}</div><div className="agent-footnote"><span><ShieldCheck size={16} /> Every agent is reviewed for quality and transparency.</span><a href="#how-it-works">How the catalog works <ArrowRight size={15} /></a></div></div></section>

      <section className="how-section section-pad" id="how-it-works"><div className="container"><SectionTitle eyebrow="SIMPLE BY DESIGN" title="From idea to useful AI agent in minutes." description="Start small. Bring your tools and context. Keep your team in control at every step." /><div className="steps-row">{[
        { title: 'Choose an agent', text: 'Find a specialist for a workflow your team wants to improve.', icon: Search },
        { title: 'Connect your tools', text: 'Bring in the apps and information the agent needs to work.', icon: Plug },
        { title: 'Configure your rules', text: 'Set the context, boundaries, and approval points that fit you.', icon: SlidersIcon },
        { title: 'Let the agent work', text: 'Put a capable teammate on the task and stay in the loop.', icon: Zap },
      ].map(({ title, text, icon: Icon }, i) => <article className="step-card" key={title}><div className="step-top"><span className="step-number">0{i + 1}</span><span className="step-icon"><Icon size={20} /></span></div><h3>{title}</h3><p>{text}</p>{i < 3 && <span className="step-connector" />}</article>)}</div></div></section>

      <section className="custom-section section-pad" id="customize"><div className="container custom-layout"><div className="custom-copy"><span className="eyebrow">ONE AGENT · MANY POSSIBILITIES</span><h2>Agents that adapt to your business.</h2><p>The right agent understands your goals, language, and way of working. Customize a specialist around your world—not the other way around.</p><div className="custom-points"><span><Check size={15} /> Industry-aware context</span><span><Check size={15} /> Your team's rules and voice</span><span><Check size={15} /> Workflows shaped around you</span></div><a className="underlined-link" href="#agents">Explore adaptable agents <ArrowRight size={16} /></a></div><div className="custom-demo"><div className="demo-head"><div><span className="demo-label">MEET YOUR SPECIALIST</span><h3><span className="catalog-icon mint"><Radio size={18} /></span> Marketing Agent</h3></div><span className="adapt-badge"><Sparkles size={13} /> Adapts to you</span></div><div className="demo-body"><div className="demo-tabs" role="tablist" aria-label="Choose a business type">{examples.map(({ name, icon: Icon }, i) => <button key={name} role="tab" aria-selected={activeExample === i} className={activeExample === i ? 'active' : ''} onClick={() => setActiveExample(i)}><Icon size={15} /><span>{name}</span><ChevronDown size={13} className="tab-chevron" /></button>)}</div><div className="demo-result" role="tabpanel"><div className="result-icon">{(() => { const Icon = examples[activeExample].icon; return <Icon size={21} /> })()}</div><div><span>YOUR MARKETING AGENT CAN</span><h4>{examples[activeExample].verb.toLowerCase()}</h4><p>{examples[activeExample].copy}</p></div><ArrowUpRight className="result-arrow" size={17} /></div><div className="demo-footer"><span><span className="tiny-dot green" /> Tailored for {examples[activeExample].name.toLowerCase()}</span><span>Example workflow <ArrowRight size={13} /></span></div></div></div></div></section>

      <section className="capabilities-section section-pad" id="capabilities"><div className="container"><SectionTitle eyebrow="BUILT FOR REAL-WORLD WORK" title="Everything you need to use AI agents with confidence." description="Powerful by design, practical by default. Give agents the structure to be genuinely useful." /><div className="capability-grid">{capabilities.map(({ title, text, icon: Icon }) => <article className="capability-card" key={title}><div className="capability-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="capability-arrow" size={15} /></article>)}</div></div></section>

      <section className="developers-section section-pad" id="developers"><div className="container developer-layout"><div className="developer-copy"><span className="eyebrow">FOR THE PEOPLE WHO BUILD</span><h2>Build an agent once. Make it useful to businesses everywhere.</h2><p>Bring your domain expertise to a marketplace of companies looking for exactly what you know how to do. Publish a specialist and let the right teams find it.</p><a className="button button-dark" href="#pricing" onClick={() => showNotice('Developer publishing is coming soon.')}>Meet the builder community <ArrowRight size={16} /></a><div className="developer-promise"><span><Check size={14} /> Reach more businesses</span><span><Check size={14} /> Learn from real feedback</span></div></div><div className="developer-panel"><div className="panel-top"><div><span className="panel-overline">AGENT SNAPSHOT</span><strong>Campaign Intelligence</strong></div><span className="published-pill"><span className="tiny-dot green" /> Published</span></div><div className="panel-meta"><span><span className="catalog-icon mint"><Radio size={16} /></span> Marketing & growth</span><span>Updated 2 days ago</span></div><div className="performance-title">Agent performance <span>Last 30 days <ChevronDown size={13} /></span></div><div className="chart"><div className="chart-y"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div><div className="chart-lines"><i /><i /><i /><i /><svg viewBox="0 0 480 116" preserveAspectRatio="none" aria-label="Performance trend rising over the last 30 days"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#56d6ad" stopOpacity=".23"/><stop offset="100%" stopColor="#56d6ad" stopOpacity="0"/></linearGradient></defs><path d="M0 94 C34 88 39 79 70 82 S112 66 137 72 S176 52 205 60 S245 51 272 45 S307 54 335 35 S375 39 398 26 S438 31 480 10 V116 H0Z" fill="url(#chartFill)"/><path d="M0 94 C34 88 39 79 70 82 S112 66 137 72 S176 52 205 60 S245 51 272 45 S307 54 335 35 S375 39 398 26 S438 31 480 10" fill="none" stroke="#49c69e" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div></div><div className="panel-stats"><div><strong>1,284</strong><span>Installations</span><small><ArrowUpRight size={12} /> 18% this month</small></div><div><strong>4.9<span className="stat-star">★</span></strong><span>Average rating</span><small>From 236 reviews</small></div><div><strong>96.8%</strong><span>Successful runs</span><small><ArrowUpRight size={12} /> 3.2% this month</small></div></div><div className="feedback-quote"><MessageSquare size={15} /><p>“Finally, an agent that understands how our team actually plans campaigns.”</p><span>— Growth team, 24-person agency</span></div></div></div></section>

      <section className="cta-section" id="pricing"><div className="container cta-inner"><div className="cta-orb orb-left" /><div className="cta-orb orb-right" /><span className="cta-kicker"><span className="status-dot" /> WORK BETTER, TOGETHER</span><h2>Whatever your business does,<br /><span>there is an agent for it.</span></h2><p>Start with one workflow and give your team an intelligent teammate that grows with your business.</p><div className="cta-actions"><a className="button button-accent" href="#agents">Explore the agents <ArrowRight size={16} /></a><button className="button button-ghost" onClick={() => showNotice('You’re on the list. We’ll be in touch when AgentForge launches.')}>Get started <ArrowUpRight size={15} /></button></div><span className="cta-note"><ShieldCheck size={14} /> No commitment. Just a better way to work.</span></div></section>

      <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo light /><p>Intelligent teammates for every kind of business.</p><div className="social-links"><a href="#footer" aria-label="LinkedIn" onClick={(event) => { event.preventDefault(); showNotice('Follow AgentForge on LinkedIn — coming soon.') }}>in</a><a href="#footer" aria-label="GitHub" onClick={(event) => { event.preventDefault(); showNotice('AgentForge on GitHub — coming soon.') }}><Code2 size={16} /></a></div></div><div className="footer-column"><strong>Explore</strong><a href="#agents">Marketplace</a><a href="#industries">Industries</a><a href="#how-it-works">How it works</a><a href="#developers">Developers</a><a href="#pricing">Pricing</a></div><div className="footer-column"><strong>Resources</strong><a href="#capabilities">Security</a><a href="#how-it-works">Documentation</a><a href="#pricing" onClick={() => showNotice('Contact AgentForge — coming soon.')}>Contact</a></div><div className="footer-column"><strong>Company</strong><a href="#pricing" onClick={() => showNotice('Privacy information will be available at launch.')}>Privacy</a><a href="#pricing" onClick={() => showNotice('Terms will be available at launch.')}>Terms</a><a href="#developers">For builders</a></div><div className="footer-news"><span className="footer-news-icon"><Network size={16} /></span><strong>Good work, getting better.</strong><p>New ways to put agents to work, from the AgentForge team.</p><a href="#pricing" onClick={() => showNotice('Updates are coming soon.')}>Get product updates <ArrowRight size={14} /></a></div></div><div className="footer-bottom"><span>© 2026 AgentForge. All rights reserved.</span><span>Made for the work that moves business forward <span className="footer-heart">✳</span></span></div></div></footer>
      {notice && <div className="toast" role="status"><span className="toast-check"><Check size={15} /></span>{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button></div>}
    </main>
  )
}

function SlidersIcon({ size = 20 }: { size?: number }) { return <Layers3 size={size} /> }

export default App
