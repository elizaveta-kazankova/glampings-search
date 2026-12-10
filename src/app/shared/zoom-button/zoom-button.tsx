import clsx from 'clsx';
import React, { MutableRefObject, ReactElement, MouseEvent } from 'react';
import { Button } from '@shared/button';
import { Icon } from '@shared/icon';
import './zoom-button.scss';

interface ZoomButtonProps {
  className?: string;
  zoom: number;
  mapRef: MutableRefObject<google.maps.Map | null>;
}

export function ZoomButton({ className, zoom, mapRef }: ZoomButtonProps): ReactElement {
  const zoomIn = (event: MouseEvent): void => {
    event.stopPropagation();
    if (zoom) {
      mapRef.current?.setZoom(zoom + 1);
    }
  };

  const zoomOut = (event: MouseEvent): void => {
    event.stopPropagation();
    if (zoom && zoom > 1) {
      mapRef.current?.setZoom(zoom - 1);
    }
  };

  return (
    <div className={clsx('zoombutton', className)}>
      <Button
        onClick={zoomIn}
        variant='secondary'
        className='zoombutton-zoomin'
        isBlock
        isRound>
        <Icon variant='plus' />
      </Button>
      <Button
        onClick={zoomOut}
        variant='secondary'
        className='zoombutton-zoomout'
        isBlock
        isRound>
        <Icon variant='minus' />
      </Button>
    </div>
  );
}
