import type { ReactNode } from "react";

/** Cadre commun aux icônes. Elles sont décoratives, donc cachées aux lecteurs d'écran. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Cœur : favoris. Contour repris de la maquette Figma. */
export function HeartIcon() {
  return (
    <Icon>
      <path d="M6 10.66C5.97 10.66 5.94 10.65 5.91 10.63C5.71 10.53 1 8.05 1 4.28C1 2.66 2.32 1.34 3.94 1.34C4.71 1.34 5.45 1.65 6 2.19C6.55 1.65 7.29 1.34 8.06 1.34C9.68 1.34 11 2.66 11 4.28C11 8.06 6.29 10.53 6.09 10.63C6.06 10.65 6.03 10.66 6 10.66Z" />
    </Icon>
  );
}

/** Bulle : messagerie. Contour repris de la maquette Figma. */
export function MessageIcon() {
  return (
    <Icon>
      <path d="M3.02 10.13C2.95 10.13 2.88 10.11 2.82 10.08C2.64 10 2.53 9.83 2.53 9.64L2.53 8.68H1.75C1.34 8.68 1 8.35 1 7.93V2.62C1 2.21 1.34 1.87 1.75 1.87H10.24C10.66 1.87 11 2.21 11 2.62V7.93C11 8.35 10.66 8.68 10.24 8.68H4.8L3.35 10C3.25 10.08 3.14 10.13 3.02 10.13Z" />
    </Icon>
  );
}

/** Silhouette : connexion. Absente de la maquette, donc dessinée pour le projet. */
export function UserIcon() {
  return (
    <Icon>
      <circle cx="6" cy="4" r="2" />
      <path d="M2 10.5a4 4 0 0 1 8 0" />
    </Icon>
  );
}

/** Trois traits : ouvrir le menu mobile. */
export function MenuIcon() {
  return (
    <Icon>
      <path d="M3.4 2.8h7.8M.8 6h10.4M5.6 9.2h5.6" />
    </Icon>
  );
}

/** Croix : fermer le menu mobile. */
export function CloseIcon() {
  return (
    <Icon>
      <path d="m2 2 8 8M10 2l-8 8" />
    </Icon>
  );
}

/** Flèche vers la gauche : retour. */
export function ArrowLeftIcon() {
  return (
    <Icon>
      <path d="M10 6H2.5M5 3.5 2.5 6 5 8.5" />
    </Icon>
  );
}

/** Repère de carte : lieu du logement. */
export function LocationIcon() {
  return (
    <Icon>
      <path d="M6 1a4 4 0 0 1 4 4c0 3-4 6-4 6S2 8 2 5a4 4 0 0 1 4-4Z" />
      <circle cx="6" cy="5" r="1.5" />
    </Icon>
  );
}

/** Étoile pleine : note de l'hôte. */
export function StarIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="m6 1.2 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.5-3 1.5.6-3.3L1.2 4.7l3.3-.5Z"
      />
    </Icon>
  );
}

/** Petite flèche vers le bas : bloc dépliable. */
export function ChevronIcon() {
  return (
    <Icon>
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </Icon>
  );
}
