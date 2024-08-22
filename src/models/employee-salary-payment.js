export const PAYMENT_METHOD_BANK = 1;
export const PAYMENT_METHOD_CHEQUE = 2;


export const PAYMENT_METHOD_NAME = {
    1: 'Bank Transfer',
    2: 'Cheque',
};
export const PAYMENT_METHOD_DROPDOWN_OPTIONS = [
    { value: PAYMENT_METHOD_BANK, label: PAYMENT_METHOD_NAME[PAYMENT_METHOD_BANK] },
    { value: PAYMENT_METHOD_CHEQUE, label: PAYMENT_METHOD_NAME[PAYMENT_METHOD_CHEQUE] },
];

export const EmployeeSalaryPaymentModel = {
    company_id: 0,
    branch_id: 0,
    branch: { name: '' }, 
    bank_account_id:'',
    month:'',
    year:'',
    payment_method:0,
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    employee_salary_payment_details: [],
}