/**
 * A small library of the decorative vector shapes used throughout the
 * design (squiggly lines, blobs, triangles). Kept as simple presentational
 * components so sections can position them with layout-specific CSS.
 */

export const SquiggleDuo = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 120 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M100 0C60 40 120 90 80 130C40 170 100 220 60 260C25 295 70 340 40 400"
      stroke="#FF7171"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M60 10C20 55 90 100 45 145C5 185 65 235 30 275C-5 310 45 355 15 400"
      stroke="#111111"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
)

export const FlowLine = ({ className = '', flip = false }) => (
  <svg
    className={className}
    viewBox="0 0 520 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path
      d="M4 8C40 90 120 150 210 120C300 90 260 10 350 6C430 3 470 70 516 40"
      stroke="#FF7171"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
)

export const CurveArrowDuo = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 140 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M30 4C22 40 55 60 45 100" stroke="#FF7171" strokeWidth="3" strokeLinecap="round" />
    <path d="M30 100L20 88M30 100L42 90" stroke="#FF7171" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M75 4C67 45 100 65 90 100" stroke="#FF7171" strokeWidth="3" strokeLinecap="round" />
    <path d="M90 100L80 88M90 100L102 90" stroke="#FF7171" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const CoralTriangle = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 100 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M50 0L100 90H0L50 0Z" fill="#FF7171" />
  </svg>
)

export const CoralParallelogram = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 90 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M30 0H90L60 110H0L30 0Z" fill="#FF7171" />
  </svg>
)

export const PurpleBlob = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 140 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M70 2C104 2 138 45 136 90C134 132 100 168 66 168C32 168 2 138 2 96C2 50 36 2 70 2Z"
      fill="#934CEC"
    />
  </svg>
)

export const ArrowRight = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 60 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M0 8H57M57 8L50 1M57 8L50 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
