import { accountModel } from "./accounts";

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

export const PettyCashRequestModel = {
    account_id: 0,
    account: { name: '' },
    branch_id: 0,
    branch: { name: '' },
    department_id: 0,
    department: { name: '' },
    project_id: 0,
    project: { name: '' },
    bank_id: 0,
    bank: { name: '' },
    pay_through: 0,
    amount: 0,
    cheque_date: 0,
    pett_remark: '',

    petty_request_details: [],
}