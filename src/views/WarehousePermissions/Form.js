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
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import WidgetUserSelector from 'src/widgets/Selectors/WidgetUserSelector'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import { WarehousePermissionModel } from 'src/models/warehouse-permission'
import BaseListing from 'src/BaseListings'

export default function Form(props) {
  const Base = new BaseListing('warehouse_permission')

  const {
    onClose,
    editId,
    viewOnly,
    branches,
    users,
    warehouses,
    reloadBranches,
    reloadUsers,
    reloadWarehouses,
  } = props

  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(WarehousePermissionModel)
  const [errors, setErrors] = useState([])

  const getData = () => {
    if (editId > 0) {
      wtApiCall(
        'warehouse_permissions/' + editId,
        {},
        'get',
        (response) => {
          setModel({
            ...WarehousePermissionModel,
            branch_id: response.data.branch_id,
            branch: { name: response.data.branch_name },
            user_id: response.data.user_id,
            user: { name: response.data.user_name },
            warehouse_id: response.data.warehouse_id,
            warehouse: { name: response.data.warehouse.name },
          })
          setIsLoading(false)
        },
        (error) => lzNotifyErrorMessageFromResult(error.message),
      )
    } else {
      setIsLoading(false)
    }
  }


  const changeValues = (key, val) => {
    let record = { ...model }

    if (key === 'branch_id') {
      record.branch_id = val.value
      record.branch = { name: val.label }

      reloadUsers(val.value)
      reloadWarehouses(val.value)
    }

    if (key === 'user_id') {
      record.user_id = val.value
      record.user = { name: val.label }
    }

    if (key === 'warehouse_id') {
      record.warehouse_id = val.value
      record.warehouse = { name: val.label }
    }

    setModel(record)
  }

  const save = () => {
    setIsDisabled(true)

    wtApiCall(
      'warehouse_permissions' + (editId > 0 ? '/' + editId : ''),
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
        if (error.errors) setErrors(error.errors)
      },
    )
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) return Loading

  const { branch, branch_id, user, user_id, warehouse, warehouse_id } = model

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Warehouse Permission
            </CCardTitle>
          </CCardHeader>

          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={onClose}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>

            <br /><br />

            <CForm>
              <CRow>
                <CCol md={4}>
                  <label>Branch *</label>
                  <WidgetBranchSelector
                    branches={branches}
                    value={branch_id}
                    displayValue={branch?.name}
                    onChange={(v) => changeValues('branch_id', v)}
                    reloadDropdownData={reloadBranches}
                    viewOnly={viewOnly}
                  />
                  {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                </CCol>

                <CCol md={4}>
                  <label>User *</label>
                  <WidgetUserSelector
                    users={users}
                    value={user_id}
                    displayValue={user?.name}
                    placeholder={branch_id ? 'Select User' : 'Select Branch First'}
                    onChange={(v) => changeValues('user_id', v)}
                    reloadDropdownData={reloadUsers}
                    viewOnly={viewOnly}
                  />
                  {errors.user_id && <ErrorMessage messages={errors.user_id} />}
                </CCol>

                <CCol md={4}>
                  <label>Warehouse *</label>
                  <WidgetWarehouseSelector
                    warehouses={warehouses}
                    value={warehouse_id}
                    displayValue={warehouse?.name}
                    onChange={(v) => changeValues('warehouse_id', v)}
                    reloadDropdownData={reloadWarehouses}
                    viewOnly={viewOnly}
                  />
                  {errors.warehouse_id && (
                    <ErrorMessage messages={errors.warehouse_id} />
                  )}
                </CCol>
              </CRow>

              <br />

              <CButton
                color="secondary"
                className="text-white"
                onClick={onClose}
                style={{ float: 'right', marginLeft: '1%' }}
              >
                Close
              </CButton>

              {!viewOnly && (
                <CButton
                  color="primary"
                  onClick={save}
                  disabled={isDisabled}
                  style={{ float: 'right' }}
                >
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
