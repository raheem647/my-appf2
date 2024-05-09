export const WAREHOUSE_STATUS_INACTIVE = 0
export const WAREHOUSE_STATUS_ACTIVE = 1

export const WAREHOUSE_STATUS_NAMES = {
  0: 'Inactive',
  1: 'Active',
}

export const WAREHOUSE_STATUS_DROPDOWN_OPTIONS = [
  { value: WAREHOUSE_STATUS_ACTIVE, label: WAREHOUSE_STATUS_NAMES[WAREHOUSE_STATUS_ACTIVE] },
  { value: WAREHOUSE_STATUS_INACTIVE, label: WAREHOUSE_STATUS_NAMES[WAREHOUSE_STATUS_INACTIVE] },
]

export const WarehouseModel = {
  branch_id: 0,
  branch: { name: '' },
  code: 'Auto Generated',
  name: '',
  description: '',
  status: 1,
}
