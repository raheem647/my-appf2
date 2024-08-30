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
import { cilPrint } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [beneficiaryNameX, setBeneficiaryNameX] = useState('')
  const [beneficiaryNameY, setBeneficiaryNameY] = useState('')
  const [chequeDateX, setChequeDateX] = useState('')
  const [chequeDateY, setChequeDateY] = useState('')
  const [amountInWordX, setAmountInWordX] = useState('')
  const [amountInWordY, setAmountInWordY] = useState('')
  const [amountX, setAmountX] = useState('')
  const [amountY, setAmountY] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'banks' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        beneficiary_name_x: beneficiaryNameX,
        beneficiary_name_y: beneficiaryNameY,
        cheque_date_x: chequeDateX,
        cheque_date_y: chequeDateY,
        amount_in_word_x: amountInWordX,
        amount_in_word_y: amountInWordY,
        amount_x: amountX,
        amount_y: amountY,
      },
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
  const PrintCheque = () => {

      const SetPdfData = {
        beneficiaryName:'Muhammad Salih',
        amount:20000,
        chequeDate:'2024-08-30',
        beneficiary_name_x:beneficiaryNameX,
        beneficiary_name_y:beneficiaryNameY,
        cheque_date_x:chequeDateX,
        cheque_date_y:chequeDateY,
        amount_in_word_x:amountInWordX,
        amount_in_word_y:amountInWordY,
        amount_x:amountX,
        amount_y:amountY
    };
    ChequePrintPDF(SetPdfData);

    } 

  

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'banks/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setBeneficiaryNameX(response.data.beneficiary_name_x)
          setBeneficiaryNameY(response.data.beneficiary_name_y)
          setChequeDateX(response.data.cheque_date_x)
          setChequeDateY(response.data.cheque_date_y)
          setAmountInWordX(response.data.amount_in_word_x)
          setAmountInWordY(response.data.amount_in_word_y)
          setAmountX(response.data.amount_x)
          setAmountY(response.data.amount_y)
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
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Bank
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <CButton 
            className="btn-sm" style={{float:'right'}} 
            color="primary" 
            shape="rounded-pill"
            onClick={() => PrintCheque()}
            title="Preview"
            >
                   <CIcon icon={cilPrint } />
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
         
  
                <CCol md={3}>
                  <div className="form-group">
                    <label>Beneficiary Name X-Axis</label>
                    <CFormInput
                      placeholder="Enter X-Axis position"
                      value={beneficiaryNameX}
                      onChange={(ev) => setBeneficiaryNameX(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.beneficiary_name_x ? 'is-invalid' : ''}
                    />
                    {errors.beneficiary_name_x && <ErrorMessage messages={errors.beneficiary_name_x} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Beneficiary Name Y-Axis</label>
                    <CFormInput
                      placeholder="Enter Y-Axis position"
                      value={beneficiaryNameY}
                      onChange={(ev) => setBeneficiaryNameY(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.beneficiary_name_y ? 'is-invalid' : ''}
                    />
                    {errors.beneficiary_name_y && <ErrorMessage messages={errors.beneficiary_name_y} />}
                  </div>
                </CCol>
             
  
         
                <CCol md={3}>
                  <div className="form-group">
                    <label>Cheque Date X-Axis</label>
                    <CFormInput
                      placeholder="Enter X-Axis position"
                      value={chequeDateX}
                      onChange={(ev) => setChequeDateX(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.cheque_date_x ? 'is-invalid' : ''}
                    />
                    {errors.cheque_date_x && <ErrorMessage messages={errors.cheque_date_x} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Cheque Date Y-Axis</label>
                    <CFormInput
                      placeholder="Enter Y-Axis position"
                      value={chequeDateY}
                      onChange={(ev) => setChequeDateY(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.cheque_date_y ? 'is-invalid' : ''}
                    />
                    {errors.cheque_date_y && <ErrorMessage messages={errors.cheque_date_y} />}
                  </div>
                </CCol>
              
                <CCol md={3}>
                  <div className="form-group">
                    <label>Amount in Words X-Axis</label>
                    <CFormInput
                      placeholder="Enter X-Axis position"
                      value={amountInWordX}
                      onChange={(ev) => setAmountInWordX(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.amount_in_word_x ? 'is-invalid' : ''}
                    />
                    {errors.amount_in_word_x && <ErrorMessage messages={errors.amount_in_word_x} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Amount in Words Y-Axis</label>
                    <CFormInput
                      placeholder="Enter Y-Axis position"
                      value={amountInWordY}
                      onChange={(ev) => setAmountInWordY(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.amount_in_word_y ? 'is-invalid' : ''}
                    />
                    {errors.amount_in_word_y && <ErrorMessage messages={errors.amount_in_word_y} />}
                  </div>
                </CCol>
              
                <CCol md={3}>
                  <div className="form-group">
                    <label>Amount X-Axis</label>
                    <CFormInput
                      placeholder="Enter X-Axis position"
                      value={amountX}
                      onChange={(ev) => setAmountX(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.amount_x ? 'is-invalid' : ''}
                    />
                    {errors.amount_x && <ErrorMessage messages={errors.amount_x} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Amount Y-Axis</label>
                    <CFormInput
                      placeholder="Enter Y-Axis position"
                      value={amountY}
                      onChange={(ev) => setAmountY(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.amount_y ? 'is-invalid' : ''}
                    />
                    {errors.amount_y && <ErrorMessage messages={errors.amount_y} />}
                  </div>
                </CCol>
              </CRow>
  
              <br />
              {!props.viewOnly && (
                <CButton color="primary" style={{float:'right'}} onClick={save} disabled={isDisabled}>
                  {isDisabled ? <i className="fa fa-spinner fa-spin"></i> : <i className="fa fa-check"></i>} Save
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}  
