import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetBranchSelector from '../../widgets/Selectors/WidgetBranchSelector'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [name, setName] = useState('')
  const [branches, setBranches] = useState([])
  const [branchId, setBranchId] = useState(0)
  const [branchName, setBranchName] = useState('')
  const [departmentTypeValue, setDepartmentTypeValue] = useState(0)
  const [parentDepartments, setParentDepartments] = useState([])
  const [parentDepartmentId, setParentDepartmentId] = useState(0)
  const [parentDepartmentName, setParentDepartmentName] = useState('')
  const [errors, setErrors] = useState([])

  const departmentTypes = [
    { value: 'Parent Department', label: 'Parent Department' },
    { value: 'sub-department', label: 'Sub Department' },
  ]

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'departments',
      {
        name: name,
        type: departmentTypeValue,
        branch_id: branchId,
        parent_department_id: parentDepartmentId,
      },
      props.editId > 0 ? 'put' : 'post',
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

  const changeValues = (key, val) => {
    if (key === 'branchId') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'department_type') {
      setDepartmentTypeValue(val.value)
      if (val.value === 'sub-department') {
        Base.dropdownData("parent_departments",{},[setParentDepartments],1)
      }
    }

    if (key === 'parent_department_id') {
      setParentDepartmentId(val.value)
      setParentDepartmentName(val.label)
    }
  }

  const dropdownData = (dropdownNames, extraCallParams = {}) => {
    Object.assign(extraCallParams, { dropdown_names: dropdownNames })

    wtApiCall(
      'dropdown',
      extraCallParams,
      'get',
      (result) => {
        if (result !== null) {
          if (result.data.length > 0) {
            let dropdowns = dropdownNames.split(',')
            for (let i = 0; i < result.data.length; i++) {
              let dropdownName = dropdowns[i]
              if (dropdownName === 'branches') {
                setBranches(result.data[i][dropdownName])
              }
            }
          }
        }
      },
      (result) => {
        lzNotifyErrorMessageFromResult(result)
      },
    )
  }

  useEffect(() => {
    Base.dropdownData('branches', {}, [setBranches], 1)
  }, [])
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Add New Department</CCardTitle>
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
                  <div className="form-group">
                    <label>Type</label>
                    <WidgetSelector
                      options={departmentTypes}
                      selectedValue={departmentTypeValue}
                      onChange={(values) => changeValues('department_type', values)}
                    />
                  </div>
                </CCol>
                {departmentTypeValue === 'sub-department' && (
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Parent Department</label>
                      <WidgetDepartmentSelector
                        departments={parentDepartments}
                        displayValue={parentDepartmentName}
                        value={parentDepartmentId}
                        onChange={(values) => changeValues('parent_department_id', values)}
                      />
                    </div>
                  </CCol>
                )}
                <CCol md={4}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                Submit
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
