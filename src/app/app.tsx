import './app.scss';
import 'reflect-metadata';
import React, { ReactElement, Suspense, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { GetScrollRestorationKeyFunction, Navigate, Route, Routes, ScrollRestoration } from 'react-router-dom';
import { lazyWithRetry } from '@shared/lazy-with-retry';
import { AppActions } from '@store/actions';

const HomePage = lazyWithRetry(() => import('./main/home/home'), 'HomePage');

export function App(): ReactElement {
  const dispatch = useDispatch();

  const getScrollRestorationKey: GetScrollRestorationKeyFunction = (location) => location.pathname;

  useEffect(() => {
    dispatch(AppActions.init());
  }, []);

  return (
    <div className='app'>
      <Routes>
        <Route path='/' element={<Navigate to='/home' replace />} />
        <Route
          path='/home'
          element={
            <Suspense>
              <HomePage />
            </Suspense>
          }
        />
      </Routes>
      <ScrollRestoration getKey={getScrollRestorationKey} />
    </div>
  );
}
