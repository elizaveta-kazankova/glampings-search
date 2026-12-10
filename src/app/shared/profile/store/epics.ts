import { of } from 'rxjs';
import { catchError, exhaustMap, filter, map, tap } from 'rxjs/operators';
import { AuthSelectors } from '@shared/auth';
import { AppActions } from '@store/actions';
import { storeRef } from '@store/store-ref';
import { Epics } from '@store/types';
import { profileService } from '../service';
import { ProfileActions } from './actions';

export const profileEpics: Epics = {
  getLocation: (action$) => action$.pipe(
    filter(ProfileActions.getLocation.match),
    tap(() => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          ({ coords }) => storeRef.dispatch?.(ProfileActions.getLocationSuccess(coords)),
          () => {
            storeRef.dispatch?.(ProfileActions.getLocationFailure());
          },
          { enableHighAccuracy: true }
        );
      }
    }),
    map(() => AppActions.noop())
  ),

  refreshProfile: (action$, state$) => action$.pipe(
    filter(ProfileActions.refreshProfile.match),
    filter(() => AuthSelectors.isAuthenticated(state$.value)),
    exhaustMap(() => profileService.getProfile({ relations: ['subscription'] }).pipe(
      map((user) => ProfileActions.refreshProfileSuccess(user)),
      catchError((error) => of(ProfileActions.refreshProfileFailure(error)))
    ))
  )
};
