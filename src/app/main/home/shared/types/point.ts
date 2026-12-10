import Supercluster from 'supercluster';
import { SearchItem } from '@shared/search';

export interface PointData {
  item: Pick<SearchItem, 'id' | 'photos' | 'location' | 'isPremium'>;
  searchParams?: URLSearchParams;
}

export type PointProperties = Partial<Omit<Supercluster.ClusterProperties, 'cluster'>> & {
  cluster: boolean;
  id: number;
  imageURL: string;
  pageURL: string;
  searchParams?: string;
  isPremium: boolean;
};

export type Point = Supercluster.PointFeature<PointProperties>;
