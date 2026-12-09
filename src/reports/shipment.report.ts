
import type { Order } from "../types/Order.types";
import type { ShipmentStatus } from "../types/shipment.types";

import {
  ShipmentService,
  ShipmentNotFoundError,
} from "../services/shipment.service";

interface SuccessfulShipment {
  orderId: string;
  status: ShipmentStatus; //"delivered" | "processing" | "lost"
}

interface FailedShipment {
  orderId: string;
  error: string;
  errorType: "SHIPMENT_NOT_FOUND" | "UNEXPECTED_ERROR";
}

export interface ShipmentReport {
  successful: SuccessfulShipment[];
  failed: FailedShipment[];
}

export async function generateShipmentReport(
  orders: Order[],
  service: ShipmentService,
): Promise<ShipmentReport> {
  
  //we have refactor here --
  const completedOrders = orders.filter(
    (order) => order.status === "completed",
  );

  const promises = completedOrders.map((order) =>
    service.getShipmentStatus(order.id),
  );

  const results = await Promise.allSettled(promises);

  const successful: SuccessfulShipment[] = [];
  const failed: FailedShipment[] = [];

  results.forEach((result, index) => {
    const order = completedOrders[index];

    if (result.status === "fulfilled") {
      successful.push({
        orderId: order!.id,
        status: result.value,
      });
    } else {
      const error = result.reason;

      failed.push({
        orderId: order!.id,
        error:
          error instanceof Error
            ? error.message
            : String(error),
        errorType:
          error instanceof ShipmentNotFoundError
            ? "SHIPMENT_NOT_FOUND"
            : "UNEXPECTED_ERROR",
      });
    }
  });

  return {
    successful,
    failed,
  };
}
