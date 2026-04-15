import axios from 'axios';
import WeatherService from './WeatherService';

jest.mock('axios');

describe('WeatherService', () => {
  beforeEach(() => jest.resetAllMocks());

  test('getCurrentWeather calls axios and returns data', async () => {
    axios.get.mockResolvedValue({ data: { name: 'Test City' } });
    const data = await WeatherService.getCurrentWeather('Test City', 'metric');
    expect(axios.get).toHaveBeenCalled();
    expect(data).toEqual({ name: 'Test City' });
  });

  test('getForecast processes and returns daily summary', async () => {
    const fakeList = [
      { dt: 1680000000, main: { temp: 10, humidity: 50, pressure: 1010 } },
      { dt: 1680086400, main: { temp: 12, humidity: 55, pressure: 1008 } },
    ];
    axios.get.mockResolvedValue({ data: { list: fakeList } });
    const res = await WeatherService.getForecast('Test City', 'metric');
    expect(res.daily).toBeDefined();
    expect(Array.isArray(res.daily)).toBe(true);
  });
});
