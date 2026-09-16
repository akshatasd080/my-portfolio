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
}: {
  theme: Theme;
  image?: string;
  alt?: string;
  className?: string;
}) {
  const p = palettes[theme];

  return (
    <div
      className={`relative w-[168px] rounded-[1.85rem] border border-black/20 bg-[#111] p-[6px] shadow-2xl ${className}`}
    >
      {image ? (
        <div className="relative aspect-[9/19.4] overflow-hidden rounded-[1.4rem] bg-black">
          <Image src={image} alt={alt} fill className="object-cover object-top" sizes="168px" />
        </div>
      ) : (
        <div
          className="relative overflow-hidden rounded-[1.25rem] px-3 pb-4 pt-7"
          style={{ background: p.screen, minHeight: 280 }}
        >
          <div className="absolute left-1/2 top-2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-black/40" />
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span>09:41</span>
            <span>LTE</span>
          </div>
          <p className="mt-5 font-serif text-xl text-white">{p.title}</p>
          <div className="mt-4 h-1.5 w-16 rounded-full" style={{ background: p.bar }} />
          <div className="mt-5 space-y-2">
            {["Pipeline", "Field visit", "Invoice"].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-[10px] text-white/90"
              >
                <span>{row}</span>
                <span className="h-1.5 w-8 rounded-full" style={{ background: p.bar }} />
              </div>
            ))}
          </div>
          <div
            className="mt-5 rounded-xl px-3 py-3 text-[10px] font-medium"
            style={{ background: p.chip, color: "#1a1612" }}
          >
            Live status · RBAC
          </div>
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
      <div className="relative h-[450px] w-[240px]">
        <PhoneMock
          theme={theme}
          image={screens[1].src}
          alt={screens[1].alt}
          className="absolute left-0 top-10 rotate-[-8deg]"
        />
        <PhoneMock
          theme={theme}
          image={screens[0].src}
          alt={screens[0].alt}
          className="absolute right-0 top-0 rotate-[7deg]"
        />
      </div>
    );
  }

  return <PhoneMock theme={theme} image={screens[0]?.src} alt={screens[0]?.alt} />;
}

export function DeviceStack() {
  return (
    <div className="relative mx-auto h-[450px] w-[280px] sm:h-[470px] sm:w-full sm:max-w-md">
      <PhoneMock
        theme="crm"
        image="/screens/solar-crm-map.png"
        alt="Solar CRM Green Energy map"
        className="absolute left-2 top-10 rotate-[-8deg] sm:left-8"
      />
      <PhoneMock
        theme="solar"
        image="/screens/imt360-billbook.png"
        alt="IMT Solar 360 Billbook"
        className="absolute right-0 top-0 rotate-[9deg] sm:right-6"
      />
    </div>
  );
}
