import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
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
import { wtConvertHourValue, wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import CIcon from '@coreui/icons-react'
import { cilFile, cilTrash } from '@coreui/icons'
import { OvertimeFormPDF } from 'src/PDF/OvertimeFormPDF'


export default function Form(props) {
  const Base = new BaseListing()
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [StartDate, setStartDate] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [EndDate, setEndDate] = useState('')
  const [errors, setErrors] = useState([])
  const [data, setData] = useState([])
  const [filterId, setFilterId] = useState('')


  const getData = (page = '', size = '', sorter = {}) => {

    wtApiCall(
      'ot_forms/' + editId,
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: filterId,
      },
      'get',
      (response) => {
        setStartDate(response.data.start_date)
        setEndDate(response.data.end_date)
        setData(response.data.employees)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
      },
    )
  }

  const deleteData = (employee_id, ot_form_id) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this data?');
    if (isConfirmed) {
      wtApiCall(
        'cancel_ot_form',
        {
          employee_id: employee_id,
          ot_form_id: ot_form_id,
        },
        'post',
        (response) => {
          getData()
          lzNotifySuccessMessage(response.data)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message);
        }
      );
    }
  };
  useEffect(() => {
    getData()
  }, [])

  const generateOTForm = (employee_id, id) => {
    wtApiCall('ot_forms/' + id,
      {
        employee_id: employee_id
      },
      'GET',
      (response) => {
        OvertimeFormPDF(response.data.employees, response.data.end_date, 1)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      })
  }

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
            {filterId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.id,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', filterId, setFilterId, getData),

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
          <div style={{ width: '100px' }}>
            Total Overtime Hours
          </div>
        )
      },
      render: (record) => <span style={{ color: 'blue' }}>{wtConvertHourValue(record.total_overtime_hours)}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],

    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
          </div>
        )
      },
      render: (record) => <span style={{ color: record.cancelled_at ? 'red' : 'green' }}>{record.cancelled_at ? 'Cancelled' : 'Active'}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Delete OT Forms') && !record.cancelled_at && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => deleteData(record.id, editId)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {Base.hasRights('Print OT Forms') && (
              <CButton
                className="text-white btn-sm"
                color="secondary"
                shape="rounded-pill"
                onClick={() => generateOTForm(record.id, editId)}
              >
                <CIcon icon={cilFile} />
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
            <CCardTitle className="text-white"> OT Form Table</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <DataTable
              data={data}
              columns={columns}
              isLoading={isLoading}
            />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
