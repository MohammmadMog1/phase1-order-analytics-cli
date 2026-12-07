type OrderStatus = "completed" | "pending" | "cancelled";

interface Customer {
  id: number;
  name: string;
}

interface OrderItem {
  sku: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customer: Customer;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: string;
}
