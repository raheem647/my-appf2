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
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import BaseListing from 'src/BaseListings'
import ITRDetails from './ITRDetails.js'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector'
import {
  InventoryTransferRequestModel,
} from 'src/models/invetory_transfere_request'
import { InventoryTransferRequestDetailModel } from 'src/models/inventory_transfer_request_details'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import {
  INVENTORY_TRANSFER_REQUEST_STATUS_DROPDOWN_OPTIONS,
  INVENTORY_TRANSFER_REQUEST_STATUS_NAME,
  INVENTORY_TRANSFER_REQUEST_STATUS_PENDING,
  INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED,
  INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED,
} from 'src/models/invetory_transfere_request'

const CURRENT_TAB_DETAILS = 1

export default function Form(props) {
  const Base = new BaseListing('sale_orders')
  const {
    onClose,
    editId,
    viewOnly,
    branches,
    reloadBranches,
    projects,
    reloadProjects,
    departments,
    reloadDepartments,
    reloadWarehouses,
    warehouses,
    handleStatus,
  } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(InventoryTransferRequestModel)
  const [errors, setErrors] = useState([])
  const [taxHeads, setTaxHeads] = useState([])
  const [currentTab, setCurrentTab] = useState(CURRENT_TAB_DETAILS)
  const save = () => {
    const formData = new FormData()
    formData.append('model', JSON.stringify(model))

    setIsDisabled(true)
    wtApiCall(
      'inventory_transfer_request' + (editId > 0 ? '/update/' + editId : ''),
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

        if (error.hasOwnProperty('errors')) {
          let formattedErrors = {}

          Object.keys(error.errors).forEach(key => {
            const newKey = key.replace('model.', '')
            formattedErrors[newKey] = error.errors[key]
          })

          setErrors(formattedErrors)
        }
      }
      ,
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'inventory_transfer_request/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          Base.dropdownData('tax_heads', { branch_id: response.data.branch_id }, [setTaxHeads], 1)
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
    if (key === 'status') {
      record.status = val ? 1 : 0
    }
    if (key === 'branch_id') {
      record.branch_id = val.value
      record.branch.name = val.label
    }
    else if (key === 'department_id') {
      record.department_id = val.value;
      record.department = val.label
    }
    else if (key === 'warehouse_id') {
      record.warehouse_id = val.value;
      record.warehouse = val.label
    }
    else if (key === 'project_id') {
      record.project_id = val
      if (val === null) {
        record.project.name = '';
      }
    }
    else if (key === 'required_date') {
      record.required_date = val
      record.expected_receive_date = ''
    } else {
      record[key] = val
    }
    setModel(record)
  }

  const addItem = () => {
    let record = { ...model }
    const detail = { ...InventoryTransferRequestDetailModel }
    const inventory_request_detail = [...record.inventory_transfer_request_details]
    inventory_request_detail.push(detail)
    record.inventory_transfer_request_details = inventory_request_detail
    setModel(record)
  }

  const deleteItem = (index) => {
    let record = { ...model }
    record.inventory_transfer_request_details.splice(index, 1)
    setModel(record)
  }


  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const {
    branch,
    department,
    warehouse,
    branch_id,
    project,
    project_id,
    required_date,
    remarks,
    inventory_transfer_request_details,
    department_id,
    warehouse_id,
    status,
  } = model
  return (
    <CRow>
      <CCol md={12}>
        {viewOnly ? (
          <>
          </>
        ) : null}
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Inventory Transfer Request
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
                    <label>Branch *</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues('branch_id', values)}
                      displayValue={branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={branch_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Department *</label>
                    <WidgetDepartmentSelector
                      departments={departments}
                      onChange={(values) => changeValues("department_id", values)}
                      displayValue={department.name || department}
                      reloadDropdownData={() => reloadDepartments}
                      viewOnly={viewOnly}
                      value={department_id}
                    />
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Project *</label>
                    <WidgetProjectSelector
                      onChange={(values) => changeValues('project_id', values)}
                      data={projects}
                      displayValue={project ? project.name : ''}
                      value={project_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadProjects()}
                    />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse *</label>
                    <WidgetWarehouseSelector
                      onChange={(values) => changeValues('warehouse_id', values)}
                      warehouses={warehouses}
                      displayValue={warehouse ? warehouse.name : ''}
                      value={warehouse_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadWarehouses()}
                      style={{ paddingRight: "0px" }}
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                  </div>
                </CCol>
              </CRow>
              <CRow>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Required Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter Required Date"
                      value={required_date}
                      setDate={(value) => changeValues('required_date', value)}
                      className={errors.required_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) => current && current > dayjs()}
                    />
                    {errors.required_date && <ErrorMessage messages={errors.required_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={INVENTORY_TRANSFER_REQUEST_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={INVENTORY_TRANSFER_REQUEST_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Remarks </label>
                    <CFormTextarea
                      placeholder="Enter Remarks"
                      value={remarks}
                      onChange={(ev) => changeValues('remarks', ev.target.value)}
                      className={errors.remarks ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      style={{ height: '50px' }}
                    />
                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                  </div>
                </CCol>

              </CRow>
              <br />

              <CNav variant="tabs">
                <CNavItem>
                  <CNavLink
                    href="#"
                    onClick={() => setCurrentTab(CURRENT_TAB_DETAILS)}
                    active={currentTab === CURRENT_TAB_DETAILS}
                  >
                    Details
                  </CNavLink>
                </CNavItem>

              </CNav>
              <br />
              <div>
                {currentTab === CURRENT_TAB_DETAILS && (
                  <>
                    {!viewOnly && (
                      <CButton
                        color="success"
                        className="text-white btn-sm"
                        style={{ float: 'right' }}
                        onClick={() => addItem()}
                      >
                        Add Item
                      </CButton>
                    )}
                    <br />
                    <br />
                    <ITRDetails
                      inventory_transfer_request_details={inventory_transfer_request_details}
                      setDetails={(values) => changeValues('inventory_transfer_request_details', values)}
                      taxHeads={taxHeads}
                      reloadTaxHeads={() =>
                        Base.dropdownData('tax_heads', { branch_id: branch_id }, [setTaxHeads], 1)
                      }
                      viewOnly={viewOnly}
                      deleteItem={deleteItem}
                    />
                  </>
                )}
              </div>
              <br />
              <br />
              <CButton
                color="secondary"
                className="text-white"
                onClick={() => onClose()}
                disabled={isDisabled}
                style={{ float: 'right', marginLeft: '1%' }}
              >
                Close
              </CButton>

              {!viewOnly && (
                <CButton
                  color="primary"
                  onClick={() => save()}
                  disabled={isDisabled}
                  style={{ float: 'right' }}
                >
                  {editId > 0 ? 'Update' : 'Create'} Inventory Transfer Request
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
