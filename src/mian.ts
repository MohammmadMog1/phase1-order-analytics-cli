
import { ordersData } from "./data/orders.data";
import { shipmentData } from "./data/shipments.data";

import { validateOrders } from "./validation/order.validator";

import {
  calculateTotalRevenue,
  countOrdersByStatus,
  getCustomerSpending,
  getHighestSpendingCustomer,
  getBestSellingProduct,
  calculateAverageCompletedOrder,
  sortOrdersByTotal,
} from "./analytics/order.analytics";

import { groupBy } from "./utils/groupBy";

import { ShipmentService } from "./services/shipment.service";
import { generateShipmentReport } from "./reports/shipment.report";

async function main(): Promise<void> {
  // 1. Validate orders
  const validationResult = validateOrders(ordersData);

  const { validOrders, invalidOrders } = validationResult;

  console.log("=== VALIDATION ===");
  console.log("Valid Count:", validOrders.length);
  console.log("Invalid Count:", invalidOrders.length);
  console.log("Invalid Orders:", invalidOrders);

  // 2. Analytics
  console.log("\n=== ANALYTICS ===");

  console.log(
    "Total Revenue:",
    calculateTotalRevenue(validOrders),
  );

  console.log(
    "Orders By Status:",
    countOrdersByStatus(validOrders),
  );

  console.log(
    "Customer Spending:",
    getCustomerSpending(validOrders),
  );

  console.log(
    "Highest Spending Customer:",
    getHighestSpendingCustomer(validOrders),
  );

  console.log(
    "Best Selling Product:",
    getBestSellingProduct(validOrders),
  );

  console.log(
    "Average Completed Order:",
    calculateAverageCompletedOrder(validOrders),
  );

  console.log(
    "Orders Sorted By Total:",
    sortOrdersByTotal(validOrders),
  );

  // 3. Generic Utility
  console.log("\n=== GROUP BY ===");

  console.log(
    groupBy(validOrders, (order) => order.status),
  );

  // 4. Shipment Service
  console.log("\n=== SHIPMENT REPORT ===");

  const shipmentService = new ShipmentService(shipmentData);

  const shipmentReport = await generateShipmentReport(
    validOrders,
    shipmentService,
  );

  console.log("Successful Shipments:");
  console.table(shipmentReport.successful);

  console.log("Failed Shipments:");
  console.table(shipmentReport.failed);
}

main().catch((error: unknown) => {
  console.error("Unexpected application error:", error);
});
