import type { Order, OrderStatus } from "../types/Order.types";

//مجموع الكلي لقيمة الطلب الواحد
export function calculateOrderTotal(order: Order): number {
  return order.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}
//مجموع الكلي لقيمة جميع الطلبات المكتملة
export function calculateTotalRevenue(orders: Order[]): number {
  return orders
    .filter((order) => order.status === "completed")
    .reduce((total, order) => total + calculateOrderTotal(order), 0);
}//المجموع
//عدد الطلبات حسب الحالة
export function countOrdersByStatus(orders: Order[]): Record<OrderStatus, number> {
  return orders.reduce(
    (counts, order) => {
      counts[order.status]++;
      return counts;
    },
    {
      completed: 0,
      pending: 0,
      cancelled: 0,
    },
  );
  //wat 2
  //   let completedCount: number = 0;
  //   let pendingCount: number = 0;
  //   let cancelledCount: number = 0;
  //   for (let i = 0; i < orders.length; i++) {
  //     if (orders[i]?.status === "completed") {
  //       completedCount++;
  //     }
  //     if (orders[i]?.status === "pending") {
  //       pendingCount++;
  //     }
  //     if (orders[i]?.status === "cancelled") {
  //       cancelledCount++;
  //     }
  //   }
  // return {
  //   completed: completedCount,
  //   pending: pendingCount,
  //   cancelled: cancelledCount,
  // };
}

//هذه الدالة ترجع لنا كائن يحتوي على معرف العميل والمبلغ الإجمالي الذي أنفقه
export function getCustomerSpending(orders: Order[]): Record<string, number> {
  return orders
    .filter((order) => order.status === "completed")
    .reduce(
      (spending, order) => {
        const customerId = order.customer.id;

        if (!spending[customerId]) {
          spending[customerId] = 0;
        }

        spending[customerId] += calculateOrderTotal(order);

        return spending;
      },
      {} as Record<string, number>, //init value
    );
}

//هذه الدالة ترجع لنا العميل الذي أنفق أكبر مبلغ من المال
export function getHighestSpendingCustomer(orders: Order[]): {
  customerId: string;
  totalSpent: number;
} {
  const customerSpending = getCustomerSpending(orders);

  const entries = Object.entries(customerSpending); //هذه لكي تحول الكائن الى مصفوفة

  if (entries.length === 0) {
    return {
      customerId: "",
      totalSpent: 0,
    };
  }

  const highest = entries.reduce((max, current) => {
    return current[1] > max[1] ? current : max;
  });

  return {
    customerId: highest[0],
    totalSpent: highest[1],
  };
}

//هذه الدالة ترجع لنا المنتج الأكثر مبيعًا
// way 1 with Map()
export function getBestSellingProduct(orders: Order[]): {
  sku: string;
  name: string;
  totalSold: number;
} | null {
  const completedOrders = orders.filter((order) => order.status === "completed");

  const productSales = completedOrders.reduce(
    (sales, order) => {
      for (const item of order.items) {
        const existing = sales.get(item.sku);
        
        if (!existing) {
          sales.set(item.sku, { name: item.name, totalSold: item.quantity });
        } else {
          existing.totalSold += item.quantity;
        }
      }
      return sales;
    },
    new Map<string, { name: string; totalSold: number }>() 
  );

  if (productSales.size === 0) {
    return null;
  }

  let bestSellingEntry: [string, { name: string; totalSold: number }] | null = null;

  for (const entry of productSales) {
    if (!bestSellingEntry || entry[1].totalSold > bestSellingEntry[1].totalSold) {
      bestSellingEntry = entry;
    }
  }

  // 5. إرجاع النتيجة
  return {
    sku: bestSellingEntry![0],
    name: bestSellingEntry![1].name,
    totalSold: bestSellingEntry![1].totalSold,
  };
}
// way 2 with Record()
/* export function getBestSellingProduct(orders: Order[]): {
  sku: string;
  name: string;
  totalSold: number;
} | null {
  const completedOrders = orders.filter(
    (order) => order.status === "completed",
  );

  const productSales = completedOrders.reduce<
    Record<string, { name: string; totalSold: number }>
  >((sales, order) => {
    for (const item of order.items) {
      if (!sales[item.sku]) {
        sales[item.sku] = {
          name: item.name,
          totalSold: 0,
        };
      }
      sales[item.sku]!.totalSold += item.quantity;
    }
    return sales;
  }, {});

  const products = Object.entries(productSales);

  if (products.length === 0) {
    return null;
  }

  const bestSelling = products.reduce((best, current) =>
    current[1].totalSold > best[1].totalSold ? current : best,
  );

  return {
    sku: bestSelling[0],
    name: bestSelling[1].name,
    totalSold: bestSelling[1].totalSold,
  };
} */

//هذه الدالة ترجع لنا متوسط قيمة الطلبات المكتملة
export function calculateAverageCompletedOrder(orders: Order[]): number {
  const completedOrders = orders.filter(
    (order) => order.status === "completed",
  );
  const length = completedOrders.length;
  if (length === 0) {
    return 0;
  }
  const total = completedOrders.reduce(
    (sum, order) => sum + calculateOrderTotal(order),
    0,
  );
  return total / length;
}
//هذه الدالة ترجع لنا الطلبات مرتبة حسب المبلغ الإجمالي من الأعلى إلى الأقل
export function sortOrdersByTotal(orders: Order[]): Order[] {
  return [...orders].sort(
    (a, b) => calculateOrderTotal(b) - calculateOrderTotal(a),
  );
}


//filtering
//هذه الدالة ترجع لنا الطلبات حسب الحالة
export function filterOrdersByStatus(
  orders: Order[],
  status: OrderStatus,// "completed" | "pending" | "cancelled"
): Order[] {
  return orders.filter((order) => order.status === status);
}

//تصفية الطلبات حسب معرّف العميل customer.id.
export function filterOrdersByCustomer(
  orders: Order[],
  customerId: string,
): Order[] {
  return orders.filter((order) => order.customer.id === customerId);
}

//تصفية الطلبات حسب نطاق زمني، مع احتساب تاريخ البداية والنهاية ضمن النتائج.
export function filterOrdersByDateRange(
  orders: Order[],
  startDate: string,
  endDate: string,
): Order[] {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  return orders.filter((order) => {
    const orderDate = new Date(order.createdAt).getTime();

    return orderDate >= start && orderDate <= end;
  });
}
