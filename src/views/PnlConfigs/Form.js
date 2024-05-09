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
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetGlAccountComponent from 'src/widgets/Components/WidgetGlAccountComponent'
import { TYPE_GROUP, TYPE_TOTAL, TYPE_NAMES } from 'src/models/pnlConfig'
import DetailModal from './DetailModal'
import CIcon from '@coreui/icons-react'
import { cibCplusplus, cilPlus, cilTrash } from '@coreui/icons'


export default function Form(props) {
  const {
    onClose,
    editId,
    viewOnly,
    accounts,
    reloadAccounts,
  } = props

  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [model, setModel] = useState({
    name: '',
    pnl_config_details: []
  })

  const [showDetailModal, setShowDetailModal] = useState(false)
  const [detailModalIndex, setDetailModalIndex] = useState(-1)

  const [errors, setErrors] = useState([])


  const changeValues = (key, val) => {
    let record = { ...model }
    record[key] = val
    setModel(record)
  }

  const changeDetailValues = (key, index, val) => {

    let record = { ...model }
    record.pnl_config_details[index][key] = val
    setModel(record)

  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'pnl_configs' + (editId > 0 ? '/' + editId : ''),
      {
        model: JSON.stringify(model),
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
        'pnl_configs/' + editId,
        {},
        'get',
        (response) => {
          const data = response.data;
          setModel(data)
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

  const HandleAddClick = (type) => {

    // Create a copy of pnl_config_details array
    const pnlConfigDetail = { type: type, name: '', pnl_config_detail_accounts: [] }

    setModel(prevState => ({
      ...prevState,
      pnl_config_details: [...prevState.pnl_config_details, pnlConfigDetail]
    }));
  }

  const HandleAddDetail = (index) => {
    setShowDetailModal(true)
    setDetailModalIndex(index);
  }


  const closeModal = (simpleClose = false) => {
    setShowDetailModal(false)
    setDetailModalIndex(-1);
  }



  const DeleteDetail = (index) => {

    const record = { ...model };

    //check if detail accounts are there than restrict to delete
    if (record.pnl_config_details[index].pnl_config_detail_accounts !== '' && record.pnl_config_details[index].pnl_config_detail_accounts !== null) {
      if (record.pnl_config_details[index].pnl_config_detail_accounts.length > 0) {
        lzNotifyErrorMessageFromResult("Details found in this row! Please delete them first!");
        return;
      }
    }
    //remove row
    record.pnl_config_details.splice(index, 1);

    setModel(record);

  }

  useEffect(() => {
    getData()
  }, [])


  if (isLoading) {
    return Loading
  }


  return (
    <>
      {showDetailModal && (
        <DetailModal
          visible={showDetailModal}
          onClose={(value) => closeModal(value)}
          accounts={accounts}
          reloadAccounts={reloadAccounts}
          model={model}
          setModel={setModel}
          viewOnly={viewOnly}
          detailModalIndex={detailModalIndex}
        />
      )}

      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">
                {editId ? 'Edit' : 'Add New'} Pnl Cofig
              </CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                Back
              </CButton>
              <CForm>
                <CRow>

                  <CCol md={3}>
                    <div className="form-group">
                      <label>Name</label>
                      <CFormInput
                        placeholder="Enter Pnl Config Name"
                        type='text'
                        value={model.name}
                        onChange={(ev) => changeValues('name', ev.target.value)}
                        disabled={viewOnly}
                        className={errors.name ? 'is-invalid' : ''}
                      />
                      {errors.name && <ErrorMessage messages={errors.name} />}
                    </div>
                  </CCol>

                  <CCol md={3} style={{ textAlign: "right" }}>
                    <CButton
                      color="success"
                      className="text-white btn-sm"
                      style={{ marginTop: 42, marginRight: 10 }}
                      onClick={() => HandleAddClick(TYPE_GROUP)}
                      disabled={viewOnly}
                    >
                      Add Group
                    </CButton>

                    <CButton
                      color="success"
                      className="text-white btn-sm"
                      style={{ marginTop: 42 }}
                      onClick={() => HandleAddClick(TYPE_TOTAL)}
                      disabled={viewOnly}
                    >
                      Add Total
                    </CButton>
                  </CCol>
                  <CCol md={6}></CCol>
                </CRow>
                <hr />

                {model.pnl_config_details.length > 0 && (
                  <CTable style={{ width: "50%" }}>
                    <CTableHead>
                      <CTableRow>
                        <CTableHeaderCell style={{ width: '10%' }}>S#</CTableHeaderCell>
                        <CTableHeaderCell style={{ width: '70%' }}>Group Name</CTableHeaderCell>
                        <CTableHeaderCell style={{ width: '20%' }}></CTableHeaderCell>
                      </CTableRow>
                    </CTableHead>

                    <CTableBody>
                      {model.pnl_config_details.map((pnlConfigDetail, i) => {
                        return (
                          <>
                            <CTableRow key={"pnl-" + i}>
                              <CTableDataCell>{(i + 1)}</CTableDataCell>
                              <CTableDataCell>
                                <CFormInput
                                  placeholder={"Enter " + TYPE_NAMES[pnlConfigDetail.type] + " Name"}
                                  size='sm'
                                  type='text'
                                  value={pnlConfigDetail.name}
                                  onChange={(ev) => changeDetailValues('name', i, ev.target.value)}
                                  disabled={viewOnly}
                                />
                              </CTableDataCell>
                              <CTableDataCell>
                                {(+pnlConfigDetail.id > 0) &&
                                  <CButton
                                    disabled={viewOnly}
                                    shape="rounded-pill"
                                    color="success"
                                    className="text-white btn-sm"
                                    onClick={() => HandleAddDetail(i)}
                                    style={{}}
                                    title={(pnlConfigDetail.type === TYPE_GROUP) ? "Add Accounts" : "Add Groups"}
                                  >
                                    <CIcon icon={cilPlus} />
                                  </CButton>
                                }

                                <CButton
                                  disabled={viewOnly}
                                  color="danger"
                                  className="text-white btn-sm"
                                  onClick={() => DeleteDetail(i)}
                                  style={{}}
                                  title={(pnlConfigDetail.type === TYPE_GROUP) ? "Delete Group" : "Delete Total"}
                                >
                                  <CIcon icon={cilTrash} />
                                </CButton>

                              </CTableDataCell>
                            </CTableRow>
                          </>
                        )
                      })}
                    </CTableBody>

                  </CTable>
                )}

                <br />
                {!viewOnly && (
                  <CButton color="primary" onClick={() => save()} disabled={isDisabled} style={{}}>
                    Submit
                  </CButton>

                )}
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
