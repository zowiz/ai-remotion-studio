import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

type BackgroundProps = {
  /** Path relative to the public directory, e.g. brand/background.png. */
  asset?: string;
  /** Used until the approved brand background is added. */
  fallbackColor?: string;
};

export const Background: React.FC<BackgroundProps> = ({
  asset,
  fallbackColor = '#F5F5F5',
}) => {
  return (
    <AbsoluteFill style={{backgroundColor: fallbackColor}}>
      {asset ? (
        <Img
          src={staticFile(asset)}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      ) : null}
    </AbsoluteFill>
  );
};
