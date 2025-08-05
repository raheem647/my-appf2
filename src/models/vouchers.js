import BankTransactionPDF from 'src/PDF/BankTransactionPDF'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'
import VoucherPDF from 'src/PDF/VoucherPDF'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications'

// Source Types
export const SOURCE_TYPE_DEFAULT = 1
export const SOURCE_TYPE_BANK_TRANSACTIONS = 2
export const SOURCE_TYPE_SALE_ORDER_ADVANCE_RECEIPT = 3
export const SOURCE_TYPE_SALARY_EXPENSE = 4
export const SOURCE_TYPE_SALARY_PAYMENT = 5
export const SOURCE_TYPE_PETTY_CASH = 6;
export const SOURCE_TYPE_PETTY_CASH_EXPENSE = 7;
export const SOURCE_TYPE_PETTY_CASH_ADDITIONAL_PAYMENT = 8;
export const SOURCE_TYPE_PETTY_CASH_RETURN = 9;
export const SOURCE_TYPE_PO_PAYMENT = 10;

export const SOURCE_TYPE_NAMES = {
  1: 'Default',
  2: 'Bank Transactions',
  3: 'Sale Order Advance Receipt',
  4: 'Salary Expense',
  5: 'Salary Payment',
  6: 'Petty Cash',
  7: 'Petty Cash Expense',
  8: 'Petty Cash Additional Payment',
  9: 'Petty Cash Return',
  9: 'Petty Cash Return',
  10: 'PO Payment',
}


export const VOUCHER_SOURCE_TYPE_DROPDOWN_OPTIONS = [
  {
    value: SOURCE_TYPE_DEFAULT,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_DEFAULT],
  },
  {
    value: SOURCE_TYPE_BANK_TRANSACTIONS,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_BANK_TRANSACTIONS],
  },
  {
    value: SOURCE_TYPE_SALE_ORDER_ADVANCE_RECEIPT,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_SALE_ORDER_ADVANCE_RECEIPT],
  },
  {
    value: SOURCE_TYPE_SALARY_EXPENSE,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_SALARY_EXPENSE],
  },
  {
    value: SOURCE_TYPE_SALARY_PAYMENT,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_SALARY_PAYMENT],
  },
  {
    value: SOURCE_TYPE_PETTY_CASH,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_PETTY_CASH],
  },
  {
    value: SOURCE_TYPE_PETTY_CASH_EXPENSE,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_PETTY_CASH_EXPENSE],
  },
  {
    value: SOURCE_TYPE_PETTY_CASH_ADDITIONAL_PAYMENT,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_PETTY_CASH_ADDITIONAL_PAYMENT],
  },
  {
    value: SOURCE_TYPE_PETTY_CASH_RETURN,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_PETTY_CASH_RETURN],
  },
  {
    value: SOURCE_TYPE_PO_PAYMENT,
    label: SOURCE_TYPE_NAMES[SOURCE_TYPE_PO_PAYMENT],
  },
]

// paid through
export const PAID_THROUGH_CHEQUE = 1
export const PAID_THROUGH_ONLINE = 2

export const PAID_THROUGH_NAMES = {
  1: 'Cheque',
  2: 'Online',
}

export const PAID_THROUGH_DROPDOWN_OPTIONS = [
  { value: PAID_THROUGH_CHEQUE, label: PAID_THROUGH_NAMES[PAID_THROUGH_CHEQUE] },
  { value: PAID_THROUGH_ONLINE, label: PAID_THROUGH_NAMES[PAID_THROUGH_ONLINE] },
]

// Voucher Types
export const VOUCHER_TYPE_BANK_PAYMENT_VOUCHER = 1
export const VOUCHER_TYPE_BANK_RECEIPT_VOUCHER = 2
export const VOUCHER_TYPE_CASH_PAYMENT_VOUCHER = 3
export const VOUCHER_TYPE_CASH_RECEIPT_VOUCHER = 4
export const VOUCHER_TYPE_JOURNAL_VOUCHER = 5
export const VOUCHER_TYPE_INTER_BANK_TRANSFER_VOUCHER = 6
export const VOUCHER_TYPE_CASH_DEPOSIT_VOUCHER = 7
export const VOUCHER_TYPE_CASH_WITHDRAWAL_VOUCHER = 8

