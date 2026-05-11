import "@/styles/globals.scss";
import "swiper/css";

import "@/components/clone/Navbar.css";
import "@/components/clone/CompareView.css";
import "@/components/clone/ExhibitionView.css";
import "@/components/clone/TechSpecsView.css";
import "@/components/clone/HowToUseView.css";
import "@/components/clone/FeatureSection.css";
import "@/components/clone/Hero.css";
import "@/styles/InstantCameras.css";
import "@/styles/InstantFilm.css";
import "@/styles/InstantPrinters.css";
import "@/styles/InstantAccessories.css";
import "@/styles/InstantMusic.css";
import "@/styles/InstantDeveloping.css";
import "@/styles/InstantWhatsNew.css";

import type { AppProps } from "next/app";
import { useRouter } from "next/router";

import { siteFont } from "@/lib/fonts";
import { useVhFix } from "@/hooks/useVhFix";
import Navbar from "@/components/clone/Navbar";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  useVhFix();

  const handleTabChange = (tab: string) => {
    router.push(`/?view=${encodeURIComponent(tab)}`);
  };

  return (
    <div className={`${siteFont.variable} ${siteFont.className}`}>
      <Navbar onTabChange={handleTabChange} />
      <Component {...pageProps} />
    </div>
  );
}
