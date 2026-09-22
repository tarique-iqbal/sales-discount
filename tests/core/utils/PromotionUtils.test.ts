import { sortPromotions } from '../../../src/core/utils/PromotionUtils';
import { IPromotion } from '../../../src/core/interfaces/IPromotion';

function makePromotion(executionOrder: number): IPromotion {
  return {
    getExecutionOrder: () => executionOrder,
    apply: () => 0,
  };
}

describe('sortPromotions', () => {
  it('should return promotions ordered by execution order', () => {
    const third = makePromotion(3);
    const first = makePromotion(1);
    const second = makePromotion(2);

    expect(sortPromotions([third, first, second])).toEqual([
      first,
      second,
      third,
    ]);
  });

  it('should not mutate the input array', () => {
    const third = makePromotion(3);
    const first = makePromotion(1);
    const second = makePromotion(2);
    const promotions = [third, first, second];

    sortPromotions(promotions);

    expect(promotions).toEqual([third, first, second]);
  });
});
