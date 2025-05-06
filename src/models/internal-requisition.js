export const INTERNAL_REQUISITION_STATUS_JUST_PLACED = 1;
export const INTERNAL_REQUISITION_STATUS_APPROVED = 2;
export const INTERNAL_REQUISITION_STATUS_CANCELLED = 3;

export const INTERNAL_REQUISITION_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
};
export const INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS = [
    { value: INTERNAL_REQUISITION_STATUS_JUST_PLACED, label: INTERNAL_REQUISITION_STATUS_NAME[INTERNAL_REQUISITION_STATUS_JUST_PLACED] },
    { value: INTERNAL_REQUISITION_STATUS_APPROVED, label: INTERNAL_REQUISITION_STATUS_NAME[INTERNAL_REQUISITION_STATUS_APPROVED] },
    { value: INTERNAL_REQUISITION_STATUS_CANCELLED, label: INTERNAL_REQUISITION_STATUS_NAME[INTERNAL_REQUISITION_STATUS_CANCELLED] },
];

export const InternalRequisitionModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    department_id: 0,
    department: { name: '' },
    project_id: null,
    project: { name: '' },
    status: INTERNAL_REQUISITION_STATUS_JUST_PLACED,
    approved_at: '',
    approved_by_id: null,
    approved_by: { name: '' },
    // cancelled_at: '',
    // cancelled_by_id: null,
    // cancelled_by: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    internal_requisition_details: [],
}