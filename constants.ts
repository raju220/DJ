import { MenuItem, ReceiptConfig } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { id: 1, name: 'Sukku Coffee', price: 5 },
  { id: 2, name: 'Panipuri', price: 10 },
  { id: 3, name: 'Samosa', price: 7 },
  { id: 4, name: 'Chicken Samosa', price: 15 },
  { id: 5, name: 'Mushroom', price: 30 },
  { id: 6, name: 'Bread Omelette', price: 30 },
  { id: 7, name: 'Boli', price: 10 },
  { id: 8, name: 'Momos', price: 10 },
  { id: 9, name: 'Sandwich', price: 70 },
];

export const DEFAULT_RECEIPT_CONFIG: ReceiptConfig = {
  businessName: "DJ SNACK CORNER",
  address: "288, UDANKUDI ROAD, THATTARMADAM",
  phone: "+91 8220760037",
  logoUrl: "",
  footerMessage: "Thank you for visiting! Have a great day!",
  fontSize: "medium",
  showOrderId: true,
  showDateTime: true
};

export const APP_TITLE = "DJ SNACK CORNER";
export const APP_SUBTITLE = "Point of Sale";