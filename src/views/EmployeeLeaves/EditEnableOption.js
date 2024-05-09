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
import { EnableOptions } from 'src/helpers/commons/dropdownOptions'

export default function EditEnableOption({ visible, onClose, editId }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const Base = new BaseListing()
  const [IsEnabled, setIsEnabled] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      '/employee_leave_status' + (editId > 0 ? '/' + editId : ''),
      {
        is_enabled: IsEnabled,
        action: 'edit-status',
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
      `/employee_leaves/${editId ? editId : 0}`,
      {},
      'get',
      (response) => {
        const { data } = response
        console.log(data)
        setIsEnabled(data.is_enabled)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  useEffect(() => {
    // getData()
  }, [])

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Edit Enabled Option</CModalTitle>
          <CCloseButton white onClick={() => onClose(true)} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Enable</label>
            <WidgetSelector
              options={EnableOptions}
              placeHolder={'Please Select'}
              selectedValue={IsEnabled}
              onChange={(values) => setIsEnabled(values.value)}
            />
            {errors.is_enabled && <ErrorMessage messages={errors.is_enabled} />}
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
