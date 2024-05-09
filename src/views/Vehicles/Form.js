import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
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

export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [VehicleNo, setVehicleNo] = useState('')
  const [Make, setMake] = useState('')
  const [Model, setModel] = useState('')
  const [MeterReading, setMeterReading] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'vehicles' + (editId > 0 ? '/' + editId : ''),
      {
        vehicle_no: VehicleNo,
        make: Make,
        model: Model,
        meter_reading: MeterReading,
      },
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
        'vehicles/' + editId,
        {},
        'get',
        (response) => {
          setVehicleNo(response.data.vehicle_no)
          setMake(response.data.make)
          setModel(response.data.model)
          setMeterReading(response.data.meter_reading)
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

  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Vehicle</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Vehicle No</label>
                    <CFormInput
                      placeholder="Enter Vehicle No"
                      value={VehicleNo}
                      onChange={(ev) => setVehicleNo(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.vehicle_no ? 'is-invalid' : ''}
                    />
                    {errors.vehicle_no && <ErrorMessage messages={errors.vehicle_no} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Make</label>
                    <CFormInput
                      placeholder="Enter Make"
                      value={Make}
                      onChange={(ev) => setMake(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.make ? 'is-invalid' : ''}
                    />
                    {errors.make && <ErrorMessage messages={errors.make} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Model</label>
                    <CFormInput
                      placeholder="Enter Model"
                      value={Model}
                      onChange={(ev) => setModel(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.model ? 'is-invalid' : ''}
                    />
                    {errors.model && <ErrorMessage messages={errors.model} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Meter Reading</label>
                    <CFormInput
                      placeholder="Enter Meter Reading"
                      type="number"
                      value={MeterReading}
                      onChange={(ev) => setMeterReading(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.meter_reading ? 'is-invalid' : ''}
                    />
                    {errors.meter_reading && <ErrorMessage messages={errors.meter_reading} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              {!viewOnly && (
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
