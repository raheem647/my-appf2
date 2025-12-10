export const INVENTORY_TRANSFER_REQUEST_STATUS_PENDING = 1;
export const INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED = 2;
export const INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED = 3;

export const INVENTORY_TRANSFER_REQUEST_STATUS_NAME = {
  1: 'Pending',
  2: 'Approved',
  3: 'Cancelled',
};

export const INVENTORY_TRANSFER_REQUEST_STATUS_DROPDOWN_OPTIONS = [
  { value: INVENTORY_TRANSFER_REQUEST_STATUS_PENDING, label: INVENTORY_TRANSFER_REQUEST_STATUS_NAME[INVENTORY_TRANSFER_REQUEST_STATUS_PENDING] },
  { value: INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED, label: INVENTORY_TRANSFER_REQUEST_STATUS_NAME[INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED] },
  { value: INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED, label: INVENTORY_TRANSFER_REQUEST_STATUS_NAME[INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED] },
];
export const InventoryTransferRequestModel = {
  branch_id: 0,
  branch: { name: '' },
  project_id: null,
  project: { name: '' },
  department_id: null,
  department: { name: '' },
  warehouse_id: null,
  warehouse: { name: '' },
  required_date: '',
  remarks: '',
  status: INVENTORY_TRANSFER_REQUEST_STATUS_PENDING,
  created_by_id: 0,
  created_by: { name: '' },
  created_at: '',
  updated_by_id: 0,
  updated_by: { name: '' },
  updated_at: '',
  inventory_transfer_request_details: [],
  ststus: {}
}
