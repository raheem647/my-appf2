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
import { Switch } from 'antd'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import {
  PURCHASE_ORDER_CURRENCY_SYMBOL,
  PURCHASE_ORDER_STATUS_APPROVED,
  PURCHASE_ORDER_STATUS_CANCELLED,
  PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_STATUS_JUST_PLACED,
  PURCHASE_ORDER_STATUS_NAME,
  PurchaseOrderModel,
} from 'src/models/purchase_order'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import BaseListing from 'src/BaseListings'
import PODetails from './PODetails.js'
import { PurchaseOrderDetailModel } from 'src/models/purchase_order_detail'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import WidgetInternalRequisitionSelector from 'src/widgets/Selectors/WidgetInternalRequisitionSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'
import PurchaseOrderAttachments from '../PurchaseOrderAttachments/PurchaseOrderAttachments'
import PurchaseOrderAdvancePayment from '../PurchaseOrderAdvancePayment/PurchaseOrderAdvancePayment'
import ItemQuotations from '../ItemQuotations/ItemQuotations'
import PurchaseOrderGRN from '../GoodsReceivedNote/GoodsReceivedNote'
import POTabs from 'src/widgets/tabs/POTabs'

const CURRENT_TAB_DETAILS = 1
const CURRENT_TAB_ATTACHMENTS = 2
const CURRENT_TAB_ATTACHMENTS2 = 3
const CURRENT_TAB_ADVANCE_PAYMENT = 4
const CURRENT_TAB_QUOTATIONS = 5
const CURRENT_TAB_GRN = 6

