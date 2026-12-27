export interface JustWatchPackage {
  clearName: string;
  icon?: string | null;
  packageId: number;
  shortName: string;
}

export interface JustWatchOffer {
  currency?: string | null;
  dateCreated?: string | null;
  lastChangePercent?: number | null;
  lastChangeRetailPrice?: string | null;
  monetizationType: string;
  package?: JustWatchPackage | null;
  retailPrice?: string | null;
}

export interface JustWatchUpcomingRelease {
  package?: JustWatchPackage | null;
  releaseDate: string;
}

export interface JustWatchContent {
  externalIds?: { imdbId?: string | null; tmdbId?: string | null } | null;
  fullPath?: string | null;
  originalReleaseYear?: number | null;
  posterUrl?: string | null;
  shortDescription?: string | null;
  title?: string | null;
  upcomingReleases?: JustWatchUpcomingRelease[] | null;
}

export interface JustWatchEdge {
  node: {
    content?: JustWatchContent | null;
    id: string;
    objectId: number;
    objectType: string;
    offers?: JustWatchOffer[] | null;
  };
}

export interface JustWatchTitlesPage {
  edges?: JustWatchEdge[] | null;
  pageInfo?: { endCursor: string | null; hasNextPage: boolean } | null;
  totalCount: number;
}
