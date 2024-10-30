export const PurchaseOrderAdvancePayment = {
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    bank_account_id: null,
    cheque_no: '',
    bank: { name: '' },
    voucher_date: '',
    cheque_date: '',
    reference: '',
    paid_through: '',
    type: '',
    hash_amount: '',
    status: 1,
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
}

export const PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE = 1
export const PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_ONLINE = 2

export const PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_NAMES = {
    1: 'Cheque',
    2: 'Online',
}

export const PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_DROPDOWN_OPTIONS = [
    { value: PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE, label: PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_NAMES[PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE] },
    { value: PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_ONLINE, label: PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_NAMES[PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_ONLINE] },
]


export const PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_JUST_PLACED = 1
export const PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_APPROVED = 2
export const PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_CANCELLED = 3

export const PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_NAMES = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
}

export const SALE_ORDER_CURRENCY_SYMBOL = 'PKR'
export const SALE_ORDER_QUANTITY_ROUND_DECIMAL_PLACE = 3
export const SALE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE = 3

export const PURCHASE_ORDER_ADVANCE_PAYMENT_CURRENCY_SYMBOL = 'PKR'