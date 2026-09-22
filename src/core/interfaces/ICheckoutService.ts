import { PriceCalculationResult } from '../models/PriceCalculationResult';

export interface ICheckoutService {
  checkout(): PriceCalculationResult;
}
