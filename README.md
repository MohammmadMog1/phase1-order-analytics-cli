
# Orders Analytics and Shipment Management

## Overview

A TypeScript application that validates untrusted order data, generates analytics, groups data using generic utilities, and retrieves shipment statuses asynchronously.

## Features

- Runtime validation of untrusted JSON data.
- Order analytics and revenue calculations.
- Customer spending analysis.
- Best-selling product calculation.
- Filtering and sorting orders.
- Generic groupBy utility.
- Object-oriented ShipmentService.
- Asynchronous shipment status retrieval.
- Shipment reporting using Promise.allSettled.
- Unit tests.

## Technologies

- TypeScript
- JavaScript
- Promises and Async/Await
- Generics
- Object-Oriented Programming
- Jest
- Vite

## Project Structure

src/
  analytics/
  data/
  reports/
  services/
  types/
  utils/
  validation/
  main.ts

tests/

## Installation

npm install

## Development

npm run dev

## Testing

npm test

## Validation Results

The application processes the provided order dataset.

Expected:
- 7 valid orders
- 1 invalid order

## Shipment Handling

The application retrieves shipment statuses asynchronously.

Promise.allSettled is used to ensure that one failed shipment does not interrupt the entire report.

--- 

```text
phase1-order-analytics-cli/
├── src/
│   ├── analytics/
│   │   └── order.analytics.ts
│   ├── data/
│   │   ├── orders.data.ts
│   │   └── shipments.data.ts
│   ├── reports/
│   │   └── shipment.report.ts
│   ├── services/
│   │   └── shipment.service.ts
│   ├── types/
│   │   ├── Order.types.ts
│   │   └── shipment.types.ts
│   ├── utils/
│   │   └── groupBy.ts
│   ├── validation/
│   │   └── order.validator.ts
│   ├── __tests__/
│   │   ├── shipment.report.test.ts
│   │   └── shipment.service.test.ts
│   └── mian.ts
├── dist/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── jest.config.js
├── jsdoc.json
├── README.md
└── DECISIONS.md