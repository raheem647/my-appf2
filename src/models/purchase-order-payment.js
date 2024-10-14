import { PurchaseOrderInvoiceDetailModel } from "./sale-order-invoice-detail";

// voucher status
export const PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED = 1;
export const PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED = 2;
export const PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED = 3;
// export const PURCHASE_ORDER_PAYMENTS_STATUS_POSTED = 3;

export const PURCHASE_ORDER_PAYMENTS_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const PURCHASE_ORDER_PAYMENTS_STATUS_DROPDOWN_OPTIONS = [
    { value: PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED, label: PURCHASE_ORDER_PAYMENTS_STATUS_NAME[PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED] },
    { value: PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED, label: PURCHASE_ORDER_PAYMENTS_STATUS_NAME[PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED] },
    // { value: PURCHASE_ORDER_PAYMENTS_STATUS_POSTED, label: PURCHASE_ORDER_PAYMENTS_STATUS_NAME[STATUS_POSTED] },
    { value: PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED, label: PURCHASE_ORDER_PAYMENTS_STATUS_NAME[PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED] },
];


// Invoice Types
export const PURCHASE_ORDER_PAYMENTS_TYPE_REGULAR = 1;
export const PURCHASE_ORDER_PAYMENTS_TYPE_ADVANCE = 2;

export const PURCHASE_ORDER_PAYMENTS_TYPE_NAME = {
    1: 'Regular',
    2: 'Advance',
};

export const PURCHASE_ORDER_PAYMENTS_TYPE_DROPDOWN_OPTIONS = [
    { value: PURCHASE_ORDER_PAYMENTS_TYPE_REGULAR, label: PURCHASE_ORDER_PAYMENTS_TYPE_NAME[PURCHASE_ORDER_PAYMENTS_TYPE_REGULAR] },
    { value: PURCHASE_ORDER_PAYMENTS_TYPE_ADVANCE, label: PURCHASE_ORDER_PAYMENTS_TYPE_NAME[PURCHASE_ORDER_PAYMENTS_TYPE_ADVANCE] },
];

export const PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL = 'PKR'

export const PurchaseOrderPaymentModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    purchase_order_id: 0,
    purchase_order: { code: '', po_date: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    payment_date: '',
    due_date: '',
    type: PURCHASE_ORDER_PAYMENTS_TYPE_REGULAR,
    remarks: '',
    status: PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED,
    approved_at: '',
    created_by_id: 0,
    created_by: { name: '' },
    updated_by_id: 0,
    updated_by: { name: '' },
    purchase_order_payment_details: []
}
