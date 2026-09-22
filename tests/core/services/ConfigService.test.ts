import { ConfigService } from '../../../src/core/services/ConfigService';

describe('ConfigService', () => {
  let configService: ConfigService;

  beforeEach(() => {
    configService = new ConfigService();
  });

  it('should return the configured value for a known key', () => {
    expect(configService.get<number>('DISCOUNT_AMOUNT')).toBe(5);
  });

  it('should throw when the key does not exist', () => {
    expect(() => configService.get('UNKNOWN_KEY')).toThrow(
      'Missing config value for key: UNKNOWN_KEY',
    );
  });
});
