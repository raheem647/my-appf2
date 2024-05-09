import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { StatusOptions } from 'src/helpers/commons/dropdownOptions'

export default function StatusModal({ visible, onClose, editId, }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const Base = new BaseListing()
  const [Status, setStatus] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      '/cash_accounts' + (editId > 0 ? '/' + editId : ''),
      {
        status: Status,
        action:'edit-status'
      },
      'put',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose(false)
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


    // setIsLoading(true)
    wtApiCall(
      `/cash_accounts/${editId ? editId : 0}`,
      {},
      'get',
      (response) => {
        const { data } = response
        console.log(data)
        setStatus(data.status)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )

  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Cash Account Status</CModalTitle>
          <CCloseButton white onClick={() => onClose(true)} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Status</label>
            <WidgetSelector
              options={StatusOptions}
              placeHolder={'Please Select'}
              selectedValue={Status}
              onChange={(values) => setStatus(values.value)}
            />
            {errors.status && <ErrorMessage messages={errors.status} />}
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" disabled={isDisabled} onClick={() => save()}>
            Save
          </CButton>
          <CButton color="secondary" onClick={() => onClose(true)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
