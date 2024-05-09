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
import WidgetBranchMultiSelector from 'src/widgets/Multi-Selectors/WidgetBranchMultiSelector'
import Branches from '../Branches/Branches'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [companies, setCompanies] = useState([])
  const [CompanyId, setCompanyId] = useState(0)
  const [CompanyName, setCompanyName] = useState('')
  const [users, setUsers] = useState([])
  const [UserId, setUserId] = useState(0)
  const [UserName, setUserName] = useState('')
  const [selectedBranches, setSelectedBranches] = useState([])
  const [branches, setBranches] = useState([])
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [errors, setErrors] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const save = () => {
    const data = {
      company_id: CompanyId,
      user_id: UserId,
      selectedBranches: selectedBranches,
    }

    const editData = {
      company_id: CompanyId,
      user_id: UserId,
      _branch_id: BranchId,
    }
    setIsDisabled(true)
    wtApiCall(
      'branch_permissions' + (props.editId > 0 ? '/' + props.editId : ''),
      props.editId ? editData : data,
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
        'branch_permissions/' + props.editId,
        {},
        'get',
        (response) => {
          setCompanyId(response.data.company_id)
          setCompanyName(response.data.company_name)
          setUserId(response.data.user_id)
          setUserName(response.data.user_name)
          setBranchId(response.data.branch_id)
          setBranchName(response.data.branch_name)
          Base.dropdownData('users', { company_id: response.data.company_id }, [setUsers], 1)
          Base.dropdownData('branches', { company_id: response.data.company_id }, [setBranches], 1)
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

  const handleMultiSelect = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        setSelectedBranches([...branches])
      } else {
        setSelectedBranches(options)
      }
    } else {
      setSelectedBranches([])
    }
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
    }
  }

  useEffect(() => {
    getData()
    Base.dropdownData("companies",{},[setCompanies],1)
  }, [])

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Branch Permission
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
                {/* <CCol md={4}>
                  <div className="form-group">
                    <label>Branch</label>
                    <WidgetBranchMultiSelector
                      Branches={branches}
                      onChange={(values) => setSelectedBranches(values)}
                      value={selectedBranches}
                      viewOnly={props.viewOnly}
                    />

                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol> */}

                <CCol md={4}>
                  <div className="form-group">
                    <label>Branch</label>
                    {props.editId ? (
                      <>
                        <WidgetBranchSelector
                          branches={branches}
                          onChange={(values) => changeValues('branch_id', values)}
                          value={BranchId}
                          displayValue={BranchName}
                          viewOnly={props.viewOnly}
                          reloadDropdownData={() =>
                            Base.dropdownData('branches', {}, [setBranches], true)
                          }
                        />
                      </>
                    ) : (
                      <>
                        <WidgetBranchMultiSelector
                          Branches={branches}
                          onChange={(values) => setSelectedBranches(values)}
                          value={selectedBranches}
                        />
                      </>
                    )}
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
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
