import React, { ReactElement } from 'react';
import { HomeCluster } from '../components/cluster/cluster';
import { HomePremiumMarker } from '../components/premium-marker/premium-marker';
import { HomePropertyMarker } from '../components/property-marker/property-marker';
import { Point } from '../types';

export function getMarkers(
  points: Array<Point>,
  arePremiumFeaturesAvailable: boolean,
  onPremiumMarkerClick: () => void
): Array<ReactElement> {
  return points.map((point) => {
    const [longitude, latitude] = point.geometry.coordinates;
    const {
      cluster: isCluster,
      point_count: pointsCount,
      id,
      pageURL,
      imageURL,
      searchParams,
      isPremium
    } = point.properties;

    if (isCluster) {
      return <HomeCluster
        key={`cluster-${point.id}`}
        lat={latitude}
        lng={longitude}
        count={pointsCount as number} />;
    }

    const entityName = `${pageURL.replace('/', '')}`;

    if (isPremium && !arePremiumFeaturesAvailable) {
      return (
        <HomePremiumMarker
          lat={latitude}
          lng={longitude}
          onClick={onPremiumMarkerClick}
          key={`marker-premium-${entityName}-${id}`}
        />
      );
    }

    return (
      <HomePropertyMarker
        key={`marker-${entityName}-${id}`}
        lat={latitude}
        lng={longitude}
        imageURL={imageURL}
        path={`${pageURL}/${id}?${searchParams}`}
      />
    );
  });
}
