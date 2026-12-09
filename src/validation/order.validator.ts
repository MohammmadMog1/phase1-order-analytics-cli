import { ordersData } from "../data/orders.data";
import type { Order } from "../types/Order.types";

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface ValidationResult {
  validOrders: Order[];
  invalidOrders: {
    orderId: string;
    issues: ValidationIssue[];
  }[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  return true;
}

function validateOrder(value: unknown): ValidationIssue[] {
  if (!isRecord(value)) {
    return [
      {
        field: "root",
        message: "Order must be a valid object",
      },
    ];
  }
  const issues: ValidationIssue[] = [];

  const requiredFields = ["id", "customer", "status", "items", "createdAt"];

  for (const field of requiredFields) {
    if (!(field in value)) {
      issues.push({ field, message: `${field} is missing` });
    }
  }

  //id
  if (typeof value.id !== "string") {
    issues.push({
      field: "id",
      message: "id must be a string",
    });
  } else if (value.id.trim().length === 0) {
    issues.push({
      field: "id",
      message: "id cannot be empty",
    });
  }

  //customer
  if (!isRecord(value.customer)) {
    issues.push({
      field: "customer",
      message: "Customer must be a valid object",
    });
  } else {
    const requiredFields = ["id", "name"];

    for (const field of requiredFields) {
      if (!(field in value.customer)) {
        issues.push({ field, message: `${field} is missing` });
      }
    }

    if (typeof value.customer.id !== "string") {
      issues.push({
        field: "customer.id",
        message: "id must be a string",
      });
    } else if (value.customer.id.trim().length === 0) {
      issues.push({
        field: "customer.id",
        message: "id cannot be empty",
      });
    }

    if (typeof value.customer.name !== "string") {
      issues.push({
        field: "customer.name",
        message: "name must be a string",
      });
    } else if (value.customer.name.trim().length === 0) {
      issues.push({
        field: "customer.name",
        message: "name cannot be empty",
      });
    }
  }

  //status validate
  const allowedStatuses = ["completed", "pending", "cancelled"];
  if (
    typeof value.status !== "string" ||
    !allowedStatuses.includes(value.status)
  ) {
    issues.push({
      field: "status",
      message: `status must be one of: ${allowedStatuses.join(", ")}`,
    });
  }

  // Items validation
  if (!Array.isArray(value.items)) {
    issues.push({
      field: "items",
      message: "Items must be an array",
    });
  } else {
    //this desrtucturing allow us to get the index and the item object from the array
    for (const [index, item] of value.items.entries()) {
      // index, {item object}
      if (!isRecord(item)) {
        issues.push({
          field: `items[${index}]`,
          message: "Item must be a valid object",
        });

        continue; //skip the rest of the validation for this item if it's not a valid object
      }

      // Items validation SKU
      if (typeof item.sku !== "string") {
        issues.push({
          field: `items[${index}].sku`,
          message: "SKU must be a string",
        });
      } else if (item.sku.trim().length === 0) {
        issues.push({
          field: `items[${index}].sku`,
          message: "SKU cannot be empty",
        });
      }

      // Items validation Name
      if (typeof item.name !== "string") {
        issues.push({
          field: `items[${index}].name`,
          message: "Name must be a string",
        });
      } else if (item.name.trim().length === 0) {
        issues.push({
          field: `items[${index}].name`,
          message: "Name cannot be empty",
        });
      }

      // Items validation Price
      if (typeof item.price !== "number" || !Number.isFinite(item.price)) {
        issues.push({
          field: `items[${index}].price`,
          message: "Price must be a valid number",
        });
      } else if (item.price <= 0) {
        issues.push({
          field: `items[${index}].price`,
          message: "Price must be greater than zero",
        });
      }

      // Items validation Quantity
      if (
        typeof item.quantity !== "number" ||
        !Number.isInteger(item.quantity)
      ) {
        issues.push({
          field: `items[${index}].quantity`,
          message: "Quantity must be an integer",
        });
      } else if (item.quantity <= 0) {
        issues.push({
          field: `items[${index}].quantity`,
          message: "Quantity must be greater than zero",
        });
      }
    }
  }

  // CreatedAt validation
  if (typeof value.createdAt !== "string") {
    issues.push({
      field: "createdAt",
      message: "createdAt must be a string",
    });
  } else if (Number.isNaN(Date.parse(value.createdAt))) {
    issues.push({
      field: "createdAt",
      message: "createdAt must be a valid date",
    });
  }

  return issues;
}

export function validateOrders(data: unknown): ValidationResult {
  const validOrders: Order[] = [];

  const invalidOrders: {
    orderId: string;
    issues: ValidationIssue[];
  }[] = [];

  // Ensure the input is an array
  if (!Array.isArray(data)) {
    return {
      validOrders,
      invalidOrders: [
        {
          orderId: "unknown",
          issues: [
            {
              field: "root",
              message: "Orders data must be an array",
            },
          ],
        },
      ],
    };
  }

  // Validate each order
  for (const order of data) {
    const issues = validateOrder(order);

    if (issues.length === 0) {
      validOrders.push(order as Order);
    } else {
      invalidOrders.push({
        orderId:
          isRecord(order) && typeof order.id === "string"
            ? order.id
            : "unknown",
        issues,
      });
    }
  }

  return {
    validOrders,
    invalidOrders,
  };
}



