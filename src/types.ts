export type Currency = 'USD' | 'INR';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // Base price in USD
  category: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BillingInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
