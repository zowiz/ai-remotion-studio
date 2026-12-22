import React from 'react';
import {Composition} from 'remotion';
import {StudioSample} from './scenes/StudioSample';
import {MainScene} from '../../videos/image-animation/5y-investment-ranking-01/scenes/MainScene';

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
      <Composition
        id="FiveYearInvestmentRanking"
        component={MainScene}
        durationInFrames={255}
        fps={30}
        width={1080}
        height={1520}
      />
    </>
  );
};
