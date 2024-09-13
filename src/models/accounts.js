// account status
export const ACCOUNT_STATUS_ACTIVE = 1;
export const ACCOUNT_STATUS_INACTIVE = 2;

export const ACCOUNT_STATUS_NAME = {
    1: 'Active',
    2: 'Inactive',
};

export const VOUCHER_STATUS_DROPDOWN_OPTIONS = [
    { value: ACCOUNT_STATUS_ACTIVE, label: ACCOUNT_STATUS_NAME[ACCOUNT_STATUS_ACTIVE] },
    { value: ACCOUNT_STATUS_INACTIVE, label: ACCOUNT_STATUS_NAME[ACCOUNT_STATUS_INACTIVE] },
];

export const accountModel = {
    company_id: 0,
    parent_account_id: 0,
    level: 0,
    code: null,
    breadcrumb_code: null,
    name: null,
    nature: 0,
    is_transaction_level: 0,
    created_at: null,
    created_by_id: 0,
    updated_at: null,
    updated_by_id: 0,
    deleted_at: null,
    deleted_by_id: 0,
    status: ACCOUNT_STATUS_ACTIVE,
}