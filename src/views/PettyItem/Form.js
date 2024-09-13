import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCardTitle,
    CCol,
    CForm,
    CFormInput,
    CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'
import { PettyItemModel } from 'src/models/petty-items'

export default function Form(props) {
    const {
        onClose,
        editId,
        viewOnly,
        accounts,
        reloadAccounts,

    } = props
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [name, setName] = useState('')
    const [errors, setErrors] = useState([])
    // const [accounts, setAccounts] = useState([])
    const [model, setModel] = useState(PettyItemModel)

    const save = () => {
        setIsDisabled(true)
        wtApiCall(
            'petty_item_categories' + (editId > 0 ? '/' + editId : ''),
            model,
            editId > 0 ? 'put' : 'post',
            (response) => {
                setIsDisabled(false)
                lzNotifySuccessMessage(response.data)
                onClose()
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

    const getData = () => {
        if (editId !== 0) {
            wtApiCall(
                'petty_item_categories/' + editId,
                {},
                'get',
                (response) => {
                    // setName(response.data)
                    setModel(response.data)
                    setIsLoading(false)
                },
                (error) => {
                    lzNotifyErrorMessageFromResult(error.message)
                },
            )
        } else {
            setIsLoading(false)
        }
    }

    const changeValues = (key, val) => {
        // Make a deep copy of the model object
        let record = { ...model };
    
        if (key === 'account_id') {
            // Set account_id and reset account.name
            record.account_id = val;
            // Ensure account exists before trying to set its name
            if (!record.account) {
                record.account = { name: '' };
            } else {
                record.account.name = '';
            }
        } 
        
        else {
            // Set other key-value pairs
            record[key] = val;
        }
    
        // Update the state with the modified record
        setModel(record);
    };
    

    useEffect(() => {
        getData()
    }, [])
    if (isLoading) {
        return Loading
    }
    const { account_id, account, item_name } = model

    return (
        <CRow>
            <CCol md={12}>
                <CCard className="card-dark">
                    <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                        <CCardTitle className="text-white">
                            {editId ? 'Edit' : 'Add New'} Petty Item Categories
                        </CCardTitle>
                    </CCardHeader>
                    <CCardBody>
                        <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                            <i className="fa fa-arrow-left"></i> Back
                        </CButton>
                        <br />
                        <br />
                        <CForm>
                            <CRow>
                                <CCol md={4}>
                                    <div className="form-group">
                                        <label>Item Name</label>
                                        <CFormInput
                                            placeholder="Enter Name"
                                            value={item_name}
                                            onChange={(ev) => changeValues('item_name', ev.target.value)}

                                            // onChange={(ev) => setName(ev.target.value)}
                                            readOnly={viewOnly}
                                            className={errors.name ? 'is-invalid' : ''}
                                        />
                                        {errors.name && <ErrorMessage messages={errors.name} />}
                                    </div>
                                </CCol>
                                <CCol md={4}>
                                    <div className="form-group">
                                        <label>Select Account</label>
                                        <WidgetAccountsSelectorVirtualized
                                            // onChange={(value) => HandleAccountChange(value, i)}
                                            onChange={(values) => changeValues("account_id", values)}

                                            data={accounts}
                                            value={account_id}
                                            displayValue={account.name}
                                            viewOnly={viewOnly}
                                            reloadDropdownData={() => reloadAccounts()}
                                            showFormInputView={true}
                                        />
                                    </div>
                                </CCol>

                            </CRow>
                            <br />
                            {!viewOnly && (
                                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                                    Submit
                                </CButton>
                            )}
                        </CForm>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    )
}
