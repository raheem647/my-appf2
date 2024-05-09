import { CCol, CRow } from '@coreui/react';
import React from 'react'
import { BANK_TRANSACTION_FROM_ACCOUNT_TYPE_BANK, BANK_TRANSACTION_TYPE_BANK_TO_BANK, BANK_TRANSACTION_TYPE_BANK_TO_CASH, BANK_TRANSACTION_TYPE_CASH_TO_BANK, BANK_TRANSACTION_TYPE_CASH_TO_CASH } from 'src/models/bankTransactions';
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector';
import WidgetCashAccountSelector from 'src/widgets/Selectors/WidgetCashAccountSelector';

export default function TransactionType(props) {
    const { type, model, bank_accounts, cash_accounts, viewOnly, reloadBankAccounts, changeValues, reloadCashAccounts } = props;
    return (
        <>
            {type !== 0 && (
                <>
                    <CCol md={3}>
                        <label htmlFor="">From Account:</label>
                        {type === BANK_TRANSACTION_TYPE_BANK_TO_BANK && (
                            <WidgetBankAccountSelector
                                viewOnly={viewOnly}
                                value={model.from_account_id}
                                displayValue={model.from_account_name}
                                bank_accounts={bank_accounts}
                                onChange={(values) => changeValues('from_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_BANK_TO_CASH && (
                            <WidgetBankAccountSelector
                                viewOnly={viewOnly}
                                value={model.from_account_id}
                                displayValue={model.from_account_name}
                                bank_accounts={bank_accounts}
                                onChange={(values) => changeValues('from_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_CASH_TO_BANK && (
                            <WidgetCashAccountSelector
                                viewOnly={viewOnly}
                                value={model.from_account_id}
                                displayValue={model.from_account_name}
                                cash_accounts={cash_accounts}
                                onChange={(values) => changeValues('from_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_CASH_TO_CASH && (
                            <WidgetCashAccountSelector
                                viewOnly={viewOnly}
                                value={model.from_account_id}
                                displayValue={model.from_account_name}
                                cash_accounts={cash_accounts}
                                onChange={(values) => changeValues('from_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                    </CCol>
                    <CCol md={3}>
                        <label htmlFor="">To Account:</label>
                        {type === BANK_TRANSACTION_TYPE_BANK_TO_BANK && (
                            <WidgetBankAccountSelector
                                viewOnly={viewOnly}
                                value={model.to_account_id}
                                displayValue={model.to_account_name}
                                bank_accounts={bank_accounts}
                                onChange={(values) => changeValues('to_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_BANK_TO_CASH && (

                            <WidgetCashAccountSelector
                                viewOnly={viewOnly}
                                value={model.to_account_id}
                                displayValue={model.to_account_name}
                                cash_accounts={cash_accounts}
                                onChange={(values) => changeValues('to_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_CASH_TO_BANK && (
                            <WidgetBankAccountSelector
                                viewOnly={viewOnly}
                                value={model.to_account_id}
                                displayValue={model.to_account_name}
                                bank_accounts={bank_accounts}
                                onChange={(values) => changeValues('to_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                        {type === BANK_TRANSACTION_TYPE_CASH_TO_CASH && (
                            <WidgetCashAccountSelector
                                viewOnly={viewOnly}
                                value={model.to_account_id}
                                displayValue={model.to_account_name}
                                cash_accounts={cash_accounts}
                                onChange={(values) => changeValues('to_account_id', values)}
                                reloadDropdownData={() => reloadBankAccounts()}
                            />
                        )}
                    </CCol>

                </>
            )}
        </>
    )
}
