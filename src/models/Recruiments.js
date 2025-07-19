// Recruitment approval statuses
export const RECRUITMENT_STATUS_PENDING = 0;
export const RECRUITMENT_STATUS_APPROVED = 1;
export const RECRUITMENT_STATUS_REJECTED = 2;

export const RECRUITMENT_STATUS_NAME = {
  0: 'Pending',
  1: 'Approved',
  2: 'Rejected',
};

export const RECRUITMENT_STATUS_DROPDOWN_OPTIONS = [
  { value: RECRUITMENT_STATUS_PENDING, label: RECRUITMENT_STATUS_NAME[RECRUITMENT_STATUS_PENDING] },
  { value: RECRUITMENT_STATUS_APPROVED, label: RECRUITMENT_STATUS_NAME[RECRUITMENT_STATUS_APPROVED] },
  { value: RECRUITMENT_STATUS_REJECTED, label: RECRUITMENT_STATUS_NAME[RECRUITMENT_STATUS_REJECTED] },
];

export const RecruitmentModel = {
  code: 'Auto Generated',
  employee_id: null,
  employee: { name: '' },
  position: '',
  department_id: null,
  department: { name: '' },
  request_date: '',
  expected_joining_date: '',
  reason: '',
  status: RECRUITMENT_STATUS_PENDING,
  approved_at: '',
  approved_by_id: null,
  approved_by: { name: '' },
  created_by_id: 0,
  created_by: { name: '' },
  created_at: '',
  updated_by_id: 0,
  updated_by: { name: '' },
  updated_at: '',
  attachments: [],
};

