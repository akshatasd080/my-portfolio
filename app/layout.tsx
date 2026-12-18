import type { Metadata } from "next";
import { Caveat, IBM_Plex_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const script = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akshat Saxena — Data Analyst / Flutter Developer",
  description:
    "Portfolio of Akshat Saxena, a Data Analyst and Flutter Developer in Ghaziabad building dashboards, CRM, HRMS, and production mobile apps.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Akshat Saxena — Data Analyst / Flutter Developer",
    description:
      "Data analysis, Power BI & Chart.js dashboards, Flutter apps, and Play Store releases.",
    type: "website",
  },
};

const themeBoot = `
try {
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
} catch {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${serif.variable} ${mono.variable} ${script.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="min-h-full bg-bg text-ink">
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
