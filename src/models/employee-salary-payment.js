import { wtApiPostWithContentTypeHandling } from "src/helpers/commons/ApiWrapper";

export const EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE = 1;
export const EMPLOYEE_SALARY_PAYMENT_METHOD_BANK = 2;


export const EMPLOYEE_SALARY_PAYMENT_METHOD_NAME = {
  1: 'Cheque',
  2: 'Bank Transfer',
};
export const EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS = [
  { value: EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE, label: EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE] },
  { value: EMPLOYEE_SALARY_PAYMENT_METHOD_BANK, label: EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[EMPLOYEE_SALARY_PAYMENT_METHOD_BANK] },
];


export const EMPLOYEE_SALARY_PAYMENT_STATUS_JUST_PLACED = 1;
export const EMPLOYEE_SALARY_PAYMENT_STATUS_APPROVED = 2;
export const EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED = 3;


export const EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES = {
  1: 'Just Placed',
  2: 'Approved',
  3: 'Posted ',
};
export const EMPLOYEE_SALARY_PAYMENT_STATUS_DROPDOWN_OPTIONS = [
  { value: EMPLOYEE_SALARY_PAYMENT_STATUS_JUST_PLACED, label: EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES[EMPLOYEE_SALARY_PAYMENT_STATUS_JUST_PLACED] },
  { value: EMPLOYEE_SALARY_PAYMENT_STATUS_APPROVED, label: EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES[EMPLOYEE_SALARY_PAYMENT_STATUS_APPROVED] },
  { value: EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED, label: EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES[EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED] },
];

export const EmployeeSalaryPaymentModel = {
  company_id: 0,
  branch_id: 0,
  branch: { name: '' },
  bank_account_id: '',
  designation_id: '',
  designation: { name: '' },
  month: '',
  year: '',
  payment_method: 0,
  created_by_id: 0,
  created_by: { name: '' },
  created_at: '',
  updated_by_id: 0,
  updated_by: { name: '' },
  updated_at: '',
  employee_salary_payment_details: [],
}


export const printSalarySlip = (id) => {
  wtApiPostWithContentTypeHandling('print-salary-slip', {
    salary_payment_detail_id: id,
  });
}