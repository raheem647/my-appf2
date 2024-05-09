// voucher status
export const RAW_ENTRY_STATUS_JUST_PLACED = 1;
export const RAW_ENTRY_STATUS_APPROVED = 2;
export const RAW_ENTRY_STATUS_CANCELLED = 3;
// export const RAW_ENTRY_STATUS_POSTED = 3;

export const RAW_ENTRY_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const RAW_ENTRY_STATUS_DROPDOWN_OPTIONS = [
    { value: RAW_ENTRY_STATUS_JUST_PLACED, label: RAW_ENTRY_STATUS_NAME[RAW_ENTRY_STATUS_JUST_PLACED] },
    { value: RAW_ENTRY_STATUS_APPROVED, label: RAW_ENTRY_STATUS_NAME[RAW_ENTRY_STATUS_APPROVED] },
    // { value: RAW_ENTRY_STATUS_POSTED, label: RAW_ENTRY_STATUS_NAME[STATUS_POSTED] },
    { value: RAW_ENTRY_STATUS_CANCELLED, label: RAW_ENTRY_STATUS_NAME[RAW_ENTRY_STATUS_CANCELLED] },
];


// type
export const RAW_ENTRY_TYPE_GOODS_IN = 1;
export const RAW_ENTRY_TYPE_GOODS_OUT = 2;

export const RAW_ENTRY_TYPE_NAME = {
    1: 'Goods In',
    2: 'Goods Out',
};

export const RAW_ENTRY_TYPE_DROPDOWN_OPTIONS = [
    { value: RAW_ENTRY_TYPE_GOODS_IN, label: RAW_ENTRY_TYPE_NAME[RAW_ENTRY_TYPE_GOODS_IN] },
    { value: RAW_ENTRY_TYPE_GOODS_OUT, label: RAW_ENTRY_TYPE_NAME[RAW_ENTRY_TYPE_GOODS_OUT] },
];

export const RawEntryModel = {
    raw_entry_no: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    type: 0,
    transaction_date: '',
    warehouse_id: 0,
    warehouse: { name: '' },
    narration: '',
    status: RAW_ENTRY_STATUS_JUST_PLACED,
    approved_at: '',
    created_by_id: 0,
    created_by: { name: '' },
    updated_by_id: 0,
    updated_by: { name: '' },
    raw_entry_details: []
}
