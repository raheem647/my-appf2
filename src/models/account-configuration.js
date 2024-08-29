
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_ADVANCE_FROM_CUSTOMER = 1;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_SALARY_EXPENSE_ACCOUNT = 2;
const ACCOUNT_CONFIGURATION_SOURCE_TYPE_SALARY_LIABILITY_ACCOUNT = 3;

export const SOURCE_TYPE_NAME = {
  1: 'Advance From Customer Account',
  2: 'Salary Expense Account',
  3: 'Salary Liability Account',
};

export const AccountConfigurationModel = {
  account_id: null,
  account: '',
  source_type: null,
}
