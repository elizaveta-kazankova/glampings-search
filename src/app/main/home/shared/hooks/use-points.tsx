import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import useSupercluster from 'use-supercluster';
import { PropertiesGroup } from '@shared/properties-group';
import { Property } from '@shared/property';
import { HomePageSelectors } from '../store';
import { Point, PointData, PointProperties } from '../types';

const createPoint = ({ item, searchParams }: PointData): Point => {
  const isProperty = item instanceof Property;

  return {
    type: 'Feature',
    properties: {
      cluster: false,
      id: item.id,
      imageURL: item.photos.length > 0 ? item.photos[0].thumbnail128?.link : '',
      pageURL: isProperty ? '/property' : '/properties-group',
      searchParams: isProperty ? undefined : searchParams?.toString(),
      isPremium: item.isPremium
    },
    geometry: {
      type: 'Point',
      coordinates: [item.location.lng || item.location.fakeLng, item.location.lat || item.location.fakeLat]
    }
  };
};

const createPoints = (data: Array<Property | PropertiesGroup>, searchParams: URLSearchParams): Array<Point> => data.map((item) => createPoint({
  item,
  searchParams
}));

export function usePoints(zoom: number, bounds: [number, number, number, number]): Array<Point> {
  const items = useSelector(HomePageSelectors.items);

  const [searchParams] = useSearchParams();

  const points = createPoints(items, searchParams);

  const { clusters } = useSupercluster<PointProperties, PointProperties>({
    points,
    bounds,
    zoom: zoom,
    options: { radius: 120 }
  });

  return clusters;
}
