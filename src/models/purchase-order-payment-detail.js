import { ItemModel } from "./item";
import { ItemBrandModel } from "./item-brand";
import { ItemUnitModel } from "./item-unit";
import { GoodsReceivedNoteModel } from "./goods-received-note";
import { GoodsReceivedNoteDetailModel } from "./goods-received-note-detail";
import { PurchaseOrderDetailModel } from "./purchase_order_detail";
import { PurchaseOrderModel } from "./purchase_order";

export const PurchaseOrderPaymentDetailModel = {
    purchase_order_id: 0,
    purchase_order: PurchaseOrderModel,
    purchase_order_detail: PurchaseOrderDetailModel,
    goods_received_note_id: 0,
    goods_received_note: GoodsReceivedNoteModel,
    goods_received_note_detail_id: 0,
    goods_received_note_detail: GoodsReceivedNoteDetailModel,
    invoice_quantity: 0,
    receiving_quantity: 0,
    invoice_total: 0,
    discount_rate: 0,
    discount_amount: 0,
    total_price: 0,
    tax_amount: 0,
    tax_rate: 0,
    net_total: 0,
}

export const PurchaseOrderPaymentDetailParseArray = (data) => {
    const out = []
    const record = [...data]
    record.map((item) => out.push({ ...PurchaseOrderPaymentDetailModel, ...item }))

    return out
}