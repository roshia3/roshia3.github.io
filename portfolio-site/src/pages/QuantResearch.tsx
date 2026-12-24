import { ArrowUpRight, Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

// ─── Design tokens ─────────────────────────────────────────────────────────

const C = {
  obsidian:       '#101715',
  deepForest:     '#1D302A',
  forestCharcoal: '#17221F',
  porcelain:      '#F2F3EF',
  sageMist:       '#B3C6B5',
  steelBlue:      '#8295A5',
  dustyPlum:      '#766A82',
  silverFog:      '#C8CCCA',
  rule:           'rgba(200,204,202,0.08)',
  ruleAccent:     'rgba(179,198,181,0.15)',
}

const PDF_PATH = '/papers/nvda-ml-research.pdf'
const GITHUB_URL = 'https://github.com/roshia3/nvda-ml-forecasting'
const YAHOO_URL  = 'https://finance.yahoo.com/quote/NVDA/history/'

// ─── Scroll-reveal ──────────────────────────────────────────────────────────

function useReveal(margin = '-6% 0px') {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { rootMargin: margin }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [margin])
  return { ref, visible }
}

function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string
}) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  )
}

// ─── Primitives ─────────────────────────────────────────────────────────────

function Rule({ accent = false }: { accent?: boolean }) {
  return <div className="w-full h-px" style={{ background: accent ? C.ruleAccent : C.rule }} />
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.22em] uppercase font-medium mb-5" style={{ color: C.steelBlue }}>
      {children}
    </p>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8 leading-tight"
      style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.porcelain }}>
      {children}
    </h2>
  )
}

// ─── Hero artwork (preserved) ───────────────────────────────────────────────

function HeroVisual() {
  return (
    <div className="w-full overflow-hidden" style={{ position: 'relative', maxHeight: '420px' }}>
      <img
        src="/images/quant-hero-artwork.webp"
        alt="Quantitative research — abstract computational waves"
        className="w-full object-cover object-center"
        style={{ maxHeight: '420px', display: 'block' }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0e1612)' }} />
    </div>
  )
}

// ─── NVDA stock chart (preserved) ──────────────────────────────────────────

function NvdaChart() {
  return (
    <div className="w-full relative overflow-hidden" style={{ border: `1px solid ${C.rule}` }}>
      <img
        src="/images/nvda-stock.webp"
        alt="NVIDIA (NVDA) historical stock price chart 2020–2025"
        className="w-full object-contain object-top block"
      />
    </div>
  )
}

// ─── Research pipeline (preserved, with updated steps) ─────────────────────

const PIPELINE_STEPS = [
  'Historical Data\nCollection',
  'Preprocessing',
  'Feature\nEngineering',
  'Chronological\nSplit',
  'Cross-\nValidation',
  'Model\nTraining',
  'Evaluation',
]

