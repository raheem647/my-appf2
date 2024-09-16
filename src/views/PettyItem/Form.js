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
    CInputGroup,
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
import WidgetItemUnitSelector from 'src/widgets/Selectors/WidgetItemUnitSelector'
import WidgetPettyItemCategorySelector from 'src/widgets/Selectors/WidgetPettyItemCategorySelector'
import { PettyItemModel } from 'src/models/petty-items'

export default function Form(props) {
    const {
        onClose,
        editId,
        viewOnly,
        accounts,
        reloadAccounts,
        item_units,
        reloadItemUnits,
        pettyItemCategories,
        reloadPettyItemCategories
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
            'petty_item' + (editId > 0 ? '/' + editId : ''),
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
                'petty_item/' + editId,
                {},
                'get',
                (response) => {
                    // setName(response.data)
                    setModel(response.data)
                    setIsLoading(false)
                    console.log(model)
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

        if (key === 'item_unit_id') {
            record.petty_item_unit_id = val.value;
            record.petty_item_unit.name = val.label;
        }

        if (key === 'petty_item_category_id') {
            record.petty_item_category_id = val.value;
            record.petty_item_category.name = val.label;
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
    const { account_id, account, item_name, petty_item_unit_id, petty_item_unit, petty_item_category_id, petty_item_category } = model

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
                                <CCol md={4}>
                                        <div className="form-group">
                                        <label>Select Unit</label>

                                            <WidgetItemUnitSelector
                                                value={petty_item_unit_id}
                                                displayValue={petty_item_unit.name}
                                                item_units={item_units}
                                                onChange={(values) => changeValues("item_unit_id", values)}
                                                reloadDropdownData={() => reloadItemUnits()}
                                                viewOnly={viewOnly}
                                            />
                                        </div>
                                </CCol>
                            </CRow>
                            <CRow>
                                <CCol md={4}>
                                    <div className="from-group">
                                        <label>Select Petty Item Categories</label>
                                        <WidgetPettyItemCategorySelector
                                            value={petty_item_category_id}
                                            displayValue={petty_item_category.name}
                                            petty_item_categories={pettyItemCategories}
                                            onChange={(values) => changeValues("petty_item_category_id", values)}
                                            reloadDropdownData={() => reloadPettyItemCategories()}
                                            viewOnly={viewOnly}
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
