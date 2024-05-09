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
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import Loading from 'src/helpers/commons/loader'
import WidgetUserSelector from 'src/widgets/Selectors/WidgetUserSelector'
import WidgetEmployeePermissionTypeSelector from 'src/widgets/Selectors/WidgetEmployeePermissionTypeSelector'
import Select from 'react-select'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'

export default function Form(props) {
  const {
    branches,
    reloadBranches,
    users,
    reloadUsers,
    employee_permission_types,
    reloadEmployeePermissionTypes,
    viewOnly,
    editId,
  } = props

  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Employees, setEmployees] = useState([])
  const [EmployeeId, setEmployeeId] = useState(0)
  const [EmployeeName, setEmployeeName] = useState('')
  const [UserId, setUserId] = useState(0)
  const [UserName, setUserName] = useState('')
  const [EmployeePermissionTypeId, setEmployeePermissionTypeId] = useState(0)
  const [EmployeePermissionTypeName, setEmployeePermissionTypeName] = useState('')
  const [errors, setErrors] = useState([])
  const [selectedEmployees, setSelectedEmployees] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_permissions' + (editId > 0 ? '/' + editId : ''),
      {
        employee_id: selectedEmployees,
        user_id: UserId,
        permission_type: EmployeePermissionTypeId,
      },
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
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
        'employee_permissions/' + editId,
        {},
        'get',
        (response) => {
          setEmployeeId(response.data.employee_id)
          setEmployeeName(response.data.employee_name)
          setUserId(response.data.user_id)
          setUserName(response.data.user_name)
          setEmployeePermissionTypeId(response.data.permission_type)
          setEmployeePermissionTypeName(response.data.permission_type_name)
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
    if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
    }
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'user_id') {
      setUserId(val.value)
      setUserName(val.label)
    }
    if (key === 'employee_permission_type_id') {
      setEmployeePermissionTypeId(val.value)
      setEmployeePermissionTypeName(val.label)
    }
  }

  const handleMultiSelect = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        setSelectedEmployees([...Employees])
      } else {
        setSelectedEmployees(options)
      }
    } else {
      setSelectedEmployees([])
    }
  }

  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1)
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
              {editId ? 'Edit' : 'Add New'} Employee Permission
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>User</label>
                    <WidgetUserSelector
                      users={users}
                      displayValue={UserName}
                      value={UserId}
                      placeholder="Select User"
                      onChange={(values) => changeValues('user_id', values)}
                      reloadDropdownData={reloadUsers}
                      viewOnly={viewOnly}
                    />
                    {errors.user_id && <ErrorMessage messages={errors.user_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Employee Permission Type</label>
                    <WidgetEmployeePermissionTypeSelector
                      employee_permission_types={employee_permission_types}
                      displayValue={EmployeePermissionTypeName}
                      value={EmployeePermissionTypeId}
                      placeholder="Select Employee Permission Type"
                      onChange={(values) => changeValues('employee_permission_type_id', values)}
                      reloadDropdownData={reloadEmployeePermissionTypes}
                      viewOnly={viewOnly}
                    />
                    {errors.employee_permission_type_id && (
                      <ErrorMessage messages={errors.employee_permission_type_id} />
                    )}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employee</label>
                    {editId ? (
                      <>
                        <WidgetEmployeeSelector
                          employees={Employees}
                          value={EmployeeId}
                          displayValue={EmployeeName}
                          onChange={(values) => changeValues(values)}
                          viewOnly={viewOnly}
                          reloadDropdownData={() =>
                            Base.dropdownData('employees', {}, [setEmployees], true)
                          }
                        />
                      </>
                    ) : (
                      <>
                        <Select
                          isMulti
                          options={[{ value: '*', label: 'Select All' }, ...Employees]}
                          value={selectedEmployees}
                          onChange={handleMultiSelect}
                          isDisabled={props.viewOnly}
                        />
                      </>
                    )}
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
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
