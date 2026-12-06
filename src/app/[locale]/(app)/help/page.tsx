import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { guideCopy, guideTopics } from "@/features/onboarding/guide-content";
import styles from "./help.module.css";

const firstTopics = ["today", "calendar", "focus"] as const;

export default async function HelpPage({
  params,
}: {
  params: Promise<{ locale: "es" | "en" }>;
}) {
  const { locale } = await params;
  const text = guideCopy[locale];
  const nav = await getTranslations("Nav");

  return (
    <div className={styles.guide}>
      <header>
        <Link className={styles.link} href="/today" prefetch={false}>
          {text.back}
        </Link>
        <h1 className="title">{text.title}</h1>
      </header>
      <section
        className={`surface ${styles.section}`}
        aria-labelledby="first-plan"
      >
        <h2 id="first-plan">{text.first}</h2>
        <p className="muted">{text.intro}</p>
        <ol className={styles.steps}>
          {firstTopics.map((topic) => (
            <li key={topic}>
              <a className={styles.link} href={`#guide-${topic}`}>
                {text.sections[topic].title}
              </a>
            </li>
          ))}
        </ol>
        <Link className={styles.link} href="/demo" prefetch={false}>
          {text.demo}
        </Link>
      </section>
      <nav className={styles.links} aria-label={text.topics}>
        {guideTopics.map(([topic]) => (
          <a className={styles.link} key={topic} href={`#guide-${topic}`}>
            {text.sections[topic].label}
          </a>
        ))}
      </nav>
      {guideTopics.map(([topic, destinations]) => {
        const section = text.sections[topic];
        const id = `guide-${topic}`;
        return (
          <section
            className={`surface ${styles.section}`}
            key={topic}
            aria-labelledby={id}
          >
            <h2 id={id} tabIndex={-1}>
              {section.title}
            </h2>
            <ol className={styles.steps}>
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className={styles.links}>
              {destinations.map((destination) => (
                <Link
                  className={styles.link}
                  href={`/${destination}`}
                  key={destination}
                  prefetch={false}
                >
                  {nav(destination)}
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
