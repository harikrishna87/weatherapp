import { RainAnimation } from './RainAnimation';
import { SnowAnimation } from './SnowAnimation';
import { CloudsAnimation } from './CloudsAnimation';
import { FogAnimation } from './FogAnimation';
import { SunRaysAnimation } from './SunRaysAnimation';
import { StarsAnimation } from './StarsAnimation';

export type WeatherAnimationType = 
  | 'clear-day'
  | 'clear-night'
  | 'cloudy'
  | 'rain-light'
  | 'rain-moderate'
  | 'rain-heavy'
  | 'snow-light'
  | 'snow-moderate'
  | 'snow-heavy'
  | 'fog'
  | 'thunderstorm';

interface WeatherAnimationsProps {
  type: WeatherAnimationType;
}

export const WeatherAnimations = ({ type }: WeatherAnimationsProps) => {
  const renderAnimations = () => {
    switch (type) {
      case 'clear-day':
        return (
          <>
            <SunRaysAnimation />
            <CloudsAnimation density="sparse" />
          </>
        );

      case 'clear-night':
        return (
          <>
            <StarsAnimation />
          </>
        );

      case 'cloudy':
        return (
          <>
            <CloudsAnimation density="dense" />
          </>
        );

      case 'rain-light':
        return (
          <>
            <CloudsAnimation density="moderate" />
            <RainAnimation intensity="light" />
          </>
        );

      case 'rain-moderate':
        return (
          <>
            <CloudsAnimation density="dense" />
            <RainAnimation intensity="moderate" />
          </>
        );

      case 'rain-heavy':
      case 'thunderstorm':
        return (
          <>
            <CloudsAnimation density="dense" />
            <RainAnimation intensity="heavy" />
          </>
        );

      case 'snow-light':
        return (
          <>
            <CloudsAnimation density="moderate" />
            <SnowAnimation intensity="light" />
          </>
        );

      case 'snow-moderate':
        return (
          <>
            <CloudsAnimation density="dense" />
            <SnowAnimation intensity="moderate" />
          </>
        );

      case 'snow-heavy':
        return (
          <>
            <CloudsAnimation density="dense" />
            <SnowAnimation intensity="heavy" />
          </>
        );

      case 'fog':
        return (
          <>
            <FogAnimation intensity="heavy" />
            <CloudsAnimation density="sparse" />
          </>
        );

      default:
        return <CloudsAnimation density="sparse" />;
    }
  };

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {renderAnimations()}
    </div>
  );
};
