export default function NeuralField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grad-radial" />

      <svg
        className="absolute -top-10 right-[-10%] h-[620px] w-[620px] opacity-[0.35] animate-drift md:right-[-4%]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <g stroke="url(#nf-line)" strokeWidth="1">
          <line x1="60" y1="80" x2="160" y2="140" />
          <line x1="160" y1="140" x2="140" y2="240" />
          <line x1="160" y1="140" x2="260" y2="120" />
          <line x1="260" y1="120" x2="330" y2="200" />
          <line x1="140" y1="240" x2="230" y2="290" />
          <line x1="230" y1="290" x2="260" y2="120" />
          <line x1="60" y1="80" x2="140" y2="240" />
          <line x1="330" y1="200" x2="230" y2="290" />
        </g>
        <g fill="#c4b5fd">
          <circle cx="60" cy="80" r="3.5" />
          <circle cx="160" cy="140" r="3" />
          <circle cx="140" cy="240" r="3" />
          <circle cx="260" cy="120" r="3.5" />
          <circle cx="330" cy="200" r="3" />
          <circle cx="230" cy="290" r="3" />
        </g>
        <defs>
          <linearGradient id="nf-line" x1="0" y1="0" x2="400" y2="400">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="absolute bottom-[-8%] left-[-8%] h-[480px] w-[480px] opacity-[0.22] animate-drift"
        style={{ animationDelay: "-4.5s" }}
        viewBox="0 0 400 400"
        fill="none"
      >
        <g stroke="#8b5cf6" strokeWidth="1">
          <line x1="40" y1="60" x2="130" y2="110" />
          <line x1="130" y1="110" x2="110" y2="210" />
          <line x1="130" y1="110" x2="230" y2="90" />
          <line x1="230" y1="90" x2="300" y2="170" />
        </g>
        <g fill="#a78bfa">
          <circle cx="40" cy="60" r="3" />
          <circle cx="130" cy="110" r="2.5" />
          <circle cx="110" cy="210" r="2.5" />
          <circle cx="230" cy="90" r="3" />
          <circle cx="300" cy="170" r="2.5" />
        </g>
      </svg>
    </div>
  );
}
