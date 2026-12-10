import { createSelector } from '@reduxjs/toolkit';
import { AppState } from '@store/types';
import { ProfileState } from './state';

const selectFeature = (state: AppState): ProfileState => state.profile;

export class ProfileSelectors {
  public static profile = createSelector(
    selectFeature,
    (state) => state.profile
  );

  public static isRefreshing = createSelector(
    selectFeature,
    (state) => state.isRefreshing
  );

  public static coords = createSelector(
    selectFeature,
    (state) => state.coords
  );
}
