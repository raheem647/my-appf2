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
  CInputGroup,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableFoot,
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
import WidgetBranchSelector from './../../widgets/Selectors/WidgetBranchSelector'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilTrash } from '@coreui/icons'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function Form(props) {
  const {
    onClose,
    editId,
    branches,
    viewOnly,
    accounts,
    reloadAccounts,
    reloadBranches,
    projects,
    reloadProjects,
  } = props

  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [ProjectId, setProjectId] = useState(0)
  const [ProjectName, setProjectName] = useState('')
  const [DocumentDate, setDocumentDate] = useState('')
  const [totalDebit, setTotalDebit] = useState(0)
  const [totalCredit, setTotalCredit] = useState(0)

  const [journalentryDetails, setJournalEntryDetails] = useState([
    { credit: '', debit: '', memo: '' },
  ])

  const HandleInputChange = (e, index) => {
    const { name, value } = e.target
    const list = [...journalentryDetails]
    list[index][name] = value
    setJournalEntryDetails(list)

    if (name === 'credit') {
      handleCredit()
    }
    if (name === 'debit') {
      handleDebit()
    }
  }

  const HandleAccountChange = (value, index) => {
    const list = [...journalentryDetails]
    list[index]['account_id'] = value
    setJournalEntryDetails(list)
  }

  const HandleRemove = (index) => {
    const list = [...journalentryDetails]
    list.splice(index, 1)
    setJournalEntryDetails(list)
  }

  const HandleAddClick = () => {
    setJournalEntryDetails([...journalentryDetails, { credit: '', debit: '', memo: '' }])
  }

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'project_id') {
      setProjectId(val.value)
      setProjectName(val.label)
    }
  }

  const handleCredit = (creditValue = 0) => {
    var total = creditValue
    for (var i = 0; i < journalentryDetails.length; i++) {
      let value = parseInt(journalentryDetails[i].credit)
        ? parseInt(journalentryDetails[i].credit)
        : 0
      total = parseInt(total) + value
    }
    setTotalCredit(total)
  }

  const handleDebit = () => {
    let total = 0
    for (var i = 0; i < journalentryDetails.length; i++) {
      let value = parseInt(journalentryDetails[i].debit)
        ? parseInt(journalentryDetails[i].debit)
        : 0
      total = total + value
    }

    setTotalDebit(total)
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'journal_entries' + (editId > 0 ? '/' + editId : ''),
      {
        branch_id: BranchId,
        project_id: ProjectId,
        document_date: DocumentDate,
        journal_entry_details: journalentryDetails,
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

  const approve = () => {
    setIsDisabled(true)
    wtApiCall(
      'journal_entries' + (editId > 0 ? '/' + editId : ''),
      {
        branch_id: BranchId,
        project_id: ProjectId,
        document_date: DocumentDate,
        journal_entry_details: journalentryDetails,
        action: 'action',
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
        'journal_entries/' + editId,
        {},
        'get',
        (response) => {
          setBranchId(response.data.branch_id)
          setBranchName(response.data.BranchName)
          setProjectId(response.data.project_id)
          setProjectName(response.data.ProjectName)
          setDocumentDate(response.data.document_date)
          setJournalEntryDetails(response.data.journal_entry_details)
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
              {editId ? 'Edit' : 'Add New'} Journal Entry
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              Back
            </CButton>
            {editId ? (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => approve()}
              >
                Approve
              </CButton>
            ) : (
              ''
            )}
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Company Branch</label>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={BranchName}
                      value={BranchId}
                      placeholder="Select Company Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() => reloadBranches()}
                      viewOnly={viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Project</label>
                    <WidgetProjectSelector
                      projects={projects}
                      displayValue={ProjectName}
                      value={ProjectId}
                      placeholder="Select Project"
                      onChange={(values) => changeValues('project_id', values)}
                      reloadDropdownData={() => reloadProjects()}
                      viewOnly={viewOnly}
                    />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Document Date</label>
                    <WidgetDatePicker
                      value={DocumentDate}
                      setDate={setDocumentDate}
                      placeholder="Select Document Date"
                      className={errors.document_date ? 'is-invalid' : ''}
                    />
                    {errors.document_date && <ErrorMessage messages={errors.document_date} />}
                  </div>
                </CCol>
              </CRow>
              <hr />
              <CRow>
                <CCol>
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={HandleAddClick}
                  >
                    {' '}
                    <CIcon icon={cilPlus} />
                    Add More
                  </CButton>
                </CCol>
                <br />
                <br />
              </CRow>
              <CTable>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Account</CTableHeaderCell>
                    <CTableHeaderCell>Debit</CTableHeaderCell>
                    <CTableHeaderCell>Credit</CTableHeaderCell>
                    <CTableHeaderCell>Memo</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>

                <CTableBody>
                  {journalentryDetails.map((val, i) => {
                    return (
                      <>
                        <CTableRow>
                          <CTableDataCell>
                            <WidgetAccountsSelector
                              onChange={(value) => HandleAccountChange(value, i)}
                              data={accounts}
                              value={val.account_id}
                              viewOnly={viewOnly}
                              reloadDropdownData={() => reloadAccounts()}
                            />
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              placeholder="Enter Debit"
                              name="debit"
                              value={val.debit}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.debit ? 'is-invalid' : ''}
                            />
                            {errors.debit && <ErrorMessage messages={errors.debit} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              placeholder="Enter Credit"
                              name="credit"
                              value={val.credit}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.credit ? 'is-invalid' : ''}
                            />
                            {errors.credit && <ErrorMessage messages={errors.credit} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormTextarea
                              placeholder="Enter Memo"
                              name="memo"
                              value={val.memo}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.memo ? 'is-invalid' : ''}
                            />
                            {errors.memo && <ErrorMessage messages={errors.memo} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            {journalentryDetails.length !== 1 && (
                              <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => HandleRemove(i)}
                              >
                                <CIcon icon={cilTrash} />
                              </CButton>
                            )}
                          </CTableDataCell>
                        </CTableRow>
                      </>
                    )
                  })}
                </CTableBody>
                <CTableFoot>
                  <CTableRow>
                    <th style={{ color: '#046ecc', textAlign: 'center' }} colSpan={1}>
                      Total
                    </th>
                    <th style={{ textAlign: 'center' }}>{totalDebit}</th>
                    <th style={{ textAlign: 'center' }}>{totalCredit}</th>
                    <th></th>
                    <th></th>
                  </CTableRow>
                </CTableFoot>
              </CTable>
              <br />
              {!viewOnly && totalCredit === totalDebit && (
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
