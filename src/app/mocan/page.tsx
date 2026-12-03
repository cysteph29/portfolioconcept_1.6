import type { Metadata } from "next";
import Image from "next/image";
import { Presentation } from "./presentation";
import { ProjectSlide } from "./project-slide";
import styles from "./presentation.module.css";

export const metadata: Metadata = {
  title: "Mocan — Cyril Stephen",
  description: "A design interview presentation by Cyril Stephen.",
  robots: { index: false, follow: false },
};

const designJourney = [
  { label: "School Of Medicine, IU", logo: "iu" },
  { label: "Salesforce", logo: "salesforce" },
  { label: "Axway", logo: "axway" },
  { label: "Human-Computer Interaction", logo: "iu" },
  { label: "The Ken (Via Chariot)", logo: "ken" },
  { label: "Intentionally Designed Solutions", logo: "ids" },
];

export default function MocanPage() {
  return (
    <Presentation>
      <section className={styles.slide} aria-labelledby="intro-title">
        <div className={styles.intro}>
          <Image className={styles.portrait} src="/assets/profilepic.png" alt="Cyril Stephen" width={120} height={120} priority />
          <h1 id="intro-title" className={styles.title}>
            Hello!<br />
            I’m Cyril, A Designer &amp;<br className={styles.desktopBreak} />
            {" "}Builder Based Out Of The Bay Area.
          </h1>
          <p className={styles.description}>
            I enjoy working fast, care about tiny details, and have an<br className={styles.desktopBreak} />
            {" "}appetite for things I haven&apos;t tried before.
          </p>
        </div>
      </section>
      <section className={`${styles.slide} ${styles.agenda}`} aria-labelledby="agenda-title">
        <h2 id="agenda-title" className={styles.agendaTitle}>Agenda</h2>
        <ol className={styles.agendaGrid}>
          {["Design Journey", "Photography Showcase", "Album Showcase", "Graphic Showcase"].map((label, index) => (
            <li className={styles.agendaCard} key={label}>
              <span className={styles.agendaNumber} aria-hidden="true">#{index + 1}</span>
              <span className={styles.agendaLabel}>{label}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${styles.slide} ${styles.agenda}`} aria-labelledby="journey-title">
        <h2 id="journey-title" className={styles.agendaTitle}>Design Journey</h2>
        <ol className={styles.journeyList}>
          {designJourney.map(({ label, logo }) => (
            <li className={styles.journeyRow} key={label}>
              <span className={styles.journeyIcon}>
                <Image src={`/assets/logo-${logo}.svg`} alt="" width={32} height={32} />
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
      </section>
      <ProjectSlide
        title="Showcasing Indianapolis' Best Photographer"
        description="A local legend, Chandu Prem Lal is a photographer with passion for capturing the city of Indianapolis, which was also my first 'home' in this country. This website is currently a WIP."
        video="/work/playground/video-chandu.mov"
        width={2556}
        height={1316}
        href="https://chandulal.vercel.app/"
      />
      <ProjectSlide
        title="My Favorite Albums OAT"
        description="As a musician and audio engineer, listening to albums has always been my default as opposed to individual songs."
        video="/work/playground/albumshowcase.mp4"
        width={2938}
        height={1592}
        href="https://albumshowcase.vercel.app/"
      />
      <ProjectSlide
        title="Marketing Design Showcase"
        description="A simple collection of banners and other marketing material I designed for educational events for medical professionals"
        video="/work/playground/cehp vid.mp4"
        width={1954}
        height={1060}
        href="https://cehp-gallery.vercel.app/"
      />
    </Presentation>
  );
}
