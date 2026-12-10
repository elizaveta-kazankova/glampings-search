import React, { MutableRefObject, ReactElement } from 'react';
import { useSelector } from 'react-redux';
import { configuration } from '@configuration';
import { Button } from '@shared/button';
import { Icon } from '@shared/icon';
import { ProfileSelectors } from '@shared/profile';
import { ZoomButton } from '@shared/zoom-button';
import { HomePageSelectors } from '../../store/selectors';
import './map-controls.scss';

interface HomeMapControlsProps {
  mapRef: MutableRefObject<google.maps.Map | null>;
}

export function HomeMapControls({ mapRef }: HomeMapControlsProps): ReactElement {
  const zoom = useSelector(HomePageSelectors.zoom);
  const profileCoords = useSelector(ProfileSelectors.coords);

  const panToProfileCoords = (): void => {
    mapRef.current?.setZoom(configuration.map.defaultZoom);
    mapRef.current?.panTo({
      lat: profileCoords.latitude as number,
      lng: profileCoords.longitude as number
    });
  };

  return (
    <div className='map-controls'>
      <Button
        onClick={panToProfileCoords}
        variant='secondary'
        className='home-button'
        isRound>
        <Icon variant='discovery' />
      </Button>
      {!!zoom && <ZoomButton
        zoom={zoom}
        mapRef={mapRef}
        className='map-controls-zoom' />}
    </div>
  );
}
