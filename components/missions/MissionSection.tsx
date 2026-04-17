import Image from "next/image";
import styles from "./MissionsPage.module.css";
import type { Mission } from "./missionsData";

type MissionSectionProps = {
  mission: Mission;
};

export default function MissionSection({ mission }: MissionSectionProps) {
  return (
    <section className={`${styles.snapSection} ${styles.missionPage}`}>
      <div className={styles.missionNameSidebar}>{mission.sidebarTitle}</div>

      <div className={`${styles.missionContent} ${styles.fadeInElement}`}>
        <div className={styles.missionHeader}>
          <h2>{mission.title}</h2>
          <p className={styles.subtitle}>{mission.subtitle}</p>
        </div>

        <div className={styles.missionGrid}>
          <div className={styles.textBlock}>
            {mission.overviewTitle && <h3>{mission.overviewTitle}</h3>}
            {mission.overview && <p>{mission.overview}</p>}

            {mission.statusTitle && <h3>{mission.statusTitle}</h3>}
            {mission.status && <p>{mission.status}</p>}

            {mission.extraParagraph && <p>{mission.extraParagraph}</p>}
          </div>

          <div className={styles.imageContainer}>
            <Image
              src={mission.image}
              alt={mission.imageAlt}
              width={700}
              height={700}
              className={styles.missionImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}