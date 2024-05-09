export const PARTIES_TYPE_CUSTOMER = 1;
export const PARTIES_TYPE_VENDOR = 2;
export const PARTIES_TYPE_BOTH = 3;

export const PARTIES_TYPE_NAMES = {
    1: 'Customer',
    2: 'Vendor',
    3: 'Both',
};

export const PARTIES_TYPE_DROPDOWN_OPTIONS = [
    { value: PARTIES_TYPE_CUSTOMER, label: PARTIES_TYPE_NAMES[PARTIES_TYPE_CUSTOMER] },
    { value: PARTIES_TYPE_VENDOR, label: PARTIES_TYPE_NAMES[PARTIES_TYPE_VENDOR] },
    { value: PARTIES_TYPE_BOTH, label: PARTIES_TYPE_NAMES[PARTIES_TYPE_BOTH] },
]

export const PARTIES_FILER_YES = 1;
export const PARTIES_FILER_NO = 2;
export const PARTIES_FILER_NAMES = {
    1: 'Yes',
    2: 'No',
};

export const PARTIES_RELATED_YES = 1;
export const PARTIES_RELATED_NO = 2;
export const PARTIES_RELATED_NAMES = {
    1: 'Yes',
    2: 'No',
};