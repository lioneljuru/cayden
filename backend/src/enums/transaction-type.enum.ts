export enum TransactionType {
  // Stock movements
  STOCK_IN = 'stock_in',
  STOCK_OUT = 'stock_out',
  STOCK_ADJUSTMENT = 'stock_adjustment',
  STOCK_TRANSFER = 'stock_transfer',
  
  // Orders and requests
  ORDER_PLACED = 'order_placed',
  ORDER_RECEIVED = 'order_received',
  ORDER_CANCELLED = 'order_cancelled',
  
  // Prescriptions
  PRESCRIPTION_FILLED = 'prescription_filled',
  PRESCRIPTION_PARTIAL = 'prescription_partial',
  PRESCRIPTION_RETURNED = 'prescription_returned',
  
  // AI recommendations
  AI_RESTOCK = 'ai_restock',
  AI_REDISTRIBUTE = 'ai_redistribute',
  AI_OPTIMIZE = 'ai_optimize',
  
  // Supplier integration
  SUPPLIER_SYNC = 'supplier_sync',
  SUPPLIER_ORDER = 'supplier_order',
  SUPPLIER_DELIVERY = 'supplier_delivery',
}

