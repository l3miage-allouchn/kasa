/** Personne qui propose un logement. */
export type Host = {
  id: number;
  name: string;
  picture: string | null;
};

/** Logement tel qu'il apparaît dans la liste de l'API. */
export type Property = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover: string | null;
  location: string | null;
  price_per_night: number;
  rating_avg: number;
  ratings_count: number;
  host: Host;
};

/** Logement complet, tel qu'il est renvoyé par la route de détail. */
export type PropertyDetails = Property & {
  pictures: string[];
  equipments: string[];
  tags: string[];
};
