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
        title="My Website for Chandu Prem Lal"
        description="I’m building a website for Chandu Prem Lal, a photographer who captures Indianapolis, my first home in the US. It’s still a work in progress."
        video="/work/playground/video-chandu-compressed.mp4"
        width={2556}
        height={1316}
        href="https://chandulal.vercel.app/"
      />
      <ProjectSlide
        title="My Favorite Albums of All Time"
        description="I’m a musician and audio engineer, and I’ve always preferred listening to full albums over individual songs. I put together this site to share my favorites."
        video="/work/playground/albumshowcase.mp4"
        width={2938}
        height={1592}
        href="https://albumshowcase.vercel.app/"
      />
      <ProjectSlide
        title="My Marketing Design Work"
        description="I designed these banners and marketing materials for educational events for medical professionals. I brought them together here as a collection of my work."
        video="/work/playground/cehp vid.mp4"
        width={1954}
        height={1060}
        href="https://cehp-gallery.vercel.app/"
      />
    </Presentation>
  );
}
