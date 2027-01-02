import React from 'react';
import {Composition} from 'remotion';
import {StudioSample} from './scenes/StudioSample';
import {MainScene} from '../../videos/image-animation/5y-investment-ranking-01/scenes/MainScene';
import {MainScene as SipMilestonesScene} from '../../videos/image-animation/sip-1-crore-milestones-01/scenes/MainScene';
import {MainScene as RetentionFundRankingScene} from '../../videos/image-animation/retention-fund-ranking-01/scenes/MainScene';
import {MainScene as AiTechFunds3YProjectionScene} from '../../videos/image-animation/ai-tech-funds-3y-projection-01/scenes/MainScene';
import {MainScene as InvestmentPerformanceScene} from '../../videos/image-animation/2026-investment-performance-01/scenes/MainScene';
import {MainScene as SipLongTermGrowthScene} from '../../videos/image-animation/sip-5000-long-term-growth-01/scenes/MainScene';
import {MainScene as Sip2000LongTermGrowthScene} from '../../videos/image-animation/sip-2000-long-term-growth-01/scenes/MainScene';
import {MainScene as Sip10000LongTermGrowthScene} from '../../videos/image-animation/sip-10000-long-term-growth-01/scenes/MainScene';
import {MainScene as ItCompaniesRevenueScene} from '../../videos/image-animation/it-companies-revenue-ranking-01/scenes/MainScene';
import {MainScene as NiftyTopFiveWinnersScene} from '../../videos/image-animation/2026-nifty-top-5-winners-01/scenes/MainScene';
import {MainScene as NiftyMidcapTopFiveWinnersScene} from '../../videos/image-animation/nifty-midcap-top-5-winners-01/scenes/MainScene';
import {MainScene as TopFiveSectorsScene} from '../../videos/image-animation/2026-top-5-sectors-01/scenes/MainScene';
import {MainScene as LargeCapFunds2026Scene} from '../../videos/image-animation/2026-large-cap-funds-01/scenes/MainScene';
import {MainScene as MidCapFunds2026Scene} from '../../videos/image-animation/2026-mid-cap-funds-01/scenes/MainScene';
import {MainScene as SmallCapFunds2026Scene} from '../../videos/image-animation/2026-small-cap-funds-01/scenes/MainScene';
import {MainScene as MultiCapFunds2026Scene} from '../../videos/image-animation/2026-multi-cap-funds-01/scenes/MainScene';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="MultiCapFunds2026"
        component={MultiCapFunds2026Scene}
        durationInFrames={510}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="SmallCapFunds2026"
        component={SmallCapFunds2026Scene}
        durationInFrames={510}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="MidCapFunds2026"
        component={MidCapFunds2026Scene}
        durationInFrames={510}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="LargeCapFunds2026"
        component={LargeCapFunds2026Scene}
        durationInFrames={510}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="StudioSample"
        component={StudioSample}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="Sip10000LongTermGrowth"
        component={Sip10000LongTermGrowthScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="Sip2000LongTermGrowth"
        component={Sip2000LongTermGrowthScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="Sip5000LongTermGrowth"
        component={SipLongTermGrowthScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="InvestmentPerformance2026"
        component={InvestmentPerformanceScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="AiTechFunds3YProjection"
        component={AiTechFunds3YProjectionScene}
        durationInFrames={570}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="RetentionFundRanking"
        component={RetentionFundRankingScene}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="SipOneCroreMilestones"
        component={SipMilestonesScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="TopFiveSectors2026"
        component={TopFiveSectorsScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="NiftyMidcapTopFiveWinners2026"
        component={NiftyMidcapTopFiveWinnersScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="NiftyTopFiveWinners2026"
        component={NiftyTopFiveWinnersScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="ItCompaniesRevenueRanking"
        component={ItCompaniesRevenueScene}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1400}
      />
      <Composition
        id="FiveYearInvestmentRanking"
        component={MainScene}
        durationInFrames={660}
        fps={30}
        width={1080}
        height={1400}
      />
    </>
  );
};
