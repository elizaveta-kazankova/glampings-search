import { User } from '@shared/user';

export interface ProfileState {
  profile: User | null;
  isRefreshing: boolean;
  coords: Partial<GeolocationCoordinates>;
}
