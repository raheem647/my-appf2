// voucher status
export const SALE_ORDER_STATUS_JUST_PLACED = 1;
export const SALE_ORDER_STATUS_APPROVED = 2;
export const SALE_ORDER_STATUS_CANCELLED = 3;
// export const SALE_ORDER_STATUS_POSTED = 3;

export const SALE_ORDER_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const SALE_ORDER_STATUS_DROPDOWN_OPTIONS = [
    { value: SALE_ORDER_STATUS_JUST_PLACED, label: SALE_ORDER_STATUS_NAME[SALE_ORDER_STATUS_JUST_PLACED] },
    { value: SALE_ORDER_STATUS_APPROVED, label: SALE_ORDER_STATUS_NAME[SALE_ORDER_STATUS_APPROVED] },
    // { value: SALE_ORDER_STATUS_POSTED, label: SALE_ORDER_STATUS_NAME[STATUS_POSTED] },
    { value: SALE_ORDER_STATUS_CANCELLED, label: SALE_ORDER_STATUS_NAME[SALE_ORDER_STATUS_CANCELLED] },
];

export const SALE_ORDER_CURRENCY_SYMBOL = 'PKR'

export const SaleOrderModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    customer_po_date: '',
    sod_date: '',
    contact_person: '',
    expected_delivery_date: '',
    customer_po_no: '',
    other_erp_sod_no: '',
    remarks: '',
    status: SALE_ORDER_STATUS_JUST_PLACED,
    approved_at: '',
    approved_by_id: null,
    approved_by: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    sale_order_details: [],
    attachements: []
}