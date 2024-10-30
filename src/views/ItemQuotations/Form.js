import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CForm, CFormInput, CInputGroup, CRow, } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetPartySelector from 'src/widgets/Selectors/WidgetPartySelector'
import { ItemQuotationModel, QUOTATION_THROUGH_DROPDOWN_OPTIONS, QUOTATION_THROUGH_NAMES } from 'src/models/item-quotations'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
export default function Form(props) {
    const { onClose, editId, viewOnly, parties, reloadParties, brands, reloadBrands,item_id } = props
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [model, setModel] = useState(ItemQuotationModel)
    const [errors, setErrors] = useState([])
    const [attachments, setAttachments] = useState([])
    const save = () => {
        const formData = new FormData()
        formData.append("model", JSON.stringify(model))
        const attachement = [...model.attachments];
        attachement.map((item) => formData.append("attachments[]", item))
        setIsDisabled(true)

        wtApiCall(
            'item_quotations' + (editId > 0 ? '-update/' + editId : ''),
            formData,
            'post',
            (response) => {
                setIsDisabled(false)
                lzNotifySuccessMessage(response.data)
                onClose()
            },
            (error) => {
                setIsDisabled(false)
                lzNotifyErrorMessageFromResult(error.message)
            },
        )
    }
    const getData = () => {
        if (editId !== 0) {
            wtApiCall(
                'item_quotations/' + editId,
                {},
                'get',
                (response) => {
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
        let record = { ...model }
        record.item_id=item_id

        if (key === 'party_id') {
            record.party_id = val
        }
        else if (key === 'quotation_through') {
            record.quotation_through = val.value; // Assumes `val` has a `value` property
        }
        else if (key === 'item_brand_id') {
            record.item_brand_id = val.value;
        }
        else if (key === 'attachments') {
            let attachement = [...record.attachments]
            attachement = val
            record['attachments'] = attachement;
        }

        else {
            record[key] = val;
        }
        setModel(record);
    }
    // const onChange = (e) => {
    //     setAttachments(e)
    // }

    useEffect(() => {
        getData()
    }, [])
    if (isLoading) {
        return Loading
    }
    return (
        <CRow>
            <CCol md={12}>
                <CCard className="card-dark">
                    <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                        <CCardTitle className="text-white">
                            {editId ? 'Edit' : 'Add New'} Quotation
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
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Supplier Name </label>
                                        <WidgetPartySelector
                                            onChange={(value) => changeValues('party_id', value)}
                                            parties={parties}
                                            displayValue={model.party ? model.party.name : ''}
                                            value={model.party_id}
                                            viewOnly={viewOnly}
                                            reloadDropdownData={() => reloadParties()}
                                        // width={240}
                                        />
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Item Price</label>
                                        <CFormInput
                                            placeholder='Enter Price'
                                            type='number'
                                            value={model.item_price}
                                            onChange={(ev) => changeValues('item_price', ev.target.value)}
                                            disabled={viewOnly}
                                            className={errors.item_price ? 'is-invalid' : ''}
                                        />
                                        {errors.item_price && <ErrorMessage messages={errors.item_price} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <CInputGroup>
                                        <label>Quotation Through</label>
                                        <WidgetSelector
                                            options={QUOTATION_THROUGH_DROPDOWN_OPTIONS}
                                            selectedValue={model.quotation_through}
                                            showCloudIcon={false}
                                            viewOnly={viewOnly}
                                            onChange={(values) => changeValues('quotation_through', values)}
                                        />
                                    </CInputGroup>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Brand </label>
                                        <WidgetItemBrandSelector
                                            value={model.item_brand_id}
                                            item_brands={brands}
                                            onChange={(values) => changeValues('item_brand_id', values)}
                                            displayValue={model.brand ? model.brand.name : ''}
                                            viewOnly={viewOnly}
                                            reloadDropdownData={() => reloadBrands()}
                                            placeHolder={"Select Item Brand"}
                                        />
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Payment Terms</label>
                                        <CFormInput
                                            placeholder="Enter Payment Terms"
                                            value={model.payment_terms}
                                            onChange={(ev) => changeValues('payment_terms', ev.target.value)}
                                            readOnly={viewOnly}
                                            className={errors.payment_terms ? 'is-invalid' : ''}
                                        />
                                        {errors.payment_terms && <ErrorMessage messages={errors.payment_terms} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group" style={{ marginBottom: '20px' }}>
                                        <label>Price Valid till</label>
                                        <WidgetDatePicker
                                            value={model.price_valid_till}
                                            setDate={(dateString) => changeValues('price_valid_till', dateString)} // Callback to update the model
                                            placeholder="Select Price Valid Till"
                                            viewOnly={viewOnly}

                                            className={errors.price_valid_till ? 'is-invalid' : ''}
                                        />
                                        {errors.price_valid_till && <ErrorMessage messages={errors.price_valid_till} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Remarks</label>
                                        <CFormInput
                                            placeholder="Enter Remarks"
                                            value={model.remarks}
                                            onChange={(ev) => changeValues('remarks', ev.target.value)}
                                            readOnly={viewOnly}
                                            className={errors.remarks ? 'is-invalid' : ''}
                                        />
                                        {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                                    </div>
                                </CCol>
                            
                            </CRow>
                            <CRow>
                                <CCol md={12}>
                                    <div className="form-group">
                                        <label>Attachements</label>
                                        <WidgetMediaUploader
                                            onChange={(e) => changeValues('attachments', e)}
                                            attachments={model.attachments}
                                            isDisabled={viewOnly}
                                        />
                                        {errors.attachment && <ErrorMessage messages={errors.attachment} />}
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
