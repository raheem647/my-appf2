export const EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED = 1;
export const EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED = 2;
export const EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED = 3;


export const EmployeeSalaryPaymentDetailModel = {
    is_checked: 0,
    company_id: 0,
    branch_id: 0,
    branch: { name: '' },
    cheque_book_detail_id: null,
    employee_salary_expense_id:0,
    cheque_date: '',
    month: '',
    year: '',
    basic_salary: '',
    salary_payable: '',
    allowance_payable: '',
    gross_salary: '',
    salary_per_day: '',
    overtime_days: '',
    overtime_amount: '',
    unpaid_leaves: '',
    leave_deduction: '',
    deduction_days: '',
    deduction_amount: 0,
    amount_paying: 0,
    created_by_id: 0,
    created_by: { name: '' },
    created_at: '',
    updated_by_id: 0,
    updated_by: { name: '' },
    updated_at: '',
    employee_salary_payment_details: [],

}