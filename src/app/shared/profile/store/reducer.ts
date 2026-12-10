import { createReducer } from '@reduxjs/toolkit';
import { configuration } from '@configuration';
import { AuthActions } from '@shared/auth/store/actions';
import { ProfileActions } from './actions';
import { ProfileState } from './state';

const initialState: ProfileState = {
  profile: null,
  isRefreshing: false,
  coords: configuration.map.defaultCoords
};

export const profileReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(ProfileActions.refreshProfile, (state) => {
      state.isRefreshing = true;
    })
    .addCase(ProfileActions.refreshProfileSuccess, (state, { payload }) => {
      state.isRefreshing = false;
      state.profile = payload;
    })
    .addCase(ProfileActions.refreshProfileFailure, (state) => {
      state.isRefreshing = false;
    })
    .addCase(ProfileActions.getLocationSuccess, (state, { payload }) => {
      state.coords = payload;
    })
    .addCase(AuthActions.authorizeSuccess, (state, { payload }) => {
      state.profile = payload.response.user;
    })
    .addCase(ProfileActions.clearProfile, () => initialState);
});
