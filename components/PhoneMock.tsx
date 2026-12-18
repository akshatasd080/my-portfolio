import Image from "next/image";

type Theme = "solar" | "crm" | "hrms" | "family" | "temple" | "tasks";

const palettes: Record<Theme, { screen: string; title: string }> = {
  solar: { screen: "#214f48", title: "IMT 360" },
  crm: { screen: "#1d3a4a", title: "Solar CRM" },
  hrms: { screen: "#2c241c", title: "HRMS" },
  family: { screen: "#1f4d3a", title: "Family Tree" },
  temple: { screen: "#5a2e16", title: "Peeth" },
  tasks: { screen: "#243044", title: "Tasks" },
};

export function PhoneMock({
  theme,
  image,
  alt = "",
  className = "",
  size = "md",
  priority = false,
}: {
  theme: Theme;
  image?: string;
  alt?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
}) {
  const p = palettes[theme];
  const width = size === "lg" ? "w-[210px]" : size === "sm" ? "w-[150px]" : "w-[168px]";

  return (
    <div className={`phone-shell relative ${width} rounded-[2.3rem] bg-black p-[8px] ${className}`}>
      {image ? (
        <div className="relative overflow-hidden rounded-[1.75rem] bg-black">
          <Image
            src={image}
            alt={alt}
            width={390}
            height={844}
            className="block h-auto w-full"
            sizes="210px"
            priority={priority}
          />
        </div>
      ) : (
        <div className="flex aspect-[9/19] items-end rounded-[1.7rem] px-3 pb-6" style={{ background: p.screen }}>
          <p className="font-serif text-xl text-white">{p.title}</p>
        </div>
      )}
    </div>
  );
}

function Dome() {
  return (
    <svg viewBox="0 0 280 220" className="h-full w-full" fill="none" aria-hidden>
      <path d="M40 200c20-70 50-130 100-130s80 60 100 130" stroke="currentColor" strokeWidth="1.2" />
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
    <div className="relative mx-auto w-full max-w-[540px] pb-4 pt-4">
      <div className="absolute right-8 top-10 h-52 w-52 rounded-full bg-[#f0c8b0]/70" />
      <div className="absolute bottom-16 right-2 h-36 w-56 rounded-[3rem] bg-accent/20" />
      <div className="absolute right-2 top-4 h-52 w-52 text-copper/25">
        <Dome />
      </div>
      <p className="script pointer-events-none absolute right-1 top-20 z-30 rotate-[12deg] text-3xl font-semibold leading-none text-accent sm:text-4xl">
        Build
        <span className="block">Better</span>
        <span className="block">Together</span>
      </p>
      <div className="relative z-10 flex items-end justify-center -space-x-10 pt-6">
        <PhoneMock
          theme="crm"
          size="lg"
          image="/screens/solar-crm-map.png"
          alt="Solar CRM Green Energy map"
          className="relative z-10 rotate-[8deg]"
          priority
        />
        <PhoneMock
          theme="solar"
          size="sm"
          image="/screens/imt360-billbook.png"
          alt="IMT Solar 360 Billbook"
          className="relative z-20 mb-4 rotate-[12deg]"
          priority
        />
      </div>
    </div>
  );
}
