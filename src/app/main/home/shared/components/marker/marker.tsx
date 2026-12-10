import React, { ReactNode } from 'react';
import { AppLink } from '@shared/link';
import './marker.scss';

export interface HomeMarkerProps {
  lat: number;
  lng: number;
  children: ReactNode;
  path?: string;
  onClick?: () => void;
}

export function HomeMarker({ children, path, onClick }: HomeMarkerProps): JSX.Element {
  return (
    <div className='marker'>
      {children}
      <AppLink
        href={path}
        onClick={onClick}
        className='marker-link' />
    </div>
  );
}
