 export type OrderStatus = "completed" | "pending" | "cancelled";

interface Customer {
  id: string;
  name: string;
}

export interface OrderItem {
  sku: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customer: Customer;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
}
