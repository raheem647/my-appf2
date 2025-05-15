
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_ADVANCE_FROM_CUSTOMER = 1;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_SALARY_EXPENSE_ACCOUNT = 2;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_SALARY_LIABILITY_ACCOUNT = 3;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_PAYABLE_ACCOUNT = 4;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_EMPLOYEE_LOAN = 4;

export const SOURCE_TYPE_NAME = {
  1: 'Advance From Customer Account',
  2: 'Salary Expense Account',
  3: 'Salary Liability Account',
  4: 'Accounts Payable',
  5: 'Employee Loan',
};

export const AccountConfigurationModel = {
  account_id: null,
  account: '',
  source_type: null,
}
