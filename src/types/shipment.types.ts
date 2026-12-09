export type ShipmentStatus = "delivered" | "processing" | "lost";

export interface Shipment  {
  orderId: string;
  status: ShipmentStatus;
  delayMs: number;
}
