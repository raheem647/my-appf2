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
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import BaseListing from 'src/BaseListings'
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { PettyCashRequestModel } from 'src/models/petty-cash-request'
import { quantityInputRegex } from 'src/helpers/commons/regular_expressions/specific_format';
import dayjs from 'dayjs';

export default function Form(props) {

  const Base = new BaseListing('internal_requisitions')
  const { onClose, editId, viewOnly, branches, reloadBranches, reloadDepartments, reloadProjects, projects } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(PettyCashRequestModel)
  const [projectSelected, setProjectSelected] = useState(false)
  const [VoucherDate, setVoucherDate] = useState('')


  const [errors, setErrors] = useState([])
  const [departments, setDepartments] = useState([])
  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'petty_request' + (editId > 0 ? '/' + editId : ''),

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
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'petty_request/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          setProjectSelected(true)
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

    if (key === 'branch_id') {

      record.branch_id = val.value;
      record.branch.name = val.label
      if (val.value !== 0) {
        Base.dropdownData('departments', { __branch_id: val.value }, [setDepartments], 1)
      }
      else {
        record.department.name = ''
      }
    }
    else if (key === 'department_id') {
      record.department_id = val.value;
      record.department.name = val.label
    }
    else if (key === 'project_id') {
      record.project_id = val;
      record['project'].name = ''
      setProjectSelected(true);
    }
    else if (key === 'required_date') {
      record.required_date = val;
    }
    else if (key === 'amount') {
      if (quantityInputRegex.test(val)) {
        record.amount = val;
      }
    }
    else if (key === 'remarks') {
      record.remarks = val
    }
    setModel(record)
  }

  const disabledDates = (current) => {
    return current && current < dayjs().startOf('day'); // Disable past dates
  };

  useEffect(() => {
    getData()
    // console.log(model);

  }, [])
  if (isLoading) {
    return Loading
  }

  const { remarks, branch, required_date, amount, department, branch_id, department_id, branch_name, department_name, project, project_id, date } = model
  // const {  } = model1
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Petty Request</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <CForm>
              <CRow>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Branch *</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues("branch_id", values)}
                      displayValue={branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={branch_id || branch.id}
                      className={errors.branch_id ? 'is-invalid' : ''}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Department </label>
                    <WidgetDepartmentSelector

                      departments={departments}
                      onChange={(values) => changeValues("department_id", values)}
                      displayValue={department.name}
                      reloadDropdownData={() => reloadDepartments}
                      viewOnly={viewOnly}
                      value={department_id}
                      className={errors.department_id ? 'is-invalid' : ''}
                    />
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project</label>
                    <WidgetProjectSelector
                      onChange={(values) => changeValues("project_id", values)}
                      data={projects}
                      displayValue={project.name} // Display project name
                      value={project_id || project.id} // Selected project ID
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadProjects}
                      className={errors.project_id ? 'is-invalid' : ''}
                      />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}


                  </div>
                </CCol>



                {projectSelected && (
                  <>
                    <br></br>

                    <CCol md={3}>
                      <div className="form-group">
                        <label>Required Amount</label>
                        <CFormInput
                          type="number"
                          placeholder="Required Amount"
                          onChange={(e) => changeValues('amount', e.target.value)}
                          value={amount}
                          // max={10}
                          disabled={viewOnly}

                          className={errors.amount ? 'is-invalid' : ''}
                          />
                        {errors.amount && <ErrorMessage messages={errors.amount} />}
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Required Date</label>
                        <WidgetDatePicker
                          value={required_date}
                          setDate={(val) => changeValues('required_date', val)}
                          placeholder="Select Date"
                          disabled={viewOnly}
                          disabledDates={disabledDates}
                          className={errors.required_date ? 'is-invalid' : ''}
                          />
                        {errors.required_date && <ErrorMessage messages={errors.required_date} />}
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Remarks</label>
                        <CFormInput
                          type="text"
                          placeholder="Remarks"
                          onChange={(e) => changeValues('remarks', e.target.value)}
                          value={remarks}
                          disabled={viewOnly}

                          className={errors.remarks ? 'is-invalid' : ''}
                          />
                        {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                      </div>
                    </CCol>
                  </>
                )}
              </CRow>

              <br />

              <br />



              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled} style={{ float: 'right', marginLeft: '1%' }}>
                  Save
                </CButton>
              )}
              <CButton color="secondary" className='text-white' onClick={() => onClose()} disabled={isDisabled} style={{ float: 'right'}}>
                Close
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
