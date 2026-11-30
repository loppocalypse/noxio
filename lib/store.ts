import fs from "fs";
import path from "path";

export type PaymentStatus = "pending" | "paid" | "demo_paid" | "failed";
export type FulfillmentStatus = "queued" | "printing" | "qc" | "dispatched";
export type CommissionStatus = "new" | "quoted" | "in_production" | "completed";

export interface OrderItemRecord {
  slug: string;
  name: string;
  material: string;
  colorway: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  orderRef: string;
  createdAt: string;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  trackingNumber?: string;
  shippingMethod: "standard" | "express";
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  stripePaymentIntentId?: string;
  customer: {
    email: string;
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  items: OrderItemRecord[];
}

export interface CommissionRecord {
  ref: string;
  createdAt: string;
  status: CommissionStatus;
  email: string;
  fileName: string;
  material: string;
  tolerance: string;
  quantity: number;
  needsCad: boolean;
  notes: string;
  estimateLow: number;
  estimateHigh: number;
}

interface StoreData {
  orders: OrderRecord[];
  commissions: CommissionRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function ensureStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial: StoreData = { orders: [], commissions: [] };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      commissions: Array.isArray(parsed.commissions) ? parsed.commissions : [],
    };
  } catch {
    return { orders: [], commissions: [] };
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function listOrders(): OrderRecord[] {
  return ensureStore().orders;
}

export function getOrderByRef(orderRef: string): OrderRecord | undefined {
  return ensureStore().orders.find((o) => o.orderRef === orderRef);
}

export function createOrder(order: OrderRecord): OrderRecord {
  const data = ensureStore();
  data.orders.unshift(order);
  saveStore(data);
  return order;
}

export function markOrderPaidByPaymentIntent(
  paymentIntentId: string,
  status: PaymentStatus = "paid"
): OrderRecord | null {
  const data = ensureStore();
  const order = data.orders.find((o) => o.stripePaymentIntentId === paymentIntentId);
  if (!order) return null;
  order.paymentStatus = status;
  saveStore(data);
  return order;
}

export function updateOrder(
  orderRef: string,
  patch: {
    fulfillmentStatus?: FulfillmentStatus;
    paymentStatus?: PaymentStatus;
    trackingNumber?: string;
  }
): OrderRecord | null {
  const data = ensureStore();
  const order = data.orders.find((o) => o.orderRef === orderRef);
  if (!order) return null;
  if (patch.fulfillmentStatus) order.fulfillmentStatus = patch.fulfillmentStatus;
  if (patch.paymentStatus) order.paymentStatus = patch.paymentStatus;
  if (typeof patch.trackingNumber === "string") {
    order.trackingNumber = patch.trackingNumber;
  }
  saveStore(data);
  return order;
}

export function listCommissions(): CommissionRecord[] {
  return ensureStore().commissions;
}

export function createCommission(record: CommissionRecord): CommissionRecord {
  const data = ensureStore();
  data.commissions.unshift(record);
  saveStore(data);
  return record;
}

export function updateCommissionStatus(
  ref: string,
  status: CommissionStatus
): CommissionRecord | null {
  const data = ensureStore();
  const item = data.commissions.find((c) => c.ref === ref);
  if (!item) return null;
  item.status = status;
  saveStore(data);
  return item;
}
