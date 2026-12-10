import GoogleMapReact, { MapOptions, Props as MapProps } from 'google-map-react';
import React, { ReactElement } from 'react';
import { configuration } from '@configuration';

export function GoogleMap({ options, ...restProps }: MapProps): ReactElement {
  return (
    <GoogleMapReact
      {...restProps}
      bootstrapURLKeys={{
        key: process.env.REACT_APP_GOOGLE_API_KEY as string,
        language: configuration.language.default
      }}
      yesIWantToUseGoogleMapApiInternals
      options={
        {
          ...options,
          zoomControl: false,
          scaleControl: false,
          fullscreenControl: false,
          gestureHandling: 'greedy',
          backgroundColor: '#D9DCE3',
          restriction: {
            latLngBounds: {
              east: 3,
              north: 60,
              south: 47,
              west: -10
            },
            strictBounds: false
          },
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'on' }]
            },
            {
              featureType: 'administrative.country',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        } as MapOptions
      }
    />
  );
}
