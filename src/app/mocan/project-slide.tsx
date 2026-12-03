import styles from "./presentation.module.css";

type ProjectSlideProps = {
  title: string;
  description: string;
  video: string;
  poster?: string;
  href: string;
};

export function ProjectSlide({ title, description, video, poster, href }: ProjectSlideProps) {
  return (
    <section className={`${styles.slide} ${styles.project}`} aria-label={title}>
      <video
        className={styles.projectVideo}
        src={video}
        poster={poster}
        aria-label={`${title} preview`}
        controls
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className={styles.projectDetails}>
        <div>
          <h2 className={styles.projectTitle}>{title}</h2>
          <p className={styles.projectDescription}>{description}</p>
        </div>
        <a className={styles.projectCta} href={href} target="_blank" rel="noopener noreferrer">
          View project<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
