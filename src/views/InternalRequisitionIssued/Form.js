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
  CNav,
  CNavItem,
  CNavLink,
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
import { InternalRequisitionModel, INTERNAL_REQUISITION_STATUS_JUST_PLACED, INTERNAL_REQUISITION_STATUS_APPROVED, INTERNAL_REQUISITION_STATUS_CANCELLED, INTERNAL_REQUISITION_STATUS_NAME, INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS } from 'src/models/internal-requisition'
import BaseListing from 'src/BaseListings'
import { InternalRequisitionDetailModel } from 'src/models/internal-requisition-detail'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
// import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector';
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import IRDetail from '../InternalRequisition/IRDetail'
// import { DEPARTMENT_TYPE_ADD_IR } from 'src/models/department-permission'
export default function Form(props) {

  const Base = new BaseListing('internal_requisitions')
  const { onClose, editId, viewOnly, branches, reloadEmployees, reloadWarehouses } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(InternalRequisitionModel)
  const [errors, setErrors] = useState([])
  const [departments, setDepartments] = useState([])
  // const [employees, setEmployees] = useState([]);
  // const [warehouses, setWarehouses] = useState([]);

  const deleteItem = (index) => {
    let record = { ...model }
    record.internal_requisition_details.splice(index, 1)
    setModel(record)
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'item_issuance' + (editId > 0 ? '/' + editId : ''),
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
        'item_issuance/' + editId,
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

    if (key === 'branch_id') {

      record.branch_id = val.value;
      record.branch.name = val.label
      if (val.value !== 0) {
        Base.dropdownData('departments', { __branch_id: val.value }, [setDepartments], 1)
      }
      else {
        record.department.name = ''
      }
    }
    else if (key === 'department_id') {
      record.department_id = val.value;
      record.department.name = val.label
    }
    else if (key === 'status') {
      record.status = val ? 1 : 0
    }
    else {
      record[key] = val
    }
    setModel(record)
  }

  const addItem = () => {
    let record = { ...model }
    const detail = { ...InternalRequisitionDetailModel } // generating the sale order model
    const internal_requisition_details = [...record.internal_requisition_details]
    internal_requisition_details.push(detail)
    record.internal_requisition_details = internal_requisition_details
    setModel(record)
  }

  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const {warehouse, warehouse_id, branch, code, department, status, branch_id, department_id, internal_requisition_details, remarks } = model
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} IR</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>IR No. *</label>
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
                    <label>Employee</label>
                    <WidgetEmployeeSelector
                      employees={employees}
                      onChange={(values) => changeValues("employee_id", values)}
                      displayValue={employee.name}
                      reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                      value={employee_id}
                    />
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                {/* <CCol md={3}>
                  <div className="form-group">
                    <label>Branch *</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues("branch_id", values)}
                      displayValue={branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={branch_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol> */}
                {/* <CCol md={3}>
                  <div className="form-group">
                    <label>Department </label>
                    <WidgetWarehouseSelector

                      departments={departments}
                      onChange={(values) => changeValues("department_id", values)}
                      // displayValue={warehouse.name}
                      reloadDropdownData={() => reloadWarehouses}
                      viewOnly={viewOnly}
                      value={warehouse_id}
                    />
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </div>
                </CCol> */}
                {/* <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={INTERNAL_REQUISITION_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol> */}
              </CRow>
              <div>
                <>
                  <br />
                  <br />

                  {!viewOnly && (
                    <CButton
                      color="success"
                      className="text-white btn-sm"
                      style={{ float: 'right' }}
                      onClick={() => addItem()}
                    >Add Item</CButton>
                  )}
                  <IRDetail
                    internal_requisition_details={internal_requisition_details}
                    setDetails={(values) => changeValues('internal_requisition_details', values)}
                    viewOnly={viewOnly}
                    deleteItem={deleteItem}
                  />
                </>

              </div>
              <br />

              <br />

              <CButton color="secondary" className='text-white' onClick={() => onClose()} disabled={isDisabled} style={{ float: 'right', marginLeft: '1%' }}>
                Close
              </CButton>

              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled} style={{ float: 'right' }}>
                  Save
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
