
import { generateShipmentReport } from "../reports/shipment.report";
import { ShipmentService } from "../services/shipment.service";

import type { Order } from "../types/Order.types";
import type { Shipment } from "../types/shipment.types";

describe("generateShipmentReport", () => {
  const orders = [
    {
      id: "ORD-1001",
      customer: { id: "C-1", name: "Ahmad" },
      status: "completed",
      createdAt: "2026-01-03T10:15:00Z",
      items: [],
    },
    {
      id: "ORD-1002",
      customer: { id: "C-2", name: "Sara" },
      status: "completed",
      createdAt: "2026-01-04T08:30:00Z",
      items: [],
    },
    {
      id: "ORD-1003",
      customer: { id: "C-1", name: "Ahmad" },
      status: "pending",
      createdAt: "2026-01-05T14:10:00Z",
      items: [],
    },
  ] satisfies Order[];

  const shipments = [
    {
      orderId: "ORD-1001",
      status: "delivered",
      delayMs: 0,
    },
  ] satisfies Shipment[];

  test("should keep successful and failed shipments in the report", async () => {
    const service = new ShipmentService(shipments);

    const report = await generateShipmentReport(orders, service);

    expect(report.successful).toHaveLength(1);
    expect(report.failed).toHaveLength(1);

    expect(report.successful[0]).toEqual({
      orderId: "ORD-1001",
      status: "delivered",
    });

    expect(report.failed[0]!.orderId).toBe("ORD-1002");
    expect(report.failed[0]!.errorType).toBe("SHIPMENT_NOT_FOUND");
  });

  test("should ignore non-completed orders", async () => {
    const service = new ShipmentService([]);

    const report = await generateShipmentReport(orders, service);

    expect(report.successful).toHaveLength(0);
    expect(report.failed).toHaveLength(2);
  });
});