function Pipeline() {
  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="hidden md:flex items-center gap-0 min-w-max mx-auto">
        {PIPELINE_STEPS.map((step, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center justify-center text-center px-4 py-3"
              style={{ border: `1px solid ${C.ruleAccent}`, background: 'rgba(179,198,181,0.03)', minWidth: '100px' }}>
              <span className="text-[9px] tracking-[0.18em] uppercase font-medium leading-tight"
                style={{ color: C.sageMist, whiteSpace: 'pre-line' }}>{step}</span>
            </div>
            {i < PIPELINE_STEPS.length - 1 && (
              <div className="flex items-center px-1">
                <div className="w-5 h-px" style={{ background: C.ruleAccent }} />
                <svg width="6" height="8" viewBox="0 0 6 8" fill="none" style={{ marginLeft: '-1px' }}>
                  <path d="M0 0L6 4L0 8" stroke={C.sageMist} strokeOpacity="0.4" strokeWidth="1" fill="none" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="md:hidden flex flex-col items-start gap-0">
        {PIPELINE_STEPS.map((step, i) => (
          <div key={i} className="flex flex-col items-start">
            <div className="px-4 py-2.5 w-full"
              style={{ border: `1px solid ${C.ruleAccent}`, background: 'rgba(179,198,181,0.03)' }}>
              <span className="text-[9px] tracking-[0.18em] uppercase font-medium"
                style={{ color: C.sageMist }}>{step.replace('\n', ' ')}</span>
            </div>
            {i < PIPELINE_STEPS.length - 1 && (
              <div className="flex flex-col items-start pl-5 py-0.5">
                <div className="w-px h-3" style={{ background: C.ruleAccent }} />
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none" style={{ marginTop: '-1px' }}>
                  <path d="M0 0L4 6L8 0" stroke={C.sageMist} strokeOpacity="0.4" strokeWidth="1" fill="none" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Cross-validation diagram (SVG, palette-matched) ───────────────────────

function CrossValidationDiagram() {
  const folds = [1, 2, 3, 4, 5]
  const totalCols = 12 // notional columns across training window
  const getTrainEnd  = (fold: number) => 4 + fold * 1.2
  const getValStart  = (fold: number) => getTrainEnd(fold) + 0.3
  const getValEnd    = (fold: number) => getValStart(fold) + 1.2

  return (
    <div className="w-full">
      {/* Legend */}
      <div className="flex flex-wrap gap-5 mb-5">
        {[
          { color: 'rgba(130,149,165,0.45)', label: 'Training' },
          { color: 'rgba(179,198,181,0.12)', label: 'Gap (1 obs.)' },
          { color: 'rgba(179,198,181,0.65)', label: 'Validation' },
          { color: 'rgba(200,204,202,0.08)', label: 'Future (unused)' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-4 h-3 rounded-sm" style={{ background: color, border: `1px solid rgba(200,204,202,0.15)` }} />
            <span className="text-[9px] tracking-[0.14em] uppercase" style={{ color: C.silverFog }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Fold rows */}
      <div className="flex flex-col gap-2">
        {folds.map((fold) => {
          const trainEnd  = getTrainEnd(fold)
          const valStart  = getValStart(fold)
          const valEnd    = getValEnd(fold)
          const trainPct  = (trainEnd / totalCols) * 100
          const gapPct    = ((valStart - trainEnd) / totalCols) * 100
          const valPct    = ((valEnd - valStart) / totalCols) * 100
          const futurePct = ((totalCols - valEnd) / totalCols) * 100

          return (
            <div key={fold} className="flex items-center gap-3">
              <span className="text-[9px] tracking-[0.14em] uppercase shrink-0 w-10 text-right"
                style={{ color: C.steelBlue }}>F{fold}</span>
              <div className="flex-1 flex h-6 overflow-hidden" style={{ border: `1px solid rgba(200,204,202,0.07)` }}>
                <div style={{ width: `${trainPct}%`, background: 'rgba(130,149,165,0.45)' }} />
                <div style={{ width: `${gapPct}%`, background: 'rgba(179,198,181,0.12)' }} />
                <div style={{ width: `${valPct}%`, background: 'rgba(179,198,181,0.65)' }} />
                <div style={{ width: `${futurePct}%`, background: 'rgba(200,204,202,0.06)' }} />
              </div>
            </div>
          )
        })}
      </div>
      <p className="text-[9px] mt-3 font-light" style={{ color: 'rgba(200,204,202,0.3)' }}>
        Each fold expands the training window chronologically. A one-observation gap separates each training partition from its validation period.
      </p>
    </div>
  )
}

// ─── Grouped bar chart (training vs testing accuracy) ──────────────────────

const ACC_DATA = [
  { label: 'Baseline',    train: 54.67, test: 52.82, gap: 1.85 },
  { label: 'Log. Reg.',   train: 54.50, test: 54.15, gap: 0.35 },
  { label: 'Rnd. Forest', train: 69.92, test: 52.16, gap: 17.76 },
]

function AccuracyBarChart() {
  const maxVal = 75
  const barW = 28
  const groupGap = 20
  const barGap = 4
  const paddingLeft = 44
  const paddingBottom = 32
  const paddingTop = 16
  const chartHeight = 180
  const groupWidth = barW * 2 + barGap + groupGap
  const svgWidth = paddingLeft + ACC_DATA.length * groupWidth + 10

  const yLines = [50, 55, 60, 65, 70]

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${svgWidth} ${chartHeight + paddingBottom + paddingTop}`}
        className="w-full"
        style={{ maxWidth: '520px' }}
        role="img"
        aria-label="Grouped bar chart comparing training and testing accuracy for each model"
      >
        {/* Y grid lines */}
        {yLines.map(y => {
          const yPx = paddingTop + chartHeight - ((y / maxVal) * chartHeight)
          return (
            <g key={y}>
              <line x1={paddingLeft} y1={yPx} x2={svgWidth - 4} y2={yPx}
                stroke="rgba(200,204,202,0.07)" strokeWidth="1" strokeDasharray="3 4" />
              <text x={paddingLeft - 6} y={yPx + 3.5} textAnchor="end"
                fontSize="7" fill="rgba(200,204,202,0.35)">{y}%</text>
            </g>
          )
        })}

        {/* Bars */}
        {ACC_DATA.map((d, i) => {
          const gx = paddingLeft + i * groupWidth
          const trainH = (d.train / maxVal) * chartHeight
          const testH  = (d.test  / maxVal) * chartHeight
          const trainY = paddingTop + chartHeight - trainH
          const testY  = paddingTop + chartHeight - testH
          const labelY = paddingTop + chartHeight + 14

          return (
            <g key={d.label}>
              {/* Train bar */}
              <rect x={gx} y={trainY} width={barW} height={trainH}
                fill="rgba(130,149,165,0.55)" rx="1" />
              <text x={gx + barW / 2} y={trainY - 3} textAnchor="middle"
                fontSize="6.5" fill="rgba(130,149,165,0.8)">{d.train.toFixed(1)}</text>

              {/* Test bar */}
              <rect x={gx + barW + barGap} y={testY} width={barW} height={testH}
                fill="rgba(179,198,181,0.55)" rx="1" />
              <text x={gx + barW + barGap + barW / 2} y={testY - 3} textAnchor="middle"
                fontSize="6.5" fill="rgba(179,198,181,0.8)">{d.test.toFixed(1)}</text>

              {/* Model label */}
              <text x={gx + barW + barGap / 2} y={labelY} textAnchor="middle"
                fontSize="7.5" fill="rgba(200,204,202,0.5)">{d.label}</text>
            </g>
          )
        })}

        {/* Baseline axis */}
        <line x1={paddingLeft} y1={paddingTop + chartHeight} x2={svgWidth - 4} y2={paddingTop + chartHeight}
          stroke="rgba(200,204,202,0.15)" strokeWidth="1" />

        {/* Legend */}
        <g transform={`translate(${paddingLeft}, ${paddingTop + chartHeight + 24})`}>
          <rect width="10" height="7" fill="rgba(130,149,165,0.55)" rx="1" />
          <text x="13" y="6.5" fontSize="7" fill="rgba(200,204,202,0.45)">Training accuracy</text>
          <rect x="100" width="10" height="7" fill="rgba(179,198,181,0.55)" rx="1" />
          <text x="113" y="6.5" fontSize="7" fill="rgba(200,204,202,0.45)">Testing accuracy</text>
        </g>
      </svg>
    </div>
  )
}

// ─── Cross-validation line chart ────────────────────────────────────────────

const CV_DATA = {
  labels:   ['Fold 1', 'Fold 2', 'Fold 3', 'Fold 4', 'Fold 5'],
  baseline: [55.50, 49.50, 52.50, 55.50, 57.00],
  logreg:   [55.50, 51.00, 51.00, 55.00, 56.00],
  rf:       [54.50, 53.50, 51.00, 57.50, 52.50],
}

function CvLineChart() {
  const pLeft = 44, pRight = 16, pTop = 16, pBottom = 44
  const w = 460, h = 180
  const plotW = w - pLeft - pRight
  const plotH = h - pTop - pBottom
  const minY = 46, maxY = 62

  const toX = (i: number) => pLeft + (i / (CV_DATA.labels.length - 1)) * plotW
  const toY = (v: number) => pTop + plotH - ((v - minY) / (maxY - minY)) * plotH

  const makePath = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ')

  const series = [
    { vals: CV_DATA.baseline, stroke: 'rgba(200,204,202,0.5)',  label: 'Baseline' },
    { vals: CV_DATA.logreg,   stroke: 'rgba(130,149,165,0.85)', label: 'Logistic Regression' },
    { vals: CV_DATA.rf,       stroke: 'rgba(179,198,181,0.85)', label: 'Random Forest' },
  ]

  const yLines = [48, 50, 52, 54, 56, 58, 60]

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        style={{ maxWidth: '520px' }}
        role="img"
        aria-label="Line chart of cross-validation accuracy per fold for each model"
      >
        {/* Y grid */}
        {yLines.map(y => (
          <g key={y}>
            <line x1={pLeft} y1={toY(y)} x2={w - pRight} y2={toY(y)}
              stroke="rgba(200,204,202,0.07)" strokeWidth="1" strokeDasharray="3 4" />
            <text x={pLeft - 5} y={toY(y) + 3.5} textAnchor="end"
              fontSize="7" fill="rgba(200,204,202,0.35)">{y}%</text>
          </g>
        ))}

        {/* X axis */}
        <line x1={pLeft} y1={pTop + plotH} x2={w - pRight} y2={pTop + plotH}
          stroke="rgba(200,204,202,0.15)" strokeWidth="1" />

        {/* X labels */}
        {CV_DATA.labels.map((l, i) => (
          <text key={l} x={toX(i)} y={pTop + plotH + 12} textAnchor="middle"
            fontSize="7" fill="rgba(200,204,202,0.4)">{l}</text>
        ))}

        {/* Lines and dots */}
        {series.map(s => (
          <g key={s.label}>
            <path d={makePath(s.vals)} fill="none" stroke={s.stroke} strokeWidth="1.5"
              strokeLinejoin="round" strokeLinecap="round" />
            {s.vals.map((v, i) => (
              <circle key={i} cx={toX(i)} cy={toY(v)} r="2.5" fill={s.stroke} />
            ))}
          </g>
        ))}

        {/* Legend */}
        {series.map((s, i) => (
          <g key={s.label} transform={`translate(${pLeft + i * 130}, ${h - 10})`}>
            <line x1="0" y1="4" x2="12" y2="4" stroke={s.stroke} strokeWidth="1.5" />
            <circle cx="6" cy="4" r="2" fill={s.stroke} />
            <text x="16" y="7" fontSize="7" fill="rgba(200,204,202,0.45)">{s.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

// ─── Resource link (preserved) ─────────────────────────────────────────────

function ResourceLink({ label, description, href, external = true, download = false }: {
  label: string; description: string; href: string; external?: boolean; download?: boolean
}) {
  const cls = 'group flex items-start justify-between gap-6 py-5 px-0 border-b cursor-pointer hover:pl-1 transition-all duration-300'
  const style = { borderColor: C.rule }
  const inner = (
    <>
      <div className="flex flex-col gap-1.5 flex-1">
        <span className="text-sm font-medium tracking-wide" style={{ color: C.porcelain }}>{label}</span>
        <span className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{description}</span>
      </div>
      {download
        ? <Download size={14} className="mt-0.5 shrink-0" style={{ color: C.sageMist }} />
        : <ArrowUpRight size={14} className="mt-0.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: C.sageMist }} />
      }
    </>
  )

  if (external && !download) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>
  }
  if (download) {
    return <a href={href} download className={cls} style={style}>{inner}</a>
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>
}

// ─── Reference item (preserved) ────────────────────────────────────────────

function Reference({ number, citation, doi, url }: {
  number: number; citation: string; doi?: string; url?: string
}) {
  const link = doi ? `https://doi.org/${doi}` : url
  const linkText = doi ? `https://doi.org/${doi}` : url
  return (
    <div className="flex gap-5 py-4 border-b" style={{ borderColor: C.rule }}>
      <span className="text-xs font-medium shrink-0 w-5 pt-px" style={{ color: C.steelBlue }}>{number}.</span>
      <div className="flex flex-col gap-1">
        <p className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{citation}</p>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer"
            className="text-[10px] tracking-[0.1em] transition-colors duration-200 hover:underline"
            style={{ color: C.steelBlue }}>{linkText}</a>
        )}
      </div>
    </div>
  )
}

// ─── Main page ──────────────────────────────────────────────────────────────

export default function QuantResearch() {
  return (
    <div style={{ background: C.obsidian, color: C.porcelain, minHeight: '100vh' }}>
      <Navbar />

      <main>

        {/* ── HERO ──────────────────────────────────────────────────────── */}
        <section style={{
          background: 'linear-gradient(180deg, #0e1612 0%, #101715 60%, #17221F 100%)',
          paddingTop: '56px',
        }}>
          <HeroVisual />

          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16 pt-14 pb-16">
            <p className="text-[10px] tracking-[0.24em] uppercase font-medium mb-6" style={{ color: C.steelBlue }}>
              Research / 001
            </p>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight tracking-tight mb-5"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.porcelain, maxWidth: '820px' }}
            >
              Does Greater Model Complexity Improve Stock Market Prediction?
            </h1>

            <p className="text-base md:text-lg font-light leading-relaxed mb-6"
              style={{ color: C.silverFog, maxWidth: '640px' }}>
              An Empirical Study of Predictive Performance and Generalization
            </p>

            {/* Hero resource links */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a href={PDF_PATH} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase font-medium border transition-all duration-300"
                style={{ color: C.porcelain, borderColor: C.ruleAccent, background: 'rgba(179,198,181,0.05)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(179,198,181,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(179,198,181,0.05)' }}>
                <ArrowUpRight size={12} /> Read Research Paper
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase font-medium border transition-all duration-300"
                style={{ color: C.silverFog, borderColor: C.rule }}
                onMouseEnter={e => { e.currentTarget.style.color = C.porcelain }}
                onMouseLeave={e => { e.currentTarget.style.color = C.silverFog }}>
                <ArrowUpRight size={12} /> GitHub Repository
              </a>
            </div>

            <Rule accent />

            {/* Meta row */}
            <div className="flex flex-wrap gap-x-10 gap-y-4 pt-8 mb-10">
              {[
                { label: 'Author',      value: 'Roshia Dutta' },
                { label: 'Affiliation', value: 'University of Washington Bothell' },
                { label: 'Category',    value: 'Independent Research · Machine Learning · Quantitative Finance' },
                { label: 'Year',        value: '2026' },
                { label: 'Status',      value: 'Research Completed — Manuscript in Preparation for Publication' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-[9px] tracking-[0.2em] uppercase" style={{ color: C.steelBlue }}>{label}</span>
                  <span className="text-sm font-light" style={{ color: C.silverFog }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Research statistics strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-0"
              style={{ border: `1px solid ${C.rule}` }}>
              {[
                { stat: '1,502',  label: 'Observations' },
                { stat: '6',      label: 'Years of Market Data' },
                { stat: '4',      label: 'Engineered Features' },
                { stat: '5-Fold', label: 'Time-Series CV' },
              ].map(({ stat, label }, i) => (
                <div key={label}
                  className="flex flex-col gap-1 px-5 py-4"
                  style={{
                    borderRight: i < 3 ? `1px solid ${C.rule}` : 'none',
                    borderBottom: 'none',
                  }}>
                  <span className="text-xl font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.sageMist }}>
                    {stat}
                  </span>
                  <span className="text-[9px] tracking-[0.14em] uppercase font-light" style={{ color: 'rgba(200,204,202,0.4)' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 01 OVERVIEW ──────────────────────────────────────────────── */}
        <section id="overview" className="py-20 md:py-28"
          style={{ background: 'linear-gradient(180deg, #17221F 0%, #1D302A 100%)' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>01 / Overview</SectionLabel>
              <SectionHeading>Research Question</SectionHeading>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 items-start">
              <Reveal delay={0.1}>
                <p className="text-lg md:text-xl font-light leading-relaxed mb-8" style={{ color: C.porcelain }}>
                  Does increasing machine learning model complexity improve out-of-sample predictive performance in a noisy financial environment?
                </p>
                <div className="flex flex-col gap-5">
                  {[
                    'Predicting stock market movements remains challenging because financial markets are influenced by complex and often unpredictable factors. This research investigates whether machine learning models can identify useful patterns in historical NVIDIA stock data, and whether the additional complexity of Random Forest provides a generalization advantage over Logistic Regression.',
                    'The study compares Logistic Regression and Random Forest against a majority-class baseline using historical NVIDIA (NVDA) adjusted closing price data from January 2020 through December 2025. All three approaches are evaluated on a held-out chronological test set and assessed across multiple performance metrics — accuracy, macro F1-score, and time-series cross-validation — to examine the relationship between model complexity, predictive performance, and generalization.',
                  ].map((para, i) => (
                    <p key={i} className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>{para}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2} className="hidden lg:flex justify-end">
                <span className="text-[8rem] font-bold leading-none select-none"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'rgba(179,198,181,0.05)', letterSpacing: '-0.03em' }}>
                  01
                </span>
              </Reveal>
            </div>
          </div>
        </section>

        <Rule />

        {/* ── 02 MOTIVATION ────────────────────────────────────────────── */}
        <section id="motivation" className="py-20 md:py-28" style={{ background: '#17221F' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>02 / Motivation</SectionLabel>
              <SectionHeading>Why This Research?</SectionHeading>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <Reveal delay={0.1} className="flex flex-col gap-5">
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  My interest in quantitative finance began after a conversation with a machine learning researcher at Jane Street, where I became interested in the applications of computational and statistical methods to financial markets. This experience motivated me to explore how machine learning algorithms could analyze historical market data and identify patterns that may help predict future stock movements.
                </p>
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  I selected NVIDIA because of its significant involvement in the semiconductor and artificial intelligence industries. Its stock experienced substantial price changes across varied market conditions between 2020 and 2025, making it an informative subject for investigating the limits and practical behavior of machine learning models in financial prediction.
                </p>
              </Reveal>

              <Reveal delay={0.2} className="w-full">
                <NvdaChart />
                <p className="text-[9px] tracking-[0.14em] uppercase mt-3"
                  style={{ color: 'rgba(200,204,202,0.25)' }}>
                  NVIDIA (NVDA) adjusted closing price — January 2020 to December 2025
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <Rule />

        {/* ── 03 DATASET ───────────────────────────────────────────────── */}
        <section id="dataset" className="py-20 md:py-28"
          style={{ background: 'linear-gradient(180deg, #17221F 0%, #1D302A 100%)' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>03 / Dataset</SectionLabel>
              <SectionHeading>Data &amp; Feature Engineering</SectionHeading>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16">
              <Reveal delay={0.1}>
                <p className="text-xs tracking-[0.16em] uppercase font-medium mb-4" style={{ color: C.dustyPlum }}>Dataset</p>
                <dl className="flex flex-col gap-3">
                  {[
                    { term: 'Source',       def: 'Yahoo Finance via yfinance Python library' },
                    { term: 'Ticker',       def: 'NVDA' },
                    { term: 'Period',       def: 'January 2020 – December 2025' },
                    { term: 'Observations', def: '1,502 trading days after preprocessing' },
                    { term: 'Raw attributes', def: 'Open, High, Low, Close, Adjusted Close, Volume' },
                  ].map(({ term, def }) => (
                    <div key={term} className="flex flex-col gap-0.5">
                      <dt className="text-[9px] tracking-[0.18em] uppercase" style={{ color: C.steelBlue }}>{term}</dt>
                      <dd className="text-sm font-light" style={{ color: C.silverFog }}>{def}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="text-xs tracking-[0.16em] uppercase font-medium mb-4" style={{ color: C.dustyPlum }}>Prediction Target</p>
                <p className="text-sm leading-[1.85] font-light mb-4" style={{ color: C.silverFog }}>
                  The binary target indicates whether the next trading day's adjusted closing price increases relative to the current day's adjusted closing price.
                </p>
                <div className="flex flex-col gap-2 p-4 mb-4"
                  style={{ border: `1px solid ${C.rule}`, background: 'rgba(179,198,181,0.02)' }}>
                  {[
                    { val: '1', desc: 'Next-day adjusted closing price increases' },
                    { val: '0', desc: 'Next-day adjusted closing price does not increase' },
                  ].map(({ val, desc }) => (
                    <div key={val} className="flex items-center gap-4">
                      <span className="text-xs font-medium w-4 shrink-0" style={{ color: C.sageMist }}>{val}</span>
                      <span className="text-xs font-light" style={{ color: C.silverFog }}>{desc}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-relaxed font-light" style={{ color: 'rgba(200,204,202,0.4)' }}>
                  All input features were calculated using information available at or before the current trading day's close to prevent future information leakage. Rows with missing values were removed during preprocessing.
                </p>
              </Reveal>
            </div>

            <Rule />

            <Reveal delay={0.1} className="mt-14">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-8" style={{ color: C.dustyPlum }}>
                Engineered Features
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                {[
                  { n: '01', name: 'Daily Return',        desc: 'Percentage change in adjusted closing price from the previous trading day.' },
                  { n: '02', name: 'Trading Volume',      desc: 'Daily trading volume recorded in the historical market data.' },
                  { n: '03', name: 'Five-Day Momentum',   desc: 'Percentage change in adjusted closing price over the preceding five trading days.' },
                  { n: '04', name: 'Five-Day Volatility', desc: 'Rolling standard deviation of daily returns over the preceding five trading days.' },
                ].map(f => (
                  <div key={f.n} className="flex gap-5 py-6 border-b" style={{ borderColor: C.rule }}>
                    <span className="text-xs font-medium shrink-0 pt-0.5 w-6" style={{ color: 'rgba(179,198,181,0.3)' }}>{f.n}</span>
                    <div>
                      <p className="text-sm font-medium mb-1.5" style={{ color: C.porcelain, fontFamily: 'Space Grotesk, sans-serif' }}>{f.name}</p>
                      <p className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── 04 METHODOLOGY ───────────────────────────────────────────── */}
        <section id="methodology" className="py-20 md:py-28" style={{ background: '#17221F' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>04 / Methodology</SectionLabel>
              <SectionHeading>Experimental Approach</SectionHeading>
              <p className="text-sm leading-[1.85] font-light mb-14" style={{ color: C.silverFog, maxWidth: '580px' }}>
                Three approaches were compared to assess whether increasing model complexity improves out-of-sample stock direction prediction.
              </p>
            </Reveal>

            {/* Three model cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
              {[
                {
                  id: 'Baseline', name: 'Majority-Class Baseline', role: 'Reference',
                  details: [
                    'Implemented using scikit-learn DummyClassifier.',
                    'Predicts the most frequent class in the training data.',
                    'Establishes whether trained models provide additional predictive value.',
                  ],
                },
                {
                  id: 'Model A', name: 'Logistic Regression', role: 'Linear',
                  details: [
                    'Linear classification model.',
                    'StandardScaler within a scikit-learn Pipeline.',
                    'Maximum iterations: 1,000. Random state: 42.',
                  ],
                },
                {
                  id: 'Model B', name: 'Random Forest', role: 'Nonlinear',
                  details: [
                    '100 decision trees, ensemble approach.',
                    'Maximum tree depth restricted to five to mitigate overfitting.',
                    'Random state: 42.',
                  ],
                },
              ].map(m => (
                <Reveal key={m.id} delay={0.1}>
                  <div className="h-full p-5 flex flex-col gap-4"
                    style={{ border: `1px solid ${C.ruleAccent}`, background: 'rgba(179,198,181,0.02)' }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: C.steelBlue }}>{m.id}</p>
                        <h3 className="text-base font-semibold leading-snug"
                          style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.porcelain }}>{m.name}</h3>
                      </div>
                      <span className="text-[9px] tracking-[0.14em] uppercase px-2 py-1 border shrink-0"
                        style={{ color: C.sageMist, borderColor: 'rgba(179,198,181,0.2)' }}>{m.role}</span>
                    </div>
                    <ul className="flex flex-col gap-2 flex-1">
                      {m.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                            style={{ background: C.sageMist, opacity: 0.4 }} />
                          <span className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Training strategy */}
            <Reveal delay={0.1} className="mb-14">
              <div className="p-6" style={{ border: `1px solid ${C.rule}`, background: 'rgba(130,149,165,0.02)' }}>
                <p className="text-[9px] tracking-[0.2em] uppercase mb-5" style={{ color: C.steelBlue }}>Training Strategy</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Split',              value: 'Approximately 80:20 chronological' },
                    { label: 'Training set',        value: '1,200 observations' },
                    { label: 'Testing set',         value: '301 observations (held-out)' },
                    { label: 'Excluded observation', value: '1 obs. between partitions to prevent target leakage' },
                    { label: 'Standardization',     value: 'StandardScaler fitted on training data only' },
                    { label: 'Test set role',        value: 'Reserved exclusively for final evaluation' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[9px] tracking-[0.16em] uppercase mb-1.5"
                        style={{ color: 'rgba(200,204,202,0.35)' }}>{label}</p>
                      <p className="text-xs font-light leading-snug" style={{ color: C.silverFog }}>{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Pipeline */}
            <Reveal delay={0.1} className="mb-14">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-6" style={{ color: C.dustyPlum }}>
                Research Pipeline
              </p>
              <Pipeline />
            </Reveal>

            {/* Tools */}
            <Reveal delay={0.1}>
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-5" style={{ color: C.dustyPlum }}>Tools</p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Google Colab', 'yfinance', 'pandas', 'NumPy', 'scikit-learn', 'Matplotlib'].map(tool => (
                  <span key={tool} className="text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border font-medium"
                    style={{ color: C.sageMist, borderColor: 'rgba(179,198,181,0.15)', background: 'rgba(179,198,181,0.03)' }}>
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── 05 CROSS-VALIDATION & OVERFITTING ────────────────────────── */}
        <section id="cross-validation" className="py-20 md:py-28"
          style={{ background: 'linear-gradient(180deg, #17221F 0%, #1D302A 100%)' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>05 / Generalization</SectionLabel>
              <SectionHeading>Cross-Validation &amp; Overfitting</SectionHeading>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-14">
              <Reveal delay={0.1} className="flex flex-col gap-5">
                <p className="text-xs tracking-[0.16em] uppercase font-medium mb-1" style={{ color: C.dustyPlum }}>
                  Why Not Standard Cross-Validation?
                </p>
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  Conventional k-fold cross-validation randomly shuffles observations across folds. For financial time-series data, this would allow future price information to appear in earlier training windows, producing optimistic and unreliable performance estimates.
                </p>
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  Instead, this study applies a five-fold expanding-window time-series cross-validation, performed exclusively on the 1,200 training observations. Each successive fold incorporates a larger historical training window, with validation performed on a subsequent chronological period. A one-observation gap separates each training partition from its corresponding validation set to prevent target information leakage. Mean validation accuracy and standard deviation are reported across all five folds.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="text-xs tracking-[0.16em] uppercase font-medium mb-5" style={{ color: C.dustyPlum }}>
                  Expanding-Window Folds
                </p>
                <CrossValidationDiagram />
              </Reveal>
            </div>

            <Rule />

            <Reveal delay={0.1} className="mt-12">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-6" style={{ color: C.dustyPlum }}>
                Measures to Mitigate and Identify Overfitting
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                {[
                  { n: '01', title: 'Depth restriction',       desc: "Random Forest's maximum tree depth was limited to five to reduce its capacity to memorize training patterns." },
                  { n: '02', title: 'Train/test comparison',   desc: 'Training and testing accuracy were compared for each model. A large gap between the two was treated as evidence of potential overfitting.' },
                  { n: '03', title: 'Multi-period evaluation', desc: 'Cross-validation measured performance across five distinct historical periods rather than a single train/test split.' },
                  { n: '04', title: 'Chronological ordering',  desc: 'All splits preserved the temporal order of observations. No future information was permitted to appear in any training window.' },
                  { n: '05', title: 'Leakage prevention',      desc: 'Feature standardization was fitted exclusively on training data. One observation was excluded between training and testing partitions to prevent target leakage.' },
                ].map(item => (
                  <div key={item.n} className="flex gap-5 py-5 border-b" style={{ borderColor: C.rule }}>
                    <span className="text-xs font-medium shrink-0 pt-0.5 w-6" style={{ color: 'rgba(179,198,181,0.3)' }}>{item.n}</span>
                    <div>
                      <p className="text-sm font-medium mb-1.5" style={{ color: C.porcelain, fontFamily: 'Space Grotesk, sans-serif' }}>{item.title}</p>
                      <p className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed font-light mt-5" style={{ color: 'rgba(200,204,202,0.35)' }}>
                These measures were designed to mitigate and identify overfitting, not to eliminate it entirely. Changing market conditions and inherent noise in financial data remain potential sources of performance variation that experimental controls cannot fully address.
              </p>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── 06 RESULTS ───────────────────────────────────────────────── */}
        <section id="results" className="py-20 md:py-28" style={{ background: '#17221F' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>06 / Results</SectionLabel>
              <SectionHeading>Key Findings</SectionHeading>
            </Reveal>

            {/* Training & testing accuracy */}
            <Reveal delay={0.1} className="mb-16">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-6" style={{ color: C.dustyPlum }}>
                Training &amp; Testing Accuracy
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
                <div>
                  <AccuracyBarChart />
                </div>
                <div className="flex flex-col gap-0">
                  {/* Table */}
                  <div className="border-b mb-4" style={{ borderColor: C.ruleAccent }}>
                    <div className="grid grid-cols-4 gap-2 pb-2">
                      {['Model', 'Train', 'Test', 'Gap'].map(h => (
                        <span key={h} className="text-[9px] tracking-[0.14em] uppercase" style={{ color: C.steelBlue }}>{h}</span>
                      ))}
                    </div>
                  </div>
                  {ACC_DATA.map(d => (
                    <div key={d.label} className="grid grid-cols-4 gap-2 py-3 border-b" style={{ borderColor: C.rule }}>
                      <span className="text-xs font-light col-span-1" style={{ color: C.porcelain }}>{d.label}</span>
                      <span className="text-xs font-light" style={{ color: C.silverFog }}>{d.train.toFixed(2)}%</span>
                      <span className="text-xs font-light" style={{ color: C.silverFog }}>{d.test.toFixed(2)}%</span>
                      <span className="text-xs font-light"
                        style={{ color: d.gap > 10 ? 'rgba(238,180,180,0.7)' : C.silverFog }}>
                        {d.gap.toFixed(2)} pp
                      </span>
                    </div>
                  ))}
                  <p className="text-xs leading-relaxed font-light mt-5" style={{ color: C.silverFog }}>
                    Random Forest's training accuracy of 69.92% declined to 52.16% on the test set — a generalization gap of 17.76 percentage points. This suggests that Random Forest may have overfit to the training data, although changes in market conditions between the training and testing periods may also contribute to the decline.
                  </p>
                  <p className="text-xs leading-relaxed font-light mt-3" style={{ color: C.silverFog }}>
                    Logistic Regression achieved the highest testing accuracy at 54.15%, with a generalization gap of only 0.35 pp, closely mirroring the majority-class baseline.
                  </p>
                </div>
              </div>
            </Reveal>

            <Rule />

            {/* F1 scores */}
            <Reveal delay={0.1} className="mt-14 mb-16">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-6" style={{ color: C.dustyPlum }}>
                Classification Performance — Macro F1-Score
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
                <div className="flex flex-col gap-0">
                  <div className="border-b mb-2" style={{ borderColor: C.ruleAccent }}>
                    <div className="grid grid-cols-2 pb-2">
                      {['Model', 'Macro F1'].map(h => (
                        <span key={h} className="text-[9px] tracking-[0.14em] uppercase" style={{ color: C.steelBlue }}>{h}</span>
                      ))}
                    </div>
                  </div>
                  {[
                    { label: 'Majority-Class Baseline', f1: '0.35' },
                    { label: 'Logistic Regression',     f1: '0.39' },
                    { label: 'Random Forest',            f1: '0.52' },
                  ].map(r => (
                    <div key={r.label} className="grid grid-cols-2 py-3 border-b" style={{ borderColor: C.rule }}>
                      <span className="text-xs font-light" style={{ color: C.porcelain }}>{r.label}</span>
                      <span className="text-xs font-light" style={{ color: C.silverFog }}>{r.f1}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-4">
                  <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                    Although Random Forest achieved lower overall testing accuracy than Logistic Regression, it demonstrated more balanced classification performance across both target classes, reflected in its macro F1-score of 0.52.
                  </p>
                  <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                    Logistic Regression achieved the highest testing accuracy but exhibited a strong tendency toward predicting upward price movements, reflected in its comparatively lower macro F1-score of 0.39. This highlights why accuracy alone is insufficient when evaluating classification models on imbalanced prediction tasks.
                  </p>
                </div>
              </div>
            </Reveal>

            <Rule />

            {/* CV results */}
            <Reveal delay={0.1} className="mt-14">
              <p className="text-xs tracking-[0.16em] uppercase font-medium mb-6" style={{ color: C.dustyPlum }}>
                Five-Fold Time-Series Cross-Validation
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
                <div>
                  <CvLineChart />
                </div>
                <div className="flex flex-col gap-0">
                  {/* CV table */}
                  <div className="border-b mb-2" style={{ borderColor: C.ruleAccent }}>
                    <div className="grid grid-cols-4 pb-2">
                      {['Fold', 'Baseline', 'Log. Reg.', 'Rnd. For.'].map(h => (
                        <span key={h} className="text-[9px] tracking-[0.12em] uppercase" style={{ color: C.steelBlue }}>{h}</span>
                      ))}
                    </div>
                  </div>
                  {[
                    ['1', '55.50%', '55.50%', '54.50%'],
                    ['2', '49.50%', '51.00%', '53.50%'],
                    ['3', '52.50%', '51.00%', '51.00%'],
                    ['4', '55.50%', '55.00%', '57.50%'],
                    ['5', '57.00%', '56.00%', '52.50%'],
                  ].map(row => (
                    <div key={row[0]} className="grid grid-cols-4 py-2.5 border-b" style={{ borderColor: C.rule }}>
                      {row.map((cell, i) => (
                        <span key={i} className="text-xs font-light"
                          style={{ color: i === 0 ? C.steelBlue : C.silverFog }}>{cell}</span>
                      ))}
                    </div>
                  ))}
                  {/* Summary rows */}
                  {[
                    ['Mean', '54.00%', '53.70%', '53.80%'],
                    ['Std Dev', '2.68 pp', '2.23 pp', '2.18 pp'],
                  ].map(row => (
                    <div key={row[0]} className="grid grid-cols-4 py-2.5 border-b" style={{ borderColor: C.ruleAccent }}>
                      {row.map((cell, i) => (
                        <span key={i} className="text-xs font-medium"
                          style={{ color: i === 0 ? C.sageMist : C.porcelain }}>{cell}</span>
                      ))}
                    </div>
                  ))}
                  <p className="text-xs leading-relaxed font-light mt-4" style={{ color: C.silverFog }}>
                    Neither trained model achieved a higher mean cross-validation accuracy than the majority-class baseline across the five folds. This finding is consistent with the final test set results and reinforces the difficulty of improving upon a simple baseline in this experimental setting.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── 07 CONCLUSION ────────────────────────────────────────────── */}
        <section id="conclusion" className="py-20 md:py-28"
          style={{ background: 'linear-gradient(180deg, #17221F 0%, #1D302A 100%)' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>07 / Conclusion</SectionLabel>
              <SectionHeading>Summary &amp; Limitations</SectionHeading>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 mb-14">
              <Reveal delay={0.1} className="flex flex-col gap-5">
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  In this experimental setting, greater model complexity did not consistently improve out-of-sample predictive performance. Random Forest achieved substantially higher training accuracy than both Logistic Regression and the majority-class baseline, but this advantage did not transfer to the test set, suggesting potential overfitting or sensitivity to shifting market conditions.
                </p>
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  Logistic Regression achieved the highest testing accuracy but exhibited a tendency toward predicting a single class — an important limitation not captured by accuracy alone. Random Forest demonstrated more balanced classification across both classes, which was reflected in its higher macro F1-score despite lower overall accuracy. These findings underscore the importance of evaluating multiple performance metrics rather than relying on a single measure.
                </p>
                <p className="text-sm leading-[1.85] font-light" style={{ color: C.silverFog }}>
                  Neither trained model consistently outperformed the majority-class baseline in cross-validation, reinforcing that model complexity alone is insufficient to overcome the inherent difficulty of short-term financial market prediction. These results should not be interpreted as evidence of a profitable trading strategy or generalized to other financial markets or assets.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="text-xs tracking-[0.16em] uppercase font-medium mb-5" style={{ color: C.dustyPlum }}>Limitations</p>
                <div className="flex flex-col gap-0">
                  {[
                    'Single-stock dataset (NVDA only)',
                    'Limited feature set — historical price and volume only',
                    'Two trained model architectures with fixed hyperparameters',
                    'Potential changes in market conditions between training and testing periods',
                    'No statistical significance testing',
                    'No trading profitability or risk analysis',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 py-3 border-b" style={{ borderColor: C.rule }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: C.dustyPlum, opacity: 0.5 }} />
                      <span className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Rule />

        {/* ── 08 FUTURE RESEARCH ───────────────────────────────────────── */}
        <section id="future" className="py-20 md:py-28" style={{ background: '#17221F' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <SectionLabel>08 / Future Research</SectionLabel>
              <SectionHeading>Potential Extensions</SectionHeading>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 max-w-3xl">
                {[
                  { n: '01', title: 'Multi-stock &amp; multi-market evaluation', desc: 'Assess whether findings generalize across different equities, sectors, and market conditions.' },
                  { n: '02', title: 'Extended feature engineering',           desc: 'Incorporate additional technical indicators, macroeconomic variables, and market sentiment measures.' },
                  { n: '03', title: 'Advanced model architectures',           desc: 'Evaluate gradient-boosted trees, LSTMs, and Transformer-based models for sequential financial prediction.' },
                  { n: '04', title: 'Hyperparameter optimization',            desc: 'Apply systematic search using time-series cross-validation rather than fixed hyperparameter values.' },
                  { n: '05', title: 'Statistical significance testing',       desc: 'Determine whether observed performance differences between models are statistically significant.' },
                  { n: '06', title: 'Trading simulation analysis',            desc: 'Examine whether model predictions translate into actionable signals in a simulated trading environment.' },
                ].map(item => (
                  <div key={item.n} className="flex gap-5 py-5 border-b" style={{ borderColor: C.rule }}>
                    <span className="text-xs font-medium shrink-0 pt-0.5 w-6" style={{ color: 'rgba(179,198,181,0.3)' }}>{item.n}</span>
                    <div>
                      <p className="text-sm font-medium mb-1" style={{ color: C.porcelain, fontFamily: 'Space Grotesk, sans-serif' }}
                        dangerouslySetInnerHTML={{ __html: item.title }} />
                      <p className="text-xs leading-relaxed font-light" style={{ color: C.silverFog }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── RESOURCES ────────────────────────────────────────────────── */}
        <section id="resources" className="py-20 md:py-28"
          style={{ background: 'linear-gradient(180deg, #17221F 0%, #101715 100%)' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <p className="text-[10px] tracking-[0.22em] uppercase font-medium mb-5" style={{ color: C.steelBlue }}>
                Research Resources
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 leading-tight"
                style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.porcelain }}>
                Paper &amp; Reproducibility
              </h2>
              <p className="text-sm leading-relaxed font-light mb-12" style={{ color: C.silverFog, maxWidth: '540px' }}>
                The original and processed datasets, Jupyter Notebook, Python scripts, experimental visualizations, and implementation instructions are publicly available to support research transparency and reproducibility.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div style={{ borderTop: `1px solid ${C.rule}` }}>
                <ResourceLink
                  label="Read Research Paper"
                  description="Open the full research paper in a new tab — covers methodology, experimental results, and analysis."
                  href={PDF_PATH}
                  external
                />
                <ResourceLink
                  label="Download Research Paper"
                  description="Download the PDF to your device."
                  href={PDF_PATH}
                  download
                />
                <ResourceLink
                  label="GitHub Repository"
                  description="Explore the Python implementation, model training pipeline, Jupyter Notebook, and project documentation."
                  href={GITHUB_URL}
                  external
                />
                <ResourceLink
                  label="Historical Market Data"
                  description="NVIDIA (NVDA) historical stock market data on Yahoo Finance. The research covers January 2020 through December 2025."
                  href={YAHOO_URL}
                  external
                />
              </div>
            </Reveal>
          </div>
        </section>

        <Rule />

        {/* ── REFERENCES ───────────────────────────────────────────────── */}
        <section id="references" className="py-16 md:py-24" style={{ background: '#101715' }}>
          <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <Reveal>
              <p className="text-[10px] tracking-[0.22em] uppercase font-medium mb-8" style={{ color: C.steelBlue }}>
                References
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <Reference
                  number={1}
                  citation="Ballings, M., Van Den Poel, D., Hespeels, N., & Gryp, R. (2015). Evaluating multiple classifiers for stock price direction prediction. Expert Systems with Applications, 42(20), 7046–7056."
                  doi="10.1016/j.eswa.2015.05.013"
                />
                <Reference
                  number={2}
                  citation="Breiman, L. (2001). Random forests. Machine Learning, 45(1), 5–32."
                  doi="10.1023/A:1010933404324"
                />
                <Reference
                  number={3}
                  citation="Fama, E. F. (1970). Efficient capital markets: A review of theory and empirical work. The Journal of Finance, 25(2), 383–417."
                  doi="10.2307/2325486"
                />
                <Reference
                  number={4}
                  citation="Fischer, T., & Krauss, C. (2018). Deep learning with long short-term memory networks for financial market predictions. European Journal of Operational Research, 270(2), 654–669."
                  doi="10.1016/j.ejor.2017.11.054"
                />
                <Reference
                  number={5}
                  citation="Krauss, C., Do, X. A., & Huck, N. (2017). Deep neural networks, gradient-boosted trees, random forests: Statistical arbitrage on the S&P 500. European Journal of Operational Research, 259(2), 689–702."
                  doi="10.1016/j.ejor.2016.10.031"
                />
                <Reference
                  number={6}
                  citation="Patel, J., Shah, S., Thakkar, P., & Kotecha, K. (2015). Predicting stock and stock price index movement using Trend Deterministic Data Preparation and machine learning techniques. Expert Systems with Applications, 42(1), 259–268."
                  doi="10.1016/j.eswa.2014.07.040"
                />
              </div>
            </Reveal>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}
