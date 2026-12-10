import React from 'react';
import './property-marker.scss';
import { HomeMarker, HomeMarkerProps } from '../marker/marker';

interface HomePropertyMarkerProps extends Omit<HomeMarkerProps, 'children'> {
  imageURL: string;
}

export function HomePropertyMarker({ imageURL, ...restProps }: HomePropertyMarkerProps): JSX.Element {
  return (
    <HomeMarker {...restProps}>
      <div className='property-marker-image' style={{ backgroundImage: `url(${imageURL})` }} />
    </HomeMarker>
  );
}
