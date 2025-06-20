export const TAXHEAD_STATUS_INACTIVE = 0
export const TAXHEAD_STATUS_ACTIVE = 1

export const TAXHEAD_STATUS_NAMES = {
  0: 'Inactive',
  1: 'Active',
}

export const TAXHEAD_STATUS_DROPDOWN_OPTIONS = [
  { value: TAXHEAD_STATUS_ACTIVE, label: TAXHEAD_STATUS_NAMES[TAXHEAD_STATUS_ACTIVE] },
  { value: TAXHEAD_STATUS_INACTIVE, label: TAXHEAD_STATUS_NAMES[TAXHEAD_STATUS_INACTIVE] },
]

export const TAX_HEAD_AMOUNT_CONDITION_POSITIVE=1;
export const TAX_HEAD_AMOUNT_CONDITION_NEGATIVE=2;

export const TaxHeadModel = {
  branch_id: 0,
  branch: { name: '' },
  code: 'Auto Generated',
  name: '',
  rate: '',
  status: 1,
  account_id: null,
  account_name: '',
  amount_condition: 1,
}
