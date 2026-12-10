import { isAnyOf } from '@reduxjs/toolkit';
import { omit } from 'lodash';
import { of } from 'rxjs';
import { catchError, debounceTime, filter, map, switchMap } from 'rxjs/operators';
import { AuthActions } from '@shared/auth';
import { ProfileSelectors } from '@shared/profile';
import { SearchPaginationRequest, searchService } from '@shared/search';
import { Epics } from '@store/types';
import { HomeView } from '../enums';
import { HomePageActions } from './actions';
import { HomePageSelectors } from './selectors';

function transformParams(filters: SearchPaginationRequest, view: HomeView): SearchPaginationRequest {
  if (view === HomeView.LIST) {
    return omit(filters, ['topRightLat', 'topRightLng', 'bottomLeftLat', 'bottomLeftLng']);
  }

  return omit(filters, ['orderBy', 'desc']);
}

export const homePageEpics: Epics = {
  loadItems: (action$, state$) => action$.pipe(
    filter(HomePageActions.loadItems.match),
    switchMap((action) => {
      const view = HomePageSelectors.view(state$.value);
      const browserCoords = ProfileSelectors.coords(state$.value);

      const params = {
        ...(HomePageSelectors.filters(state$.value) || {}),
        ...('payload' in action ? action.payload : {})
      };

      if (params.orderBy === 'distance') {
        params.browserLatitude = browserCoords.latitude;
        params.browserLongitude = browserCoords.longitude;
      }

      return searchService.search(transformParams(params, view)).pipe(
        map((response) => HomePageActions.loadItemsSuccess(response)),
        catchError((error) => of(HomePageActions.loadItemsFailure(error)))
      );
    })
  ),

  changeFilter: (action$) => action$.pipe(
    filter(HomePageActions.changeFilter.match),
    debounceTime(600),
    map(() => HomePageActions.loadItems({ page: 1 }))
  ),

  resetFilter: (action$) => action$.pipe(
    filter(isAnyOf(HomePageActions.resetFilter, HomePageActions.toggleView)),
    map(() => HomePageActions.loadItems({ page: 1 }))
  ),

  unauthorizeSuccess: (action$) => action$.pipe(
    filter(AuthActions.unauthorizeSuccess.match),
    map(() => HomePageActions.resetState())
  )
};
