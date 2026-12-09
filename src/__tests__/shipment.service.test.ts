
import {
  ShipmentService,
  ShipmentNotFoundError,
} from "../services/shipment.service";

import type { Shipment } from "../types/shipment.types";

describe("ShipmentService", () => {
  const shipments: Shipment[] = [
    {
      orderId: "ORD-1001",
      status: "delivered",
      delayMs: 0,
    },
    {
      orderId: "ORD-1002",
      status: "processing",
      delayMs: 0,
    },
  ];

  const service = new ShipmentService(shipments);

  test("should return shipment status", async () => {
    await expect(
      service.getShipmentStatus("ORD-1001"),
    ).resolves.toBe("delivered");
  });

  test("should reject when shipment does not exist", async () => {
    await expect(
      service.getShipmentStatus("ORD-9999"),
    ).rejects.toBeInstanceOf(ShipmentNotFoundError);
  });
});
