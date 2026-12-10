import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ProfileSelectors } from '@shared/profile';
import { Point } from '../types';

export function usePremiumRanges(points: Array<Point>, map: google.maps.Map): void {
  const profile = useSelector(ProfileSelectors.profile);
  const [premiumRanges, setPremiumRanges] = useState<Array<google.maps.Circle>>([]);

  const removeRanges = (): void => {
    for (const premiumRange of premiumRanges) {
      premiumRange.setMap(null);
    }
  };

  useEffect(() => {
    const premiumRanges = [];

    removeRanges();
    for (const point of points) {
      const { isPremium } = point.properties;
      const [longitude, latitude] = point.geometry.coordinates;

      if (isPremium && !profile?.arePremiumFeaturesAvailable) {
        premiumRanges.push(
          new google.maps.Circle({
            fillColor: '#242424',
            fillOpacity: 0.2,
            strokeWeight: 0,
            center: { lat: Number(latitude), lng: Number(longitude) },
            radius: 5000,
            map
          })
        );
      }
    }

    setPremiumRanges(premiumRanges);
  }, [points, profile?.arePremiumFeaturesAvailable]);
}
