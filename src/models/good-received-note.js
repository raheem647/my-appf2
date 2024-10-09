import { PurchaseOrderModel } from "./purchase_order";
import { WarehouseModel } from "./warehouse";

// voucher status
export const GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED = 1;
export const GOODS_RECEIVED_NOTE_STATUS_APPROVED = 2;
export const GOODS_RECEIVED_NOTE_STATUS_CANCELLED = 3;
// export const GOODS_RECEIVED_NOTE_STATUS_POSTED = 3;

export const GOODS_RECEIVED_NOTE_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const GOODS_RECEIVED_NOTE_STATUS_DROPDOWN_OPTIONS = [
    { value: GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED, label: GOODS_RECEIVED_NOTE_STATUS_NAME[GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED] },
    { value: GOODS_RECEIVED_NOTE_STATUS_APPROVED, label: GOODS_RECEIVED_NOTE_STATUS_NAME[GOODS_RECEIVED_NOTE_STATUS_APPROVED] },
    // { value: GOODS_RECEIVED_NOTE_STATUS_POSTED, label: GOODS_RECEIVED_NOTE_STATUS_NAME[STATUS_POSTED] },
    { value: GOODS_RECEIVED_NOTE_STATUS_CANCELLED, label: GOODS_RECEIVED_NOTE_STATUS_NAME[GOODS_RECEIVED_NOTE_STATUS_CANCELLED] },
];

export const GOODS_RECEIVED_NOTE_CURRENCY_SYMBOL = 'PKR'

export const GoodReceivedNoteModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    warehouse_id: 0,
    warehouse: {...WarehouseModel},
    purchase_order_id: 0,
    purchase_order: { ...PurchaseOrderModel },
    remarks: '',
    received_date: '',
    status: GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED,
    approved_at: '',
    approved_by: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    updated_by_id: 0,
    updated_by: { name: '' },
    created_at:'',
    manual_po_no:'',
    goods_received_note_details: []
}