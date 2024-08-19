import {
  CButton,
  CCard,
  CCardBody,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetBankSelector from 'src/widgets/Selectors/WidgetBankSelector'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { useParams } from 'react-router-dom'
export default function Form({ visible, onClose,banks,reloadBanks, employeeId, editId, viewOnly }) {

  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [BankId, setBankId] = useState(0)
  const [BankName, setBankName] = useState('')
  const [formData, setFromData] = useState({
    bank_name: '',
    bank_id:0,
    branch: '',
    title: '',
    account: '',
    employee_id: employeeId,
  })
  const params = useParams()
  const [errors, setErrors] = useState([])
  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_bank_accounts' + (editId > 0 ? '/' + editId : ''),
      formData,
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'employee_bank_accounts/' + editId,
        {},
        'get',
        (response) => {
          setFromData(response.data)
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
    getData()
  }, [])

  const changeValues = (key, val) => {
    let temp = { ...formData }
    if(key=='bank_id')
    {
      temp.bank_id=val.value
      temp.bank_name=val.label
    }
    else
    {
      temp[key] = val
    }
    setFromData(temp)
  }

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Employee Bank Account</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <input
              type="hidden"
              className="form-control"
              onChange={(ev) => changeValues('employee_id', ev.target.employeeId)}
              value={formData.id}
            />
          </div>
          <div className="form-group">
          <CInputGroup >
                    <label style={{ fontWeight: 'bold', }}>Bank Name: *</label>
                    <WidgetBankSelector
                      banks={banks}
                      displayValue={formData.bank_name}
                      value={formData.bank_id}
                      placeholder="Select Bank"
                      onChange={(values) => changeValues('bank_id',values)}
                      reloadDropdownData={() => reloadBanks()}
                      viewOnly={viewOnly}
                    />
                    {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                  </CInputGroup>
          </div>
          <div className="form-group">
            <label>Branch</label>
            <input
              className="form-control"
              onChange={(ev) => changeValues('branch', ev.target.value)}
              value={formData.branch}
              readOnly={viewOnly}
            />
          </div>
          <div className="form-group">
            <label>Bank Title</label>
            <input
              className="form-control"
              onChange={(ev) => changeValues('title', ev.target.value)}
              value={formData.title}
              readOnly={viewOnly}
            />
          </div>
          <div className="form-group">
            <label>Account #</label>
            <input
              className="form-control"
              onChange={(ev) => changeValues('account', ev.target.value)}
              value={formData.account}
              readOnly={viewOnly}
            />
          </div>
        </CModalBody>
        <CModalFooter>
          {!viewOnly && (
            <CButton color="primary" onClick={() => save()}>
              Save
            </CButton>
          )}
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
