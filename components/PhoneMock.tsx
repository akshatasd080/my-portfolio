import Image from "next/image";

type Theme = "solar" | "crm" | "hrms" | "temple" | "tasks";

const palettes: Record<Theme, { screen: string; bar: string; chip: string; title: string }> = {
  solar: { screen: "#214f48", bar: "#c9a27c", chip: "#f3eee4", title: "IMT 360" },
  crm: { screen: "#1d3a4a", bar: "#e07a45", chip: "#f3eee4", title: "Solar CRM" },
  hrms: { screen: "#2c241c", bar: "#c4a07a", chip: "#f3eee4", title: "HRMS" },
  temple: { screen: "#5a2e16", bar: "#e8c27a", chip: "#f3eee4", title: "Peeth" },
  tasks: { screen: "#243044", bar: "#8fb3c9", chip: "#f3eee4", title: "Tasks" },
};

export function PhoneMock({
  theme,
  image,
  alt = "",
  className = "",
  size = "md",
}: {
  theme: Theme;
  image?: string;
  alt?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const p = palettes[theme];
  const width = size === "lg" ? "w-[240px]" : size === "sm" ? "w-[168px]" : "w-[186px]";

  return (
    <div className={`phone-shell relative ${width} rounded-[2.4rem] bg-black p-[9px] ${className}`}>
      {image ? (
        <div className="relative aspect-[9/19.4] overflow-hidden rounded-[1.85rem] bg-black">
          <Image src={image} alt={alt} fill className="object-cover object-top" sizes="240px" />
          <div className="absolute left-1/2 top-2 h-[18px] w-[78px] -translate-x-1/2 rounded-full bg-black/90" />
        </div>
      ) : (
        <div
          className="relative overflow-hidden rounded-[1.7rem] px-3 pb-4 pt-8"
          style={{ background: p.screen, minHeight: 300 }}
        >
          <p className="font-serif text-xl text-white">{p.title}</p>
        </div>
      )}
    </div>
  );
}

export function PhonePair({
  theme,
  screens,
}: {
  theme: Theme;
  screens: { src: string; alt: string }[];
}) {
  if (screens.length >= 2) {
    return (
      <div className="relative h-[520px] w-[280px]">
        <PhoneMock
          theme={theme}
          image={screens[1].src}
          alt={screens[1].alt}
          size="sm"
          className="absolute left-0 top-16 rotate-[-8deg]"
        />
        <PhoneMock
          theme={theme}
          image={screens[0].src}
          alt={screens[0].alt}
          className="absolute right-0 top-0 z-10 rotate-[8deg]"
        />
      </div>
    );
  }

  return <PhoneMock theme={theme} image={screens[0]?.src} alt={screens[0]?.alt} />;
}

function Dome() {
  return (
    <svg viewBox="0 0 280 220" className="h-full w-full" fill="none" aria-hidden>
      <path
        d="M40 200c20-70 50-130 100-130s80 60 100 130"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M70 200c12-40 30-78 70-78s58 38 70 78" stroke="currentColor" strokeWidth="1.2" />
      <path d="M100 200c8-22 18-40 40-40s32 18 40 40" stroke="currentColor" strokeWidth="1.2" />
      <path d="M140 70v-18" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="140" cy="46" r="6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 200h240" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function DeviceStack() {
  return (
    <div className="relative mx-auto h-[540px] w-full max-w-[520px]">
      <div className="absolute right-6 top-8 h-56 w-56 rounded-full bg-[#f0c8b0]/70" />
      <div className="absolute bottom-4 right-0 h-40 w-64 rounded-[3rem] bg-accent/25" />
      <div className="absolute right-0 top-2 h-56 w-56 text-copper/25">
        <Dome />
      </div>
      <p className="script absolute right-2 top-24 rotate-[12deg] text-3xl font-semibold leading-none text-accent sm:text-4xl">
        Build
        <span className="block">Better</span>
        <span className="block">Together</span>
      </p>
      <PhoneMock
        theme="crm"
        size="lg"
        image="/screens/solar-crm-map.png"
        alt="Solar CRM Green Energy map"
        className="absolute left-4 top-6 z-10 rotate-[8deg] sm:left-10"
      />
      <PhoneMock
        theme="solar"
        size="sm"
        image="/screens/imt360-billbook.png"
        alt="IMT Solar 360 Billbook"
        className="absolute bottom-2 right-2 z-20 rotate-[14deg] sm:right-6"
      />
    </div>
  );
}
