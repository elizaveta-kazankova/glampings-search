import { Coords } from 'google-map-react';
import { Pagination } from '@shared/pagination';
import { SearchPaginationRequest } from '@shared/search/models';
import { SearchItem } from '@shared/search/types';
import { HomeView } from '../enums';

export interface HomePageState {
  isLoading: boolean;
  items: Array<SearchItem>;
  pagination: Pagination;
  filters: SearchPaginationRequest;
  center: Coords | null;
  zoom: number | null;
  placeCoords: Coords | null;
  view: HomeView;
}