export default function Form(props) {
  const Base = new BaseListing('sale_orders')
  const {
    onClose,
    editId,
    viewOnly,
    branches,
    reloadBranches,
    InternalRequisition,
    reloadInternalRequisition,
    customers,
    reloadCustomers,
    projects,
    reloadProjects,
    handleStatus,
  } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(PurchaseOrderModel)
  const [errors, setErrors] = useState([])
  const [taxHeads, setTaxHeads] = useState([])
  const [iRs, setIRs] = useState([])
  const [currentTab, setCurrentTab] = useState(CURRENT_TAB_DETAILS)
  const [selectedRows, setSelectedRows] = useState([])
  const [attachmentsModel, setAttachmentsModel] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const save = () => {
    const formData = new FormData()
    formData.append('model', JSON.stringify(model))
    const attachement = [...model.attachements]
    attachement.map((item) => formData.append('attachments[]', item))

    setIsDisabled(true)
    wtApiCall(
      'purchase_order' + (editId > 0 ? '/update/' + editId : ''),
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
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'purchase_order/' + editId,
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
    } else if (key === 'branch_id') {
      record.branch_id = val.value
      record.branch.name = val.label
      record.ir_id = null
      record.internal_requisition.code = null
      record.party_id = null
      record.party.name = ''
      record.project_id = null
      record.po_date = ''
      record.contact_person = ''
      record.expected_receive_date = ''
      record.terms_and_condition = ''
      record.purchase_order_details = []
      record.attachements = []

      if (val.value !== 0) {
        Base.dropdownData('tax_heads', { branch_id: val.value }, [setTaxHeads], 1)
        Base.dropdownData('internal_requisition', { branch_id: val.value }, [setIRs], 1)
      } else {
        setTaxHeads([])
        setIRs([])
      }
    } else if (key === 'party_id') {
      record.party_id = val
      if (val !== null || val !== 0) {
        customers.map((item) => {
          if (item.value === val) {
            record.contact_person = item.contact_person
          }
        })
      } else {
        record.contact_person = ''
      }
    } else if (key === 'internal_requisition') {
      record.ir_id = val.value
      record.internal_requisition.code = val.label

      if (val.value === 0) {
        record.purchase_order_details = []
        record.project = { name: '' }
        record.project_id = null
      }
      if (val.value !== 0) {
        wtApiCall(
          'internal_requisition/' + val.value,
          {},
          'get',
          (response) => {
            const record = { ...model }
            ;(record.purchase_order_details = [...response.data.internal_requisition_details]),
              (record.project = response.data.project)
            record.project_id = response.data.project_id
            // record.ir_id = val.value
            setModel((prev) => ({
              ...prev,
              project: record.project,
              project_id: record.project_id,
              purchase_order_details: record.purchase_order_details,
            }))
            setIsLoading(false)
          },
          (error) => {
            lzNotifyErrorMessageFromResult(error.message)
          },
        )
      } else {
        setIsLoading(false)
      }
    } else if (key === 'attachements') {
      let attachement = [...record.attachements]
      attachement = val
      record['attachements'] = attachement
    } else if (key === 'po_date') {
      record.po_date = val
      record.expected_receive_date = ''
    } else {
      record[key] = val
    }
    setModel(record)
  }

  const attachmentsColumns = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      sorter: true,
      sortDirection: ['ascend', 'descend'],
    },
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sorter: true,
      sortDirection: ['ascend', 'descend'],
    },
    {
      key: 'file_path',
      title: 'Preview',
      render: (record) => {
        return <a href={record.file_preview_path}>{record.file_preview_path}</a>
      },
      sorter: false,
      sortDirection: ['ascend', 'descend'],
    },
  ]

  const handleAttachments = () => {
    setIsVisible(true)
    setAttachmentsModel(true)
  }

  const closeModal = () => {
    setIsVisible(false)
    // setModel('')
    setAttachmentsModel(false)
  }

  const addItem = () => {
    let record = { ...model }
    const detail = { ...PurchaseOrderDetailModel } // generating the sale order model
    const purchase_order_detail = [...record.purchase_order_details]
    purchase_order_detail.push(detail)
    record.purchase_order_details = purchase_order_detail
    setModel(record)
  }

  const deleteItem = (index) => {
    let record = { ...model }
    record.purchase_order_details.splice(index, 1)
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.purchase_order_details]

    record.map((list) => {
      // value={val.discount_amount ? wtRoundValue(val.discount_amount, 2) : 0}

      totalItems += parseFloat(list.total_price ? list.total_price : 0)
      totalDiscount += parseFloat(list.discount_amount ? list.discount_amount : 0)
      totalTax += parseFloat(list.tax_amount ? list.tax_amount : 0)
      grandTotal += parseFloat(list.net_total ? list.net_total : 0)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">
          {wtFormatRoundedValue(totalItems, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(totalDiscount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(totalTax, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(grandTotal, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </label>
      </div>
    )
  }

  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const {
    code,
    branch,
    ir_id,
    internal_requisition,
    branch_id,
    party,
    party_id,
    project,
    project_id,
    po_date,
    expected_receive_date,
    terms_and_condition,
    status,
    contact_person,
    purchase_order_details,
    attachements,
  } = model
  return (
    <CRow>
      <CCol md={12}>
        {viewOnly ? (
          <>
            <POTabs tab_id={1} viewId={editId} item={model} />
          </>
        ) : null}
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Purchase Order
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>

            {editId > 0 &&
              status === PURCHASE_ORDER_STATUS_JUST_PLACED &&
              status !== PURCHASE_ORDER_STATUS_CANCELLED &&
              Base.hasRights('Approve Purchase Order') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  style={{ float: 'right' }}
                  onClick={() => handleStatus(PURCHASE_ORDER_STATUS_APPROVED, editId)}
                >
                  Approve
                </CButton>
              )}
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>PO No. *</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={code}
                      onChange={(ev) => changeValues('code', ev.target.value)}
                      disabled
                      className={errors.code ? 'is-invalid' : ''}
                    />
                    {errors.code && <ErrorMessage messages={errors.code} />}
                  </div>
                </CCol>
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
                    <label>IR *</label>
                    <WidgetInternalRequisitionSelector
                      InternalRequisition={iRs}
                      onChange={(values) => changeValues('internal_requisition', values)}
                      displayValue={internal_requisition ? internal_requisition.code : ''}
                      // reloadDropdownData={() => reloadInternalRequisition}
                      reloadDropdownData={() =>
                        Base.dropdownData(
                          'internal_requisition',
                          { branch_id: branch_id },
                          [setIRs],
                          1,
                        )
                      }
                      viewOnly={viewOnly}
                      value={ir_id}
                    />
                    {errors.ir_id && <ErrorMessage messages={errors.ir_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project *</label>
                    <WidgetProjectSelector
                      onChange={(value) => changeValues('project_id', value)}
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
                    <label>Vender/Customer *</label>
                    <WidgetCustomerSelector
                      onChange={(value) => changeValues('party_id', value)}
                      customers={customers}
                      displayValue={party ? party.name : ''}
                      value={party_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadCustomers()}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Contact Person *</label>
                    <CFormInput
                      placeholder="Enter POC"
                      value={contact_person}
                      onChange={(ev) => changeValues('contact_person', ev.target.value)}
                      className={errors.contact_person ? 'is-invalid' : ''}
                    />
                    {errors.contact_person && <ErrorMessage messages={errors.contact_person} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>PO Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter PO Date"
                      value={po_date}
                      setDate={(value) => changeValues('po_date', value)}
                      className={errors.po_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) => current && current > dayjs()}
                    />
                    {errors.po_date && <ErrorMessage messages={errors.po_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Expected Receive Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter Receive Date"
                      value={expected_receive_date}
                      setDate={(value) => changeValues('expected_receive_date', value)}
                      className={errors.expected_receive_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) => current && current < dayjs(po_date, 'YYYY-MM-DD')}
                    />
                    {errors.expected_receive_date && (
                      <ErrorMessage messages={errors.expected_receive_date} />
                    )}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={PURCHASE_ORDER_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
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
                <CNavItem>
                  <CNavLink
                    href="#"
                    onClick={() => setCurrentTab(CURRENT_TAB_QUOTATIONS)}
                    active={currentTab === CURRENT_TAB_QUOTATIONS}
                  >
                    Quotations
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink
                    href="#"
                    onClick={() => setCurrentTab(CURRENT_TAB_GRN)}
                    active={currentTab === CURRENT_TAB_GRN}
                  >
                    PO GRN
                  </CNavLink>
                </CNavItem>
                {editId == 0 && (
                  <CNavItem>
                    <CNavLink
                      href="#"
                      onClick={() => setCurrentTab(CURRENT_TAB_ATTACHMENTS)}
                      active={currentTab === CURRENT_TAB_ATTACHMENTS}
                    >
                      Attachements
                    </CNavLink>
                  </CNavItem>
                )}
                {editId > 0 && (
                  <>
                    <CNavItem>
                      <CNavLink
                        href="#"
                        onClick={() => setCurrentTab(CURRENT_TAB_ATTACHMENTS2)}
                        active={currentTab === CURRENT_TAB_ATTACHMENTS2}
                      >
                        Attachements
                      </CNavLink>
                    </CNavItem>
                  </>
                )}

                {/* {editId !== 0 &&
                  (
                    <CNavItem>
                      <CNavLink style={{ cursor: 'pointer' }}
                        onClick={() => setCurrentTab(CURRENT_TAB_ADVANCE_PAYMENT)}
                        active={currentTab === CURRENT_TAB_ADVANCE_PAYMENT}
                      >
                        Advance Payment
                      </CNavLink>
                    </CNavItem>
                  )
                } */}
              </CNav>
              <br />
              <div>
                {currentTab === CURRENT_TAB_DETAILS && (
                  <>
                    {!viewOnly && !ir_id && (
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
                    <PODetails
                      purchase_order_details={purchase_order_details}
                      setDetails={(values) => changeValues('purchase_order_details', values)}
                      taxHeads={taxHeads}
                      reloadTaxHeads={() =>
                        Base.dropdownData('tax_heads', { branch_id: branch_id }, [setTaxHeads], 1)
                      }
                      viewOnly={viewOnly}
                      deleteItem={deleteItem}
                      ir_id={ir_id}
                    />
                  </>
                )}

                {currentTab === CURRENT_TAB_QUOTATIONS && (
                  <>
                    <br />
                    <ItemQuotations purchase_order_id={editId} />
                  </>
                )}
                {currentTab === CURRENT_TAB_GRN && (
                  <>
                    <br />
                    <PurchaseOrderGRN purchase_order_id={editId} />
                  </>
                )}

                {currentTab === CURRENT_TAB_ATTACHMENTS && (
                  <>
                    <br />
                    <WidgetMediaUploader
                      onChange={(e) => changeValues('attachements', e)}
                      attachments={attachements}
                      isDisabled={viewOnly}
                    />
                  </>
                )}
                {currentTab === CURRENT_TAB_ATTACHMENTS2 && (
                  <PurchaseOrderAttachments
                    id={editId}
                    attachmentsColumns={attachmentsColumns}
                    onClose={() => closeModal()}
                    selectedRows={selectedRows}
                    isLoading={isLoading}
                    handleAttachments={() => handleAttachments()}
                    attachmentsModel={attachmentsModel}
                  />
                )}

                {currentTab === CURRENT_TAB_ADVANCE_PAYMENT && (
                  <>
                    <div style={{ padding: '1%' }}>
                      <PurchaseOrderAdvancePayment
                        modeldata={model}
                        getParentData={() => getData()}
                        // viewOnly={viewOnly}
                      />
                    </div>
                  </>
                )}
              </div>
              <br />
              <CRow>
                <CCol md={8}>
                  <div className="form-group">
                    <label htmlFor="">Terms And Condition</label>
                    <textarea
                      className={
                        errors.terms_and_condition ? 'form-control is-invalid' : 'form-control'
                      }
                      // className="form-control"
                      onChange={(ev) => changeValues('terms_and_condition', ev.target.value)}
                    >
                      {terms_and_condition}
                    </textarea>
                    {errors.terms_and_condition && (
                      <ErrorMessage messages={errors.terms_and_condition} />
                    )}
                  </div>
                </CCol>
                <CCol md={2} style={{ marginTop: '1%' }}>
                  <div style={{ textAlign: 'left', fontSize: 14 }}>
                    <label htmlFor="">Items Total</label>
                    <br />
                    <label htmlFor="">Total Discount</label>
                    <br />
                    <label htmlFor="">Total Tax</label>
                    <br />
                    <label htmlFor="">Grand Total</label>
                  </div>
                </CCol>
                <CCol md={2} style={{ marginTop: '1%' }}>
                  {calculateTotalValues()}
                </CCol>
              </CRow>
              <br />
              <div>
                {editId > 0 && (
                  <div>
                    <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>
                      Created By: {model.created_by.name}
                    </small>
                    &nbsp; &nbsp; &nbsp;
                    <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>
                      Created At: {wtGetDateTimeFormat(model.created_at)}
                    </small>
                    &nbsp; &nbsp; &nbsp;
                    {model.approved_at && (
                      <>
                        <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>
                          Approved By: {model.approved_by.name}
                        </small>
                        &nbsp; &nbsp; &nbsp;
                        <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>
                          Approved At: {wtGetDateTimeFormat(model.approved_at)}
                        </small>
                      </>
                    )}
                  </div>
                )}
                <hr style={{ marginTop: 0 }} />
              </div>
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
                  {editId > 0 ? 'Save' : 'Create'} Purchase Order
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
