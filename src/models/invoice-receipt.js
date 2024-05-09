// voucher status
export const INVOICE_RECEIPT_STATUS_JUST_PLACED = 1;
export const INVOICE_RECEIPT_STATUS_APPROVED = 2;
export const INVOICE_RECEIPT_STATUS_CANCELLED = 3;
// export const SALE_ORDER_STATUS_POSTED = 3;

export const INVOICE_RECEIPT_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const INVOICE_RECEIPT_STATUS_DROPDOWN_OPTIONS = [
    { value: INVOICE_RECEIPT_STATUS_JUST_PLACED, label: INVOICE_RECEIPT_STATUS_NAME[INVOICE_RECEIPT_STATUS_JUST_PLACED] },
    { value: INVOICE_RECEIPT_STATUS_APPROVED, label: INVOICE_RECEIPT_STATUS_NAME[INVOICE_RECEIPT_STATUS_APPROVED] },
    // { value: SALE_ORDER_STATUS_POSTED, label: SALE_ORDER_STATUS_NAME[STATUS_POSTED] },
    { value: INVOICE_RECEIPT_STATUS_CANCELLED, label: INVOICE_RECEIPT_STATUS_NAME[INVOICE_RECEIPT_STATUS_CANCELLED] },
];

export const INVOICE_RECEIPT_CURRENCY_SYMBOL = 'PKR'

export const InvoiceReceiptModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    invoice_receipt_details: []
}