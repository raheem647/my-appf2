import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import CIcon from '@coreui/icons-react'
import { cilFile, cilList, cilPencil, cilTrash } from '@coreui/icons'


export default function Form(props) {
  const Base = new BaseListing()
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [StartDate, setStartDate] = useState('')
  const [EndDate, setEndDate] = useState('')
  const [errors, setErrors] = useState([])
  const [data, setData] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'ot_forms' + (editId > 0 ? '/' + editId : ''),
      {
        start_date: StartDate,
        end_date: EndDate,
      },
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        setData(response.data.employees)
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
        'ot_forms/' + editId,
        {},
        'get',
        (response) => {
          setStartDate(response.data.start_date)
          setEndDate(response.data.end_date)
          setData(response.data.employees)
          // setEndDate(response.data.employees.)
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

  const disabledDates = (value) => {
    // return value.format("DD") !== '21'
    return false;
  }
  const disabledEndDates = (value) => {
    // return value.format('YYYY-MM-DD')!==moment(StartDate).add(1,'M').format('YYYY-MM-DD')
    return false
  }
  if (isLoading) {
    return Loading
  }
  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
          </div>
        )
      },
      render: (record) => record.id,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'full_name',
      title: () => {
        return (
          <div>
              Full Name
          </div>
        )
      },
      render: (record) => record.full_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'designation',
      title: () => {
        return (
          <div>
            Designation
          </div>
        )
      },
      render: (record) => record.designation.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'department',
      title: () => {
        return (
          <div>
            Department
          </div>
        )
      },
      render: (record) => record.department.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'overtime_hours',
      title: () => {
        return (
          <div>
            Total Overtime Hours
          </div>
        )
      },
      render: (record) => record.total_overtime_hours,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Delete OT Forms') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('ot_forms', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]


  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} OT Form</CCardTitle>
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
                    <label>Start Date</label>
                    <WidgetDatePicker
                      value={StartDate}
                      setDate={setStartDate}
                      placeholder="Select Start Date"
                      className={errors.start_date ? 'is-invalid' : ''}
                      disabledDates={disabledDates}
                    />
                    {errors.start_date && <ErrorMessage messages={errors.start_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>End Date</label>
                    <WidgetDatePicker
                      value={EndDate}
                      setDate={setEndDate}
                      placeholder="Select End Date"
                      className={errors.end_date ? 'is-invalid' : ''}
                      disabledDates={disabledEndDates}
                    />
                    {errors.end_date && <ErrorMessage messages={errors.end_date} />}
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
            {/* {viewOnly && (
                
                  <DataTable
                    data={data}
                    columns={columns}
                    isLoading={isLoading}
                  />
              
              )} */}
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
