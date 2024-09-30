import { accountModel } from "./accounts";
export const PETTY_CASH_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
};

export const HOD_STATUS_PENDING = 0
export const HOD_STATUS_APPROVED = 1

export const FINANCE_STATUS_PENDING = 0


export const PETTY_CASH_JUST_PLACED = 0;
export const PETTY_CASH_REJECTED = 1;
export const PETTY_CASH_APPROVED = 2;

export const EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE = 1;
export const EMPLOYEE_SALARY_PAYMENT_METHOD_BANK = 2;

export const EMPLOYEE_SALARY_PAYMENT_METHOD_NAME = {
    1: 'Cheque',
    2: 'Online',
};
export const EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS = [
    { value: EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE, label: EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE] },
    { value: EMPLOYEE_SALARY_PAYMENT_METHOD_BANK, label: EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[EMPLOYEE_SALARY_PAYMENT_METHOD_BANK] },
];

export const PettyCashRequestModel = {
    
    branch_id: 0,
    branch: { name: '' },
    department_id: 0,
    department: { name: '' },
    project_id: '',
    project: { name: '' },
    amount: 0,
    required_date: '',
    remarks: '',
    

}