import { values } from 'lodash';
import { combineEpics, Epic } from 'redux-observable';
import { homePageEpics } from '@app/main/home/shared/store/epics';
import { authEpics } from '@shared/auth/store/epics';
import { profileEpics } from '@shared/profile/store/epics';

export const rootEpic = combineEpics(
  ...values<Epic>(profileEpics),
  ...values<Epic>(authEpics),
  ...values<Epic>(homePageEpics)
);
