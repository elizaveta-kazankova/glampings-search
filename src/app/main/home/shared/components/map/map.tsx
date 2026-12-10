import GoogleMapReact from 'google-map-react';
import React, { ReactElement, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { configuration } from '@configuration';
import { GoogleMap } from '@shared/google-map';
import { ProfileSelectors } from '@shared/profile';
import { usePoints, usePremiumRanges } from '../../hooks';
import { HomePageActions, HomePageSelectors } from '../../store';
import { getMarkers } from '../../utils';
import { HomeMapControls } from '../map-controls/map-controls';
import './map.scss';

interface HomeMapProps {
  onPremiumMarkerClick: () => void;
}

export function HomeMap({ onPremiumMarkerClick }: HomeMapProps): ReactElement {
  const mapRef = useRef<google.maps.Map | null>(null);
  const dispatch = useDispatch();
  const [bounds, setBounds] = useState<[number, number, number, number] | null>(null);

  const profile = useSelector(ProfileSelectors.profile);
  const center = useSelector(HomePageSelectors.center);
  const zoom = useSelector(HomePageSelectors.zoom);
  const placeCoords = useSelector(HomePageSelectors.placeCoords);

  const points = usePoints(zoom as number, bounds as [number, number, number, number]);
  const items = useMemo(
    () => getMarkers(points, !!profile?.arePremiumFeaturesAvailable, onPremiumMarkerClick),
    [points, profile?.arePremiumFeaturesAvailable]
  );
  usePremiumRanges(points, mapRef.current as google.maps.Map);

  const googleApiLoaded = ({ map }: { map: google.maps.Map }): void => {
    mapRef.current = map;
  };

  const mapChanged = ({ zoom, bounds, center }: GoogleMapReact.ChangeEventValue): void => {
    setBounds([bounds.nw.lng, bounds.se.lat, bounds.se.lng, bounds.nw.lat]);
    dispatch(HomePageActions.saveSelectedPosition({ zoom, center }));
    dispatch(
      HomePageActions.changeFilter({
        topRightLat: bounds.ne.lat,
        topRightLng: bounds.ne.lng,
        bottomLeftLat: bounds.sw.lat,
        bottomLeftLng: bounds.sw.lng
      })
    );
  };

  useEffect(() => {
    if (placeCoords) {
      mapRef.current?.setZoom(zoom as number);
      mapRef.current?.panTo(placeCoords);
    }
  }, [placeCoords]);

  return (
    <>
      <HomeMapControls mapRef={mapRef} />
      <div className='map'>
        <GoogleMap
          center={{
            lat: center?.lat || configuration.map.defaultCoords.latitude,
            lng: center?.lng || configuration.map.defaultCoords.longitude
          }}
          zoom={zoom || configuration.map.initialZoom}
          onGoogleApiLoaded={googleApiLoaded}
          onChange={mapChanged}>
          {items}
        </GoogleMap>
      </div>
    </>
  );
}
