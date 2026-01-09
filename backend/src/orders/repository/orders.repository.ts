import { Order } from '../dtos/order.dto';

export class OrdersRepository {
  private orders: Order[] = [];

  findAll(): Order[] {
    return this.orders;
  }

  save(order: Order): Order {
    this.orders.push(order);
    return order;
  }

  update(id: string, data: Partial<Order>): Order | undefined {
    const order = this.orders.find(o => o.id === id);
    if (!order) return undefined;

    Object.assign(order, data);
    return order;
  }

  remove(id: string): void {
    this.orders = this.orders.filter(o => o.id !== id);
  }
}
