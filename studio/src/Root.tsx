import React from 'react';
import {Composition} from 'remotion';
import {StudioSample} from './scenes/StudioSample';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="StudioSample"
        component={StudioSample}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1520}
      />
    </>
  );
};
