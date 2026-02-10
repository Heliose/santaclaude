const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260207_050933_33e2620d-09cd-43a2-80ef-4cdbb42f4194.mp4";

const NAV_LINKS = [
  { label: "Features", hasChevron: true },
  { label: "Company", hasChevron: false },
  { label: "Blogs", hasChevron: false },
];

const STEPS = [
  {
    number: "01",
    title: "Create Your Free Account",
    description:
      "Sign up in seconds using your email address or mobile number.",
  },
  {
    number: "02",
    title: "Connect Your Bank Accounts",
    description:
      "Securely link your bank accounts, cards, or digital wallets with.",
  },
  {
    number: "03",
    title: "Set Your Financial Goals",
    description:
      "Customize your savings, spending, or investment goals with easy.",
  },
  {
    number: "04",
    title: "Track, Grow, and Optimize",
    description:
      "Watch your money work for you in real time—get insights and tips.",
  },
];

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ml-1"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
      {/* Logo */}
      <a href="/" className="flex items-center gap-2 text-white">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="32" rx="8" fill="white" />
          <path
            d="M8 22V10l8 6-8 6zM16 22V10l8 6-8 6z"
            fill="black"
          />
        </svg>
        <span className="text-lg font-bold tracking-tight">WealthBridge</span>
      </a>

      {/* Center Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href="#"
            className="flex items-center text-sm font-medium text-white/80 transition-opacity duration-200 hover:text-white hover:opacity-100"
          >
            {link.label}
            {link.hasChevron && <ChevronDownIcon />}
          </a>
        ))}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-5">
        <a
          href="#"
          className="hidden sm:block text-sm font-medium text-white/80 transition-opacity duration-200 hover:text-white"
        >
          Sign in
        </a>
        <a
          href="#"
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform duration-200 hover:scale-105"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

function HeroContent() {
  return (
    <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 pt-32 pb-64 md:pt-40 md:pb-72 lg:pb-80">
      {/* Glassmorphic Tag */}
      <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-xs font-medium tracking-wide text-white">
          Real-Time Budget Tracking
        </span>
      </div>

      {/* Headline */}
      <h1 className="max-w-5xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl lg:text-8xl xl:text-[100px]">
        Build Wealth That
        <br />
        Lasts Generations
      </h1>

      {/* Subtitle */}
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg md:text-xl">
        Transform today&apos;s earnings into tomorrow&apos;s family fortune with
        proven wealth-building strategies
      </p>

      {/* CTA Button */}
      <a
        href="#"
        className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-lg shadow-white/10 transition-transform duration-200 hover:scale-105 sm:text-base"
      >
        Start Building Wealth
      </a>
    </div>
  );
}

function FeaturesGrid() {
  return (
    <div className="absolute bottom-6 left-4 right-4 z-20 md:bottom-10 md:left-10 md:right-10 lg:left-16 lg:right-16">
      <div className="rounded-2xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl md:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, index) => (
            <div key={step.number} className="group flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-white/60">
                  {step.number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
                )}
              </div>
              <h3 className="text-sm font-semibold text-white md:text-base">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/50 md:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="h-full w-full scale-150 object-cover object-left-top origin-top-left"
          src={VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Overlay gradient for readability */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <HeroContent />

      {/* Bottom Features Grid */}
      <FeaturesGrid />
    </section>
  );
}
