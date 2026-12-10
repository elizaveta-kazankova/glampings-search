import { homePageReducer } from '@app/main/home/shared/store/reducer';
import { authReducer } from '@shared/auth/store/reducer';
import { profileReducer } from '@shared/profile/store/reducer';

export const rootReducer = {
  profile: profileReducer,
  auth: authReducer,
  homePage: homePageReducer
};
