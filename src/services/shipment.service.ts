
import type {
  Shipment,
  ShipmentStatus,
} from "../types/shipment.types";

export class ShipmentNotFoundError extends Error {
  constructor(orderId: string) {
    super(`Shipment not found for order: ${orderId}`);
    this.name = "ShipmentNotFoundError";
  }
}

export class ShipmentService {
  constructor(private readonly shipments: Shipment[]) {}

  getShipmentStatus(orderId: string): Promise<ShipmentStatus> {
    return new Promise((resolve, reject) => {
      const shipment = this.shipments.find(
        (shipment) => shipment.orderId === orderId,
      );

      if (!shipment) {
        reject(new ShipmentNotFoundError(orderId));
        return;//لا يتم ايقاف الدالة بعد الرفض 
      }

      setTimeout(() => {
        resolve(shipment.status);
      }, shipment.delayMs);
    });
  }
}
