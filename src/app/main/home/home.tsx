import React, { ReactElement, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { HomeMap } from './shared/components';
import { HomePageActions } from './shared/store';
import './home.scss';

export default function HomePage(): ReactElement {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navigateToPremium = (): void => {
    navigate('/premium');
  };

  useEffect(() => {
    dispatch(HomePageActions.loadItems({}));
  }, []);

  return (
    <main className='home'>
      <HomeMap onPremiumMarkerClick={navigateToPremium} />
    </main>
  );
}
