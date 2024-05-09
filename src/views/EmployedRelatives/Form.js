import {
  CButton,
  CCard,
  CCardBody,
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
import Loading from '../../helpers/commons/loader'
import WidgetBranchSelector from '../../widgets/Selectors/WidgetBranchSelector'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import WidgetDesignationSelector from '../../widgets/Selectors/WidgetDesignationSelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [branches, setBranches] = useState([])
  const [branchId, setBranchId] = useState(0)
  const [branch_name, setBranchName] = useState('')
  const [departments, setDepartments] = useState([])
  const [department_id, setDepartmentId] = useState(0)
  const [department_name, setDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [designation_id, setDesignationId] = useState(0)
  const [designation_name, setDesignationName] = useState('')
  const [name, setName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employed_relatives' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        branch_id: branchId,
        department_id: department_id,
        designation_id: designation_id,
        name: name,
        relationship: relationship,
        employee_id: props.employee_id,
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

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'employed_relatives/' + props.editId,
        {},
        'get',
        (response) => {
          getDepartments(response.data.branch_id)
          setBranchId(response.data.branch_id)
          setBranchName(response.data.branch_name)
          setDepartmentId(response.data.department_id)
          setDepartmentName(response.data.department_name)
          setDesignationId(response.data.designation_id)
          setDesignationName(response.data.designation_name)
          setRelationship(response.data.relationship)
          setName(response.data.name)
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

  const getDepartments = (branch_id) => {
    if (branch_id !== 0) {
      wtApiCall(
        'dropdown',
        {
          dropdown_names: 'departments',
          branch_id: branch_id,
        },
        'get',
        (result) => {
          if (result !== null) {
            if (result.data.length > 0) {
              let dropdowns = 'departments'
              setDepartments(result.data[0]['departments']) // as I am calling only department dropdown I have mentioned it explicitly
            }
          }
        },
        (result) => {
          lzNotifyErrorMessageFromResult(result)
        },
      )
    }
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
      getDepartments(val.value)
    }
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setDesignationId(val.value)
      setDesignationName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('branches,designations', {}, [setBranches, setDesignations], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardBody>
            <h4> {props.editId ? 'Edit' : 'Add New'} Employed Relative</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Branch</label>
                    <WidgetBranchSelector
                      branches={props.branches}
                      displayValue={branch_name}
                      value={branchId}
                      placeholder="Select Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() => Base.dropdownData('branches', {}, [setBranches], 1)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Department</label>
                    <WidgetDepartmentSelector
                      departments={departments}
                      displayValue={department_name}
                      value={department_id}
                      placeholder="Select Department"
                      onChange={(values) => changeValues('department_id', values)}
                      viewOnly={props.viewOnly}
                      reloadDropdownData={() => getDepartments(branchId)}
                    />
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Designation</label>
                    <WidgetDesignationSelector
                      designations={props.designations}
                      displayValue={designation_name}
                      value={designation_id}
                      placeholder="Select Designation"
                      onChange={(values) => changeValues('designation_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('designations', {}, [setDesignations], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.designation_id && <ErrorMessage messages={errors.designation_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Relationship</label>
                    <CFormInput
                      placeholder="Enter Relationship"
                      value={relationship}
                      onChange={(ev) => setRelationship(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.relationship ? 'is-invalid' : ''}
                    />
                    {errors.relationship && <ErrorMessage messages={errors.relationship} />}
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
