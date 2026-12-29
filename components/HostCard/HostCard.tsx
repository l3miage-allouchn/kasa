import Image from "next/image";
import ButtonLink from "@/components/ButtonLink/ButtonLink";
import { StarIcon } from "@/components/Icons/Icons";
import type { Host } from "@/lib/types";
import styles from "./HostCard.module.css";

type HostCardProps = {
  host: Host;
  rating: number;
};

/** Bloc « Votre hôte » : photo, nom, note et liens vers la messagerie. */
export default function HostCard({ host, rating }: HostCardProps) {
  return (
    <section className={styles.card} aria-labelledby="votre-hote">
      <h2 id="votre-hote" className={styles.title}>
        Votre hôte
      </h2>

      <div className={styles.host}>
        {host.picture && (
          <Image
            src={host.picture}
            alt={`Portrait de ${host.name}`}
            width={82}
            height={82}
            className={styles.picture}
          />
        )}
        <p className={styles.name}>{host.name}</p>
        <p className={styles.rating}>
          <StarIcon />
          {/* Invisible à l'écran, mais lu par les lecteurs d'écran. */}
          <span className="visually-hidden">Note sur 5 :</span>
          {rating}
        </p>
      </div>

      <div className={styles.buttons}>
        <ButtonLink href="/messagerie">Contacter l’hôte</ButtonLink>
        <ButtonLink href="/messagerie">Envoyer un message</ButtonLink>
      </div>
    </section>
  );
}
