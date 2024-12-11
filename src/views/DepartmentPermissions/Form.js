import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCardTitle,
    CCol,
    CForm,
    CInputGroup,
    CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetCompanySelector from '../../widgets/Selectors/WidgetCompanySelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetUserSelector from 'src/widgets/Selectors/WidgetUserSelector'
import Select from 'react-select'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import { DepartmentPermissionModel, DEPARTMENT_TYPE_DROPDOWN_OPTIONS, DEPARTMENT_TYPE_VIEW_IR, DEPARTMENT_TYPE_ADD_IR, DEPARTMENT_TYPE_APPROVE_IR, DEPARTMENT_TYPE_NAME } from 'src/models/department-permission'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector'
import Loading from '../../helpers/commons/loader'

export default function DepartmentPermissions(props) {
    const Base = new BaseListing()
    const { onClose, viewOnly, editId, employee_id } = props
    const [isDisabled, setIsDisabled] = useState(false)
    const [model, setModel] = useState(DepartmentPermissionModel)
    const [isLoading, setIsLoading] = useState(true)
    const [CompanyId, setCompanyId] = useState(0)
    const [users, setUsers] = useState([])
    const [selectedDepartments, setSelectedDepartments] = useState([])
    const [departments, setDepartments] = useState([])
    const [errors, setErrors] = useState([])

    const save = () => {
        const record = { ...model }
        record.selectedDepartment = [...selectedDepartments]
        setIsDisabled(true)
        wtApiCall(
            'department_permissions' + (props.editId > 0 ? '/' + props.editId : ''),
            record,
            props.editId > 0 ? 'put' : 'post',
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

    const changeValues = (key, val) => {
        let record = { ...model }
        if (key === 'user_id') {
            record.user_id = val.value;
            record.user.name = val.label
        }
        else if (key === 'type') {
            record.type = val.value
        }
        else if (key === 'department_id') {
            record.department.name = val.label
            record.department_id = val.value
        }
        else {
            record[key] = val
        }
        setModel(record)
    }

    const getData = () => {
        if (editId !== 0) {
            wtApiCall(
                'department_permissions/' + editId,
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

    useEffect(() => {
        Base.dropdownData('users', {}, [setUsers], 1)
        Base.dropdownData('departments', {}, [setDepartments], 1)
        getData()
    }, [])
    if (isLoading) {
        return Loading
    }
    const { user, department, type, name, user_id, department_id } = model

    return (
        <CRow>
            <CCol md={12}>
                <CCard className="card-dark">
                    <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                        <CCardTitle className="text-white"> {editId ? 'Edit' : 'Add New'} Department Permissions</CCardTitle>
                    </CCardHeader>
                    <CCardBody>
                        <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
                            <i className="fa fa-arrow-left"></i> Back
                        </CButton>
                        <br />

                        <CForm>
                            <CRow>
                                <CCol md={4}>
                                    <CInputGroup>
                                        <label>User</label>
                                        <WidgetUserSelector
                                            users={users}
                                            displayValue={name}
                                            value={user_id}
                                            placeholder="Select User"
                                            onChange={(values) => changeValues('user_id', values)}
                                            reloadDropdownData={() =>
                                                Base.dropdownData('users', { company_id: CompanyId }, [setUsers], 1)
                                            }
                                            viewOnly={viewOnly}
                                        />
                                        {errors.user_id && <ErrorMessage messages={errors.user_id} />}
                                    </CInputGroup>
                                </CCol>
                                <CCol md={4}>
                                    <div className="form-group">
                                        <label>Department</label>
                                        {editId > 0 ? (
                                            <>
                                                <WidgetDepartmentSelector
                                                    departments={departments}
                                                    value={model.department_id}
                                                    displayValue={model.department.name}
                                                    viewOnly={viewOnly}
                                                    onChange={(values) => changeValues("department_id", values)}
                                                />
                                            </>
                                        ) : (
                                            <>
                                                <Select
                                                    isMulti
                                                    options={departments}
                                                    value={selectedDepartments}
                                                    onChange={(selectedOptions) => setSelectedDepartments(selectedOptions)}
                                                    isDisabled={viewOnly}
                                                />
                                            </>
                                        )}
                                        {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Type</label>
                                        <WidgetSelector
                                            options={DEPARTMENT_TYPE_DROPDOWN_OPTIONS}
                                            selectedValue={type}
                                            displayValue={DEPARTMENT_TYPE_NAME[type]}
                                            onChange={(values) => changeValues('type', values)}

                                            viewOnly={false}
                                        />
                                        {errors.type && <ErrorMessage messages={errors.type} />}
                                    </div>
                                </CCol>
                            </CRow>
                            <br />
                            {!props.viewOnly && (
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