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
export default function DepartmentPermissions(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [companies, setCompanies] = useState([])
  const [CompanyId, setCompanyId] = useState(0)
  const [CompanyName, setCompanyName] = useState('')
  const [users, setUsers] = useState([])
  const [UserId, setUserId] = useState(0)
  const [UserName, setUserName] = useState('')
  const [branches, setBranches] = useState([])
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [selectedDepartments, setSelectedDepartments] = useState([])
  const [departments, setDepartments] = useState([])
  const [DepartmentId, setDepartmentId] = useState(0)
  const [DepartmentName, setDepartmentName] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'department_permissions' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        company_id: CompanyId,
        user_id: UserId,
        branch_id: BranchId,
        department_id: selectedDepartments,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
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
    if (key === 'company_id') {
      setCompanyId(val.value)
      setCompanyName(val.label)
      Base.dropdownData('users', { company_id: val.value }, [setUsers], 1)
      Base.dropdownData('branches', { company_id: val.value }, [setBranches], 1)

    }
    if (key === 'user_id') {
      setUserId(val.value)
      setUserName(val.label)
    }
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
      Base.dropdownData('departments', { branch_id: val.value }, [setDepartments], 1)
    }
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('companies', {}, [setCompanies], 1)
  }, [])

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Department Permission</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Company</label>
                    <WidgetCompanySelector
                      companies={companies}
                      displayValue={CompanyName}
                      value={CompanyId}
                      placeholder="Select Company"
                      onChange={(values) => changeValues('company_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('companies', {}, [setCompanies], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.company_id && <ErrorMessage messages={errors.company_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>User</label>
                    <WidgetUserSelector
                      users={users}
                      displayValue={UserName}
                      value={UserId}
                      placeholder="Select User"
                      onChange={(values) => changeValues('user_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('users', { company_id: CompanyId }, [setUsers], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.user_id && <ErrorMessage messages={errors.user_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Branch</label>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={BranchName}
                      value={BranchId}
                      placeholder="Select Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('branches', { company_id: CompanyId }, [setBranches], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Department</label>
                    <Select
                      isMulti
                      options={departments}
                      value={selectedDepartments}
                      onChange={(selectedOptions) => setSelectedDepartments(selectedOptions)}
                      reloadDropdownData={() => getDepartments(BranchId)}
                      isDisabled={props.viewOnly}
                    />

                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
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
