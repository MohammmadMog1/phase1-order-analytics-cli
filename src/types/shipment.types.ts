type ShipmentSatus = "delivered" | "processing" | "lost";

interface ShipmentStatus {
  orderId: string;
  status: ShipmentSatus;
  delayMs: number;
}
