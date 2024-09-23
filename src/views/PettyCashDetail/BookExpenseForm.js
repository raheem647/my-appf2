import { Form, Input } from 'antd'
import {
    CModal,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CCloseButton,
    CButton,
    CModalFooter,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'

import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'


export default function BookExpenseForm({ visible, onClose, selectedRows, getData }) {
    const Base = new BaseListing()
    const [accounts, setAccounts] = useState([])
    const [accountId, setAccountId] = useState()
    const [accountName, setAccountName] = useState('')
    const [errors, setErrors] = useState([])

    const changeValues = (key, val) => {
        if (key === 'account_id') {
            setAccountId(val)
            if (val === null) {
                setAccountName('')
            }

        }
    }

    const save = () => {
        setIsDisabled(true)
        const formdata = new FormData()
        // formdata.append('account_id', accountId)
        // formdata.append('id', id)
        wtApiCall(
            'petty_cash_detail_book_expense/',
            {
                data: selectedRows,
            },
            'post',
            (response) => {
                setIsDisabled(false)
                lzNotifySuccessMessage(response.data)
                onClose()
                setIsLoading(true);
                getData()

            },
            (error) => {
                setIsDisabled(false)
                lzNotifyErrorMessageFromResult(error.message)
                if (error.hasOwnProperty('errors')) {
                    setErrors(error.errors)
                }
            },
        )
    }

    const onChange = (e) => {
        setAttachments(e)
    }

    useEffect(() => {
        Base.dropdownData('accounts', {}, [setAccounts], 1)
    }, [])
   
   
    return (
        <>
            <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
                <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
                    <CModalTitle className="text-white">Book Expense Amount</CModalTitle>
                    <CCloseButton white onClick={() => onClose()} />
                </CModalHeader>
                <CModalBody>
                    <Form>
                        <div className="form-group" style={{ marginBottom: '2%' }}>
                            <label>Select Account</label>
                            <WidgetAccountsSelectorVirtualized
                                // onChange={(value) => HandleAccountChange(value, i)}
                                onChange={(values) => changeValues("account_id", values)}
                                data={accounts}
                                value={accountId}
                                displayValue={accountName}
                                // viewOnly={viewOnly}
                                reloadDropdownData={() =>
                                    Base.dropdownData('accounts', {}, [setAccounts], 1)
                                }
                                showFormInputView={true}
                            />
                            {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                        </div>

                    </Form>
                </CModalBody>
                <CModalFooter>
                    <CButton color="primary" onClick={() => save()}>
                        Save
                    </CButton>
                    <CButton color="secondary" onClick={() => onClose()}>
                        Close
                    </CButton>
                </CModalFooter>
            </CModal>
        </>
    )
}
