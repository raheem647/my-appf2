export const PAY_THROUGH_BANK = 1;
export const PAY_THROUGH_CHEQUE = 2;


export const PAY_THROUGH_NAME = {
    1: 'Bank',
    2: 'Cheque',
};
export const PAY_THROUGH_DROPDOWN_OPTIONS = [
    { value: PAY_THROUGH_BANK, label: PAY_THROUGH_NAME[PAY_THROUGH_BANK] },
    { value: PAY_THROUGH_CHEQUE, label: PAY_THROUGH_NAME[PAY_THROUGH_CHEQUE] },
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