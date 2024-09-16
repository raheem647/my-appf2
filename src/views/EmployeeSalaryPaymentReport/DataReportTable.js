import React, { useState } from 'react'

import CIcon from '@coreui/icons-react'
import { cilChevronBottom, cilChevronTop } from '@coreui/icons'
import './table.css'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { Link } from 'react-router-dom'
import DataTable from 'src/widgets/DataTables/DataTable'
import { wtFormatRoundedValue, wtFormatMoneyRoundData, wtRoundValue } from 'src/helpers/commons/utils'
import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import Loading from 'src/helpers/commons/loader'
import { Card, Form, Button, Row, Col, DatePicker, Spin, Table, Switch } from 'antd';

export default function DataReportTable({ reportData, setReportData, deductionColumn, allowanceColumn, allowanceAmount, setDeductionColumn }) {
  const [sortedKey, setSortedKey] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc',
  })

  const sortTable = (key) => {
    let direction = 'asc'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    const sorted = [...reportData].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'asc' ? -1 : 1
      }
      if (a[key] > b[key]) {
        return direction === 'asc' ? 1 : -1
      }
      return 0
    })
    setReportData(sorted)
    setSortedKey(key)
    setSortConfig({ key, direction })
  }


  const columns = [
    {
      title: 'Sr',
      fixed: 'left',
      width: "1%",
      align: "center",
      render: (text, record, index) =>
        <span style={{
          fontSize: "14px"
        }}>
          {index + 1}
        </span>
    },

    {
      title: 'ID',
      fixed: 'left',
      width: "1%",
      align: "center",
      dataIndex: 'employee_id',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          <Link to={`/employee-profile?id=${record.employee_id}`} target="_blank" style={{ color: '#000080' }}>
            {text}
          </Link>
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'id' ? sortConfig.direction : null,

    },
    {
      title: 'Full Name',
      fixed: 'left',
      width: "2%",

      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          <Link to={`/employee-profile?id=${record.employee_id}`} target="_blank" style={{ color: '#000080' }}>
            {record.employee.full_name ? record.employee.full_name : null}
          </Link>
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'full_name' ? sortConfig.direction : null,

    },
    {
      title: 'Branch',
      width: "3%",

      // dataIndex: 'branch.name',
      // render: (text, record) => record.branch.name,
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {record.branch.name}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'branch.name' ? sortConfig.direction : null,

    },
    {
      title: 'Department',
      width: "3%",

      // dataIndex: 'employee.department.name',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>

          {record.employee.department.name}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'department.name' ? sortConfig.direction : null,

    },
    {
      title: 'Designation',
      width: "3%",

      // dataIndex: 'employee.designation.name',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {record.employee.designation.name}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'designation.name' ? sortConfig.direction : null,

    },
    {
      title: 'Mobile no.',
      width: "3%",

      // dataIndex: 'employee.mobile_no',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {record.employee.mobile_no}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'employee.mobile_no' ? sortConfig.direction : null,

    },
    {
      title: 'CNIC',
      width: "3%",

      // dataIndex: 'employee.cnic',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {record.employee.cnic}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'employee.cnic' ? sortConfig.direction : null,

    },
    {
      title: 'Date Of Birth',
      width: "3%",

      // dataIndex: 'employee.date_of_birth',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {text ? wtGetDateMonthYearFormat(record.employee?.date_of_birth) : ''}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'employee.date_of_birth' ? sortConfig.direction : null,

    },
    {
      title: 'Job Status',
      width: "3%",

      // dataIndex: 'employee.job_status',
      render: (text, record) => (
        <span style={{
          fontSize: "14px"
        }}>
          {record.employee.job_status}
        </span>
      ),
      sorter: true,
      sortOrder: sortedKey === 'employee.job_status' ? sortConfig.direction : null,

    },

    
    
    

    ...allowanceColumn.map((item) => ({
      width: "3%",
      title: item.name,
      render: (text, record) => {
        const allowance = allowanceAmount.find(a => a.allowance_type_id === item.id && a.employee_id === record.employee_id);
        return (
          <span style={{ fontSize: "14px" }}>

            {allowance ? allowance.amount : 0}
          </span>

        )
      },
    })),

   
    
    {
      title: 'Gross Salary',
      width: "3%",
      render: (text, record) => {
        const allowance = allowanceAmount.find(a => a.employee_id === record.employee_id);

    
        return (
          <span style={{ fontSize: "14px" }}>
           {allowance ? allowance.salary_expense.basic_salary : 0}
          </span>
        );
      },
      sorter: true,
      sortOrder: sortedKey === 'employee.job_status' ? sortConfig.direction : null,
    },

    {
      title: 'Overtime Amount',
      width: "3%",
      render: (text, record) => {
        const allowance = allowanceAmount.find(a => a.employee_id === record.employee_id);

    
        return (
          <span style={{ fontSize: "14px" }}>
           {allowance ? allowance.salary_expense.overtime_amount : 0}
          </span>
        );
      },
      sorter: true,
      sortOrder: sortedKey === 'employee.job_status' ? sortConfig.direction : null,
    },

    ...deductionColumn.map((item) => ({
      width: "3%",
      title: item.name,
      render: (text, record) => {
        const deduction = record.salary_payment_deductions.find(d => d.deduction_type_id === item.id);
        return (
          <span style={{ fontSize: "14px" }}>
            {deduction ? deduction.amount : 0}
          </span>
        )
      },
    })),
  ];

  return (
    <CRow>
      <CCol md={12}>
        <Table
          dataSource={reportData}
          columns={columns}
          bordered
          size="small"
          scroll={{ x: '300%' }}
          sticky={{
            offsetHeader: 0,
          }}
          isLoading={isLoading}
          pagination={false}
        />
      </CCol>
    </CRow>
  )
}
