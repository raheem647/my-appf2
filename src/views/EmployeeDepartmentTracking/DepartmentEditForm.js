import { Form, Input } from 'antd'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function DepartmentEditForm({ visible, onClose, employeeId, branchId }) {
  const [departments, setDepartments] = useState([])
  const [departmentId, setDepartmentId] = useState(0)
  const [DepartmentName, setDepartmentName] = useState('')
  const [effective_date, setEffectiveDate] = useState('')
  const [remarks, setRemarks] = useState('')
  const [errors, setErrors] = useState([])

  const getDepartments = (branchId) => {
    if (branchId !== 0) {
      wtApiCall(
        'dropdown',
        {
          dropdown_names: 'departments',
          branch_id: branchId,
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
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
  }
  const save = () => {
    wtApiCall(
      'edit_department/' + employeeId,
      {
        department_id: departmentId,
        effective_date: effective_date,
        remarks: remarks,
      },
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  useEffect(() => {
    getDepartments(branchId)
  }, [])
  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Edit Department</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <Form>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Department:</label>
              <WidgetDepartmentSelector
                departments={departments}
                displayValue={DepartmentName}
                value={departmentId}
                placeholder="Select Department"
                onChange={(values) => changeValues('department_id', values)}
                reloadDropdownData={() => getDepartments(branchId)}
              />
              {errors.department_id && <ErrorMessage messages={errors.department_id} />}
            </div>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Effective Date:</label>
              <WidgetDatePicker
                value={effective_date}
                setDate={setEffectiveDate}
                placeholder="Select Effective Date"
                className={errors.effective_date ? 'is-invalid' : ''}
              />
              {errors.effective_date && <ErrorMessage messages={errors.effective_date} />}
            </div>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Remarks:</label>
              <Input.TextArea
                placeholder="Enter Remarks"
                value={remarks}
                onChange={(ev) => setRemarks(ev.target.value)}
                className={errors.remarks ? 'is-invalid' : ''}
              />
              {errors.remarks && <ErrorMessage messages={errors.remarks} />}
            </div>
          </Form>
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" onClick={() => save()}>
            Save
          </CButton>
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
