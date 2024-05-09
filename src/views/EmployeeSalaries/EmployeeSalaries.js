import React, { useEffect, useState } from 'react'
import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import { useLocation } from 'react-router-dom'
import Form from './Form'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import { wtFormatMoney } from '../../helpers/commons/utils'
import CIcon from '@coreui/icons-react'
import { cilPencil } from '@coreui/icons'
import EmployeeSalaryChanges from '../EmployeeSalaryChanges/'
import BaseListing from 'src/BaseListings'

export default function EmployeeSalaries({employee_id}) {
  const Base = new BaseListing()
  const {state} = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [data, setData] = useState([])
  const [viewOnly, setViewOnly] = useState(false)

  // To close the form
  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  // to open the edit
  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  // fetch data from the server
  const getData = () => {
    wtApiCall(
      'employee_salaries',
      {
        employee_id: employee_id,
      },
      'get',
      (response) => {
        setData(response.data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  return (
    <>
      {isAdding ? (
        <Form onClose={() => onClose()} editId={editId} viewOnly={viewOnly} employee_id={employee_id} />
      ) : (
        <>
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                {/* <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                  <CCardTitle className="text-white">Salary Details</CCardTitle>
                </CCardHeader> */}
                <CCardBody>
                  <h4>Salary Details</h4>
                  {data.employee_salary === null && Base.hasRights('Add Employee Salaries') && (
                    <CButton
                      color="success"
                      className="text-white"
                      style={{ float: 'right' }}
                      onClick={() => setIsAdding(true)}
                    >
                      Add
                    </CButton>
                  )}

                  {data.employee_salary !== null && Base.hasRights('Edit Employee Salaries') && (
                    <CButton
                      className="text-white btn-sm"
                      color="primary"
                      shape="rounded-pill"
                      style={{ float: 'right' }}
                      onClick={() => onEdit(data.employee_salary.id)}
                    >
                      <CIcon icon={cilPencil} />
                    </CButton>
                  )}
                  <br />
                  <br />
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Description</th>
                          <th>Amount</th>
                          <th>Start Date</th>
                          <th>End Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.employee_salary !== null && (
                          <>
                            <tr style={{ color: 'blue' }}>
                              <td style={{ fontWeight: 'bold' }}>Basic Salary</td>
                              <td>{wtFormatMoney(data.employee_salary.basic_salary, '', 0, 0)}</td>
                              <td>{data.employee_salary.start_date}</td>
                              <td></td>
                            </tr>
                            {data.employee_salary.allowances.map((allowance, index) => (
                              <tr key={index}>
                                <td>{allowance.allowance_type.name}</td>
                                <td>{wtFormatMoney(allowance.amount, '', 0, 0)}</td>
                                <td>{allowance.start_date}</td>
                                <td>{allowance.end_date}</td>
                              </tr>
                            ))}
                            <tr style={{ color: 'blue' }}>
                              <td style={{ fontWeight: 'bold' }}>Gross Salary</td>
                              <td>{wtFormatMoney(data.employee_salary.total_salary, '', 0, 0)}</td>
                              <td></td>
                              <td></td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
          <EmployeeSalaryChanges data={data} getData={() => getData()} />
        </>
      )}
    </>
  )
}
