import { accountModel } from "./accounts";
export const PETTY_CASH_ADDITIONAL_PAYMENTS_JUST_PLACED = 1;
export const PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED = 2;
export const PETTY_CASH_ADDITIONAL_PAYMENTS_REJECTED = 3;

export const PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
};

export const PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME_DROPDOWN_OPTIONS = [
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_JUST_PLACED, label: PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_JUST_PLACED] },
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED, label: PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED] },
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_REJECTED, label: PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_REJECTED] },
];


export const PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE = 1;
export const PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_BANK = 2;
export const PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CASH = 3;

export const PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME = {
    1: 'Cheque',
    2: 'Online',
    3: 'Cash',
};
export const PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_DROPDOWN_OPTIONS = [
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE, label: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE] },
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_BANK, label: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_BANK] },
    { value: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CASH, label: PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME[PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CASH] },
];


export const PettyCashAdditionalPaymentsModel = {

    branch_id: 0,
    branch: { name: '' },
    department_id: 0,
    department: { name: '' },
    project_id: '',
    project: { name: '' },
    petty_cash_id: 0,
    account_id: '',
    account: { name: '' },
    employee_id: 0,
    employee: { name: '' },
    bank_account_id: null,
    bank_account: { name: '' },
    cash_account_id: null,
    cash_account: { name: '' },
    pay_through: 0,
    amount: 0,
    cheque_date: '',
    cheque_number: 0,

    remarks: '',

}