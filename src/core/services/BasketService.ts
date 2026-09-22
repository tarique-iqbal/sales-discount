import { injectable } from 'inversify';

import { Product } from '../models/Product';
import { IBasketService } from '../interfaces/IBasketService';

@injectable()
export class BasketService implements IBasketService {
  private products: Product[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
  }

  removeProduct(productId: string): void {
    const index = this.products.findIndex(
      (product) => product.id === productId,
    );
    if (index === -1) return;
    this.products.splice(index, 1);
  }

  getProducts(): Product[] {
    return [...this.products];
  }

  clearBasket(): void {
    this.products = [];
  }
}
