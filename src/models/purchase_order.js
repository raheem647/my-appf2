// voucher status
export const PURCHASE_ORDER_STATUS_JUST_PLACED = 1;
export const PURCHASE_ORDER_STATUS_APPROVED = 2;
export const PURCHASE_ORDER_STATUS_CANCELLED = 3;
// export const PURCHASE_ORDER_STATUS_POSTED = 3;

export const PURCHASE_ORDER_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS = [
    { value: PURCHASE_ORDER_STATUS_JUST_PLACED, label: PURCHASE_ORDER_STATUS_NAME[PURCHASE_ORDER_STATUS_JUST_PLACED] },
    { value: PURCHASE_ORDER_STATUS_APPROVED, label: PURCHASE_ORDER_STATUS_NAME[PURCHASE_ORDER_STATUS_APPROVED] },
    { value: PURCHASE_ORDER_STATUS_CANCELLED, label: PURCHASE_ORDER_STATUS_NAME[PURCHASE_ORDER_STATUS_CANCELLED] },
];

export const PURCHASE_ORDER_CURRENCY_SYMBOL = 'PKR'
export const PURCHASE_ORDER_QUANTITY_ROUND_DECIMAL_PLACE = 3
export const PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE = 3

export const PurchaseOrderModel = {
    code: 'Auto Generated',
    branch_id: 0,
    ir_id:null,
    internal_requisition: {code: ''},
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    po_date: '',
    contact_person: '',
    expected_receive_date: '',
    terms_and_condition: '',
    status: PURCHASE_ORDER_STATUS_JUST_PLACED,
    approved_at: '',
    approved_by_id: null,
    approved_by: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    purchase_order_details: [],
    attachements: []
}
