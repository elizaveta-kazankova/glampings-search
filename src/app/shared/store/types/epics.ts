import { UnknownAction } from '@reduxjs/toolkit';
import { Epic } from 'redux-observable';
import { AppState } from './state';

export type Epics = Record<
  string,
  Epic<
    UnknownAction,
    UnknownAction,
    AppState,
    {
      useDispatch: () => (action: UnknownAction) => void;
      useGetState: () => () => AppState;
    }
  >
>;
