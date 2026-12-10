import React, { ReactElement } from 'react';
import { Icon } from '@shared/icon';
import { HomeMarker, HomeMarkerProps } from '../marker/marker';

export function HomePremiumMarker(props: Omit<HomeMarkerProps, 'children'>): ReactElement {
  return (
    <HomeMarker {...props}>
      <Icon
        variant='lock-close'
        mask='yellow'
        className='premium-marker-icon' />
    </HomeMarker>
  );
}
