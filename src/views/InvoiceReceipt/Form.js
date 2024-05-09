import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCardTitle,
    CCol,
    CForm,
    CFormInput,
    CFormTextarea,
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
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import IRDetails from './IRDetails'
import { InvoiceReceiptModel } from 'src/models/invoice-receipt'
export default function Form(props) {
    const dispatch = useDispatch()
    const Base = new BaseListing('sale_orders')
    const { onClose, editId, viewOnly, branches, reloadBranches, customers, reloadCustomers, projects, reloadProjects, handleStatus } = props
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [model, setModel] = useState(InvoiceReceiptModel)
    const [errors, setErrors] = useState([])
    const [detailLoading, setDetailLoading] = useState(false)
    const getData = () => {
        if (editId !== 0) {
          
        } else {
            setIsLoading(false)
        }
    }
    const changeValues = (key, val) => {
        let record = { ...model }
        if (key === 'branch_id') {
            record.branch_id = val.value;
            record.branch.name = val.label
        }
        else if (key === 'party_id') {
            setDetailLoading(true)
            if (val.value !== 0) {
                wtApiCall(
                    'invoice_receipt/invoices',
                    {
                        branch_id: record.branch_id,
                        party_id: val,
                    },
                    'GET',
                    (response) => {
                        const delivery = { ...model }
                        const { data } = response
                        delivery.party_id = val
                        delivery.invoice_receipt_details = data
                        setModel(delivery)
                        setDetailLoading(false)
                    },
                    (error) => {
                        lzNotifyErrorMessageFromResult(error)
                    }
                )
            }
            else {
                  record.project_id = null
                  record.party = {name:''}
                  record.invoice_receipt_details = []
                  setDetailLoading(false)
            }
        }

        else {
            record[key] = val
        }
        setModel(record)
    }

    const deleteItem = (index) => {
        let record = { ...model }
        record.sale_order_delivery_details.splice(index, 1)
        setModel(record)
    }


    useEffect(() => {
        dispatch({ type: 'set', sidebarUnfoldable: true })
        getData()
    }, [])
    if (isLoading) {
        return Loading
    }

    const { code, branch, branch_id, party, party_id, status, invoice_receipt_details } = model
    return (
        <CRow>
            <CCol md={12}>
                <CCard className="card-dark">
                    <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                        <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Invoice Receipt</CCardTitle>
                    </CCardHeader>
                    <CCardBody>
                        <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                            <i className="fa fa-arrow-left"></i> Back
                        </CButton>

                        
                        <br />
                        <br />
                        <CForm>
                            <CRow>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Invoice No. *</label>
                                        <CFormInput
                                            placeholder="Enter Code"
                                            value={code}
                                            onChange={(ev) => changeValues('code', ev.target.value)}
                                            disabled
                                            className={errors.code ? 'is-invalid' : ''}
                                        />
                                        {errors.code && <ErrorMessage messages={errors.code} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Branch *</label>
                                        <WidgetBranchSelector
                                            branches={branches}
                                            onChange={(values) => changeValues("branch_id", values)}
                                            displayValue={branch ? branch.name : ''}
                                            reloadDropdownData={() => reloadBranches}
                                            viewOnly={viewOnly}
                                            value={branch_id}
                                        />
                                        {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Customer</label>
                                        <WidgetCustomerSelector
                                            onChange={(value) => changeValues("party_id", value)}
                                            customers={customers}
                                            displayValue={party ? party.name : ''}
                                            value={party_id}
                                            reloadDropdownData={() => reloadCustomers()}
                                            placeholder={"Select Customer"}
                                        />
                                        {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                                    </div>
                                </CCol>
                            </CRow>
                            <br />
                            <div>
                                <br />
                                <br />
                                {detailLoading && (
                                    Loading
                                )}
                                {invoice_receipt_details.length > 0 && !detailLoading && (
                                    <IRDetails
                                        invoice_receipt_details={invoice_receipt_details}
                                        setDetails={(values) => changeValues('sale_order', values)}
                                        viewOnly={viewOnly}
                                        deleteItem={deleteItem}
                                    />
                                )}
                            </div>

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
