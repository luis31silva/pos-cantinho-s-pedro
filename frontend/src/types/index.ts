export interface User {
  id: number;
  name: string;
}

export interface Table {
  id: number;
  name: string;
  status: 'free' | 'occupied';
  is_temporary: boolean;
  active_order?: Order | null;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
  product: Product;
}

export interface Order {
  id: number;
  table_id: number;
  status: 'open' | 'closed';
  total: number;
  items: OrderItem[];
}