export const VOUCHER_TYPE_NAMES = {
  1: 'Bank Payment Voucher',
  2: 'Bank Receipt Voucher',
  3: 'Cash Payment Voucher',
  4: 'Cash Receipt Voucher',
  5: 'Journal Voucher',
  6: 'Inter Bank Transfer Voucher',
  7: 'Cash Deposit Voucher',
  8: 'Cash Withdrawal Voucher',
}

export const VOUCHER_TYPE_SHORT_NAMES = {
  1: 'BPV',
  2: 'BRV',
  3: 'CPV',
  4: 'CRV',
  5: 'JV',
  6: 'IBTV',
  7: 'CDV',
  8: 'CWV',
}

export const VOUCHER_TYPE_DROPDOWN_OPTIONS = [
  {
    value: VOUCHER_TYPE_BANK_PAYMENT_VOUCHER,
    label: VOUCHER_TYPE_NAMES[VOUCHER_TYPE_BANK_PAYMENT_VOUCHER],
  },
  {
    value: VOUCHER_TYPE_BANK_RECEIPT_VOUCHER,
    label: VOUCHER_TYPE_NAMES[VOUCHER_TYPE_BANK_RECEIPT_VOUCHER],
  },
  {
    value: VOUCHER_TYPE_CASH_PAYMENT_VOUCHER,
    label: VOUCHER_TYPE_NAMES[VOUCHER_TYPE_CASH_PAYMENT_VOUCHER],
  },
  {
    value: VOUCHER_TYPE_CASH_RECEIPT_VOUCHER,
    label: VOUCHER_TYPE_NAMES[VOUCHER_TYPE_CASH_RECEIPT_VOUCHER],
  },
  { value: VOUCHER_TYPE_JOURNAL_VOUCHER, label: VOUCHER_TYPE_NAMES[VOUCHER_TYPE_JOURNAL_VOUCHER] },
]

// voucher status
export const STATUS_JUST_PLACED = 1
export const STATUS_APPROVED = 2
export const STATUS_POSTED = 3
export const STATUS_CANCELLED = 4

export const STATUS_NAME = {
  1: 'Just Placed',
  2: 'Approved',
  3: 'Posted',
  4: 'Cancelled',
}

export const VOUCHER_STATUS_DROPDOWN_OPTIONS = [
  { value: STATUS_JUST_PLACED, label: STATUS_NAME[STATUS_JUST_PLACED] },
  { value: STATUS_APPROVED, label: STATUS_NAME[STATUS_APPROVED] },
  { value: STATUS_POSTED, label: STATUS_NAME[STATUS_POSTED] },
  { value: STATUS_CANCELLED, label: STATUS_NAME[STATUS_CANCELLED] },
]

export const generateVoucher = (id, PrintCheque = false) => {
  wtApiCall(
    'vouchers/' + id,
    {},
    'get',
    (response) => {
      const { data } = response
      const { voucher } = data
      if (PrintCheque === false) {
        if (voucher.source_type === SOURCE_TYPE_DEFAULT) {
          VoucherPDF(data)
        } else if (voucher.source_type === SOURCE_TYPE_BANK_TRANSACTIONS) {
          BankTransactionPDF(data)
        }
        else {
          VoucherPDF(data)
        }
      }
      else {
        const beneficiary_name = voucher.reference
        const cheque_date = voucher.cheque_date
        const amount = voucher.cheque_amount
        const bank = voucher.entry_types.bank
        const beneficiary_name_x = bank.beneficiary_name_x
        const beneficiary_name_y = bank.beneficiary_name_y
        const cheque_date_x = bank.cheque_date_x
        const cheque_date_y = bank.cheque_date_y
        const amount_in_word_x = bank.amount_in_word_x
        const amount_in_word_y = bank.amount_in_word_y
        const amount_x = bank.amount_x
        const amount_y = bank.amount_y


        const chequeData = {
          chequeDate: cheque_date,
          beneficiaryName: beneficiary_name,
          amount: amount,
          beneficiary_name_x: beneficiary_name_x,
          beneficiary_name_y: beneficiary_name_y,
          cheque_date_x: cheque_date_x,
          cheque_date_y: cheque_date_y,
          amount_in_word_x: amount_in_word_x,
          amount_in_word_y: amount_in_word_y,
          amount_x: amount_x,
          amount_y: amount_y
        }

        ChequePrintPDF(chequeData)
      }
    },
    (error) => {
      lzNotifyErrorMessageFromResult(error)
    },
  )
}
