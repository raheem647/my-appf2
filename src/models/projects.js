// account status
export const PROJECT_STATUS_ACTIVE = 1;
export const PROJECT_STATUS_INACTIVE = 2;

export const PROJECT_STATUS_NAME = {
    1: 'Active',
    2: 'Inactive',
};

export const VOUCHER_STATUS_DROPDOWN_OPTIONS = [
    { value: PROJECT_STATUS_ACTIVE, label: PROJECT_STATUS_NAME[PROJECT_STATUS_ACTIVE] },
    { value: PROJECT_STATUS_INACTIVE, label: PROJECT_STATUS_NAME[PROJECT_STATUS_INACTIVE] },
];
