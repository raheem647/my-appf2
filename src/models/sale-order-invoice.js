import { SaleOrderInvoiceDetailModel } from "./sale-order-invoice-detail";

// voucher status
export const SALE_ORDER_INVOICES_STATUS_JUST_PLACED = 1;
export const SALE_ORDER_INVOICES_STATUS_APPROVED = 2;
export const SALE_ORDER_INVOICES_STATUS_CANCELLED = 3;
// export const SALE_ORDER_INVOICES_STATUS_POSTED = 3;

export const SALE_ORDER_INVOICES_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const SALE_ORDER_INVOICES_STATUS_DROPDOWN_OPTIONS = [
    { value: SALE_ORDER_INVOICES_STATUS_JUST_PLACED, label: SALE_ORDER_INVOICES_STATUS_NAME[SALE_ORDER_INVOICES_STATUS_JUST_PLACED] },
    { value: SALE_ORDER_INVOICES_STATUS_APPROVED, label: SALE_ORDER_INVOICES_STATUS_NAME[SALE_ORDER_INVOICES_STATUS_APPROVED] },
    // { value: SALE_ORDER_INVOICES_STATUS_POSTED, label: SALE_ORDER_INVOICES_STATUS_NAME[STATUS_POSTED] },
    { value: SALE_ORDER_INVOICES_STATUS_CANCELLED, label: SALE_ORDER_INVOICES_STATUS_NAME[SALE_ORDER_INVOICES_STATUS_CANCELLED] },
];


// Invoice Types
export const SALE_ORDER_INVOICES_TYPE_REGULAR = 1;
export const SALE_ORDER_INVOICES_TYPE_ADVANCE = 2;

export const SALE_ORDER_INVOICES_TYPE_NAME = {
    1: 'Regular',
    2: 'Advance',
};

export const SALE_ORDER_INVOICES_TYPE_DROPDOWN_OPTIONS = [
    { value: SALE_ORDER_INVOICES_TYPE_REGULAR, label: SALE_ORDER_INVOICES_TYPE_NAME[SALE_ORDER_INVOICES_TYPE_REGULAR] },
    { value: SALE_ORDER_INVOICES_TYPE_ADVANCE, label: SALE_ORDER_INVOICES_TYPE_NAME[SALE_ORDER_INVOICES_TYPE_ADVANCE] },
];

export const SALE_ORDER_INVOICES_CURRENCY_SYMBOL = 'PKR'

export const SaleOrderInvoiceModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    sale_order_id: 0,
    sale_order: { code: '', sod_date: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    invoice_date: '',
    due_date: '',
    type: SALE_ORDER_INVOICES_TYPE_REGULAR,
    remarks: '',
    status: SALE_ORDER_INVOICES_STATUS_JUST_PLACED,
    approved_at: '',
    created_by_id: 0,
    created_by: { name: '' },
    updated_by_id: 0,
    updated_by: { name: '' },
    sale_order_invoice_details: []
}