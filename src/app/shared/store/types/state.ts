import { HomePageState } from '@app/main/home/shared/store/state';
import { AuthState } from '@shared/auth/store/state';
import { ProfileState } from '@shared/profile/store/state';

export interface AppState {
  profile: ProfileState;
  auth: AuthState;
  homePage: HomePageState;
}
