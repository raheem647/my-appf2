import React, { useEffect, useState } from 'react'
import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import { useLocation } from 'react-router-dom'
import Form from './Form'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import { wtFormatMoney, wtFormatRoundedValue } from '../../helpers/commons/utils'
import CIcon from '@coreui/icons-react'
import { cilPencil } from '@coreui/icons'
import EmployeeSalaryChanges from '../EmployeeSalaryChanges/'
import BaseListing from 'src/BaseListings'
import {
  SALARY_DEDUCTION_TYPE_APPLY_ON_BASIC_SALARY,
  SALARY_DEDUCTION_TYPE_APPLY_ON_GROSS_SALARY,
} from '../SalaryDeductionType/SalaryDeductionType'
import { ALLOWANCE_TYPE_APPLY_ON_BASIC_SALARY, ALLOWANCE_TYPE_APPLY_ON_GROSS_SALARY } from '../AllowanceTypes/AllowanceTypes'

export default function EmployeeSalaries({ employee_id }) {
  const Base = new BaseListing()
  const { state } = useLocation()
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [editId1, setEditId] = useState(0)
  // const [isAdding, setIsAdding] = useState(false)
  const [data, setData] = useState([])
  const [viewOnly, setViewOnly] = useState(false)

  // To close the form
  // const onClose = () => {
  //   setIsAdding(false)
  //   setViewOnly(false)
  //   setEditId = 0
  //   getData()
  // }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  // to open the edit
  const onEdit = (editId) => {
    wtApiCall(
      'employee_salaries/' + editId,
      {
        employee_id: editId,
      },
      'get',
      (response) => {
        setData(response.data)
        console.log(response.data)

        setIsLoading(false)
        // setIsAdding(true)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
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
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          employee_id={employee_id}
          viewOnly={viewId}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          employee_id={employee_id}
          viewOnly={viewId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          employee_id={employee_id}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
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
                      onClick={() =>
                        Base.setHashAction({ add: 1 }, (value) =>
                          setParams((prev) => ({ ...prev, ...value })),
                        )
                      }
                      // onClick={() => setIsAdding(true)}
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
                      onClick={() =>
                        Base.setHashAction({ edit: data.employee_salary.id }, (value) =>
                          setParams((prev) => ({ ...prev, ...value })),
                        )
                      }
                      // onClick={() => onEdit(data.employee_salary.id)}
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
                          <th>Rate</th>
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
                              <td>-</td>
                              <td>{wtFormatMoney(data.employee_salary.basic_salary, '', 0, 0)}</td>
                              <td>{data.employee_salary.start_date}</td>
                              <td></td>
                            </tr>
                            {data.employee_salary.allowances.map((allowance, index) => (
                              <>
                                {allowance.allowance_type.apply_on ===
                                  ALLOWANCE_TYPE_APPLY_ON_BASIC_SALARY && (
                                  <tr key={index}>
                                    <td>{allowance.allowance_type.name}</td>
                                    <td>
                                      {allowance.rate
                                        ? `${wtFormatRoundedValue(allowance.rate, '')}%`
                                        : '-'}
                                    </td>
                                    <td>{wtFormatMoney(allowance.amount, '', 0, 0)}</td>
                                    <td>{allowance.start_date}</td>
                                    <td>{allowance.end_date}</td>
                                  </tr>
                                )}
                              </>
                            ))}

                            {data.employee_salary.deductions.map((deduction, index) => (
                              <>
                                {deduction.deduction_type.apply_on ===
                                  SALARY_DEDUCTION_TYPE_APPLY_ON_BASIC_SALARY && (
                                  <tr key={index}>
                                    <td>{deduction.deduction_type.name}</td>
                                    <td>
                                      {deduction.rate
                                        ? `${wtFormatRoundedValue(deduction.rate, '')}%`
                                        : '-'}
                                    </td>
                                    <td>{wtFormatMoney(deduction.amount, '', 0, 0)}</td>
                                    <td>{deduction.start_date}</td>
                                    <td>{deduction.end_date}</td>
                                  </tr>
                                )}
                              </>
                            ))}
                            <tr style={{ color: 'blue' }}>
                              <td style={{ fontWeight: 'bold', color: 'blue' }}>Gross Salary</td>
                              <td>-</td>
                              <td style={{ fontWeight: 'bold', color: 'blue' }}>
                                {wtFormatMoney(data.employee_salary.gross_salary, '', 0, 0)}
                              </td>
                              <td></td>
                              <td></td>
                            </tr>

                            {data.employee_salary.allowances.map((allowance, index) => (
                              <>
                                {allowance.allowance_type.apply_on ===
                                  ALLOWANCE_TYPE_APPLY_ON_GROSS_SALARY && (
                                  <tr key={index}>
                                    <td>{allowance.allowance_type.name}</td>
                                    <td>
                                      {allowance.rate
                                        ? `${wtFormatRoundedValue(allowance.rate, '')}%`
                                        : '-'}
                                    </td>
                                    <td>{wtFormatMoney(allowance.amount, '', 0, 0)}</td>
                                    <td>{allowance.start_date}</td>
                                    <td>{allowance.end_date}</td>
                                  </tr>
                                )}
                              </>
                            ))}

                            {data.employee_salary.deductions.map((deduction, index) => (
                              <>
                                {deduction.deduction_type.apply_on ===
                                  SALARY_DEDUCTION_TYPE_APPLY_ON_GROSS_SALARY && (
                                  <tr key={index}>
                                    <td>{deduction.deduction_type.name}</td>
                                    <td>
                                      {deduction.rate
                                        ? `${wtFormatRoundedValue(deduction.rate, '')}%`
                                        : '-'}
                                    </td>
                                    <td>{wtFormatMoney(deduction.amount, '', 0, 0)}</td>
                                    <td>{deduction.start_date}</td>
                                    <td>{deduction.end_date}</td>
                                  </tr>
                                )}
                              </>
                            ))}

                            <tr style={{ color: 'blue' }}>
                              <td style={{ fontWeight: 'bold', color: 'green' }}>Net Salary</td>
                              <td>-</td>
                              <td style={{ fontWeight: 'bold', color: 'green' }}>
                                {wtFormatMoney(data.employee_salary.total_salary, '', 0, 0)}
                              </td>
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
