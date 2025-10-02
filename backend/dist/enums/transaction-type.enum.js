"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionType = void 0;
var TransactionType;
(function (TransactionType) {
    TransactionType["STOCK_IN"] = "stock_in";
    TransactionType["STOCK_OUT"] = "stock_out";
    TransactionType["STOCK_ADJUSTMENT"] = "stock_adjustment";
    TransactionType["STOCK_TRANSFER"] = "stock_transfer";
    TransactionType["ORDER_PLACED"] = "order_placed";
    TransactionType["ORDER_RECEIVED"] = "order_received";
    TransactionType["ORDER_CANCELLED"] = "order_cancelled";
    TransactionType["PRESCRIPTION_FILLED"] = "prescription_filled";
    TransactionType["PRESCRIPTION_PARTIAL"] = "prescription_partial";
    TransactionType["PRESCRIPTION_RETURNED"] = "prescription_returned";
    TransactionType["AI_RESTOCK"] = "ai_restock";
    TransactionType["AI_REDISTRIBUTE"] = "ai_redistribute";
    TransactionType["AI_OPTIMIZE"] = "ai_optimize";
    TransactionType["SUPPLIER_SYNC"] = "supplier_sync";
    TransactionType["SUPPLIER_ORDER"] = "supplier_order";
    TransactionType["SUPPLIER_DELIVERY"] = "supplier_delivery";
})(TransactionType || (exports.TransactionType = TransactionType = {}));
//# sourceMappingURL=transaction-type.enum.js.map