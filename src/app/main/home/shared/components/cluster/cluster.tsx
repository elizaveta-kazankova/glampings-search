import React from 'react';
import './cluster.scss';

interface HomeClusterProps {
  lat: number;
  lng: number;
  count: number;
}

export function HomeCluster({ count }: HomeClusterProps): JSX.Element {
  return <div className='cluster'>{count}</div>;
}
