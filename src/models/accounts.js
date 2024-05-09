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
