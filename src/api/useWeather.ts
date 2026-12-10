import { useQuery } from '@tanstack/react-query';
import { City, CurrentWeather, getCurrentWeather, searchCity } from './weather';
import { describeWeather } from '../lib/describeWeather';

export type CityWeatherResult = {
  city: City;
  current: CurrentWeather & {
    description: string;
  };
};

export function useCityWeather(name: string) {
  const normalizedName = name.trim().toLowerCase();

  return useQuery<CityWeatherResult, Error>({
    queryKey: ['weather', normalizedName],
    enabled: normalizedName.length > 0,
    staleTime: 5 * 60 * 1000,
    networkMode: 'always',
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    queryFn: async () => {
      const city = await searchCity(name);
      const weather = await getCurrentWeather(city.latitude, city.longitude);

      return {
        city,
        current: {
          ...weather,
          description: describeWeather(weather.weatherCode),
        },
      };
    },
  });
}