import React, { useEffect, useState } from 'react'
import {
  CButton,
  CCloseButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'

export default function EmployeeSalaryChanges({ salaryChangeId, visible, onClose }) {
  const [totalNewSalary, setTotalNewSalary] = useState(0)
  const [totalOldSalary, setTotalOldSalary] = useState(0)
  const [totalSalaryChange, setTotalSalaryChange] = useState(0)
  const [oldSalary, setOldSalary] = useState([])
  const [newSalary, setNewSalary] = useState([])
  const [allowanceChange, setallowanceChange] = useState([])
  const [deductionChange, setdeductionChange] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getDifference = (value1, value2) => {
    return parseInt(value1) - parseInt(value2)
  }

  // fetch data from the server
  const getData = () => {
    wtApiCall(
      'employee_salary_change/' + salaryChangeId,
      {},
      'get',
      (response) => {
        setOldSalary(response.data.employee_salary_change.old_salary)
        setNewSalary(response.data.employee_salary_change.new_salary)
        setTotalNewSalary(response.data.employee_salary_change.total_new_salary)
        setTotalOldSalary(response.data.employee_salary_change.total_old_salary)
        setTotalSalaryChange(response.data.employee_salary_change.total_salary_change)
        formatAllowance(
          response.data.allowance_types,
          response.data.old_employee_allowances,
          response.data.new_employee_allowances,
        )
        formatDeduction(
          response.data.deduction_types,
          response.data.old_employee_deductions,
          response.data.new_employee_deductions,
        )
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const formatAllowance = (allowanceTypes, oldEmployeeAllowances, newEmployeeAllowances) => {
    let allowance_Change = []
    allowanceTypes.map((allowanceType) => {
      let newAllowance = newEmployeeAllowances.filter(
        (value) => value.allowance_type_id === allowanceType.id,
      )
      let oldAllowance = oldEmployeeAllowances.filter(
        (value) => value.allowance_type_id === allowanceType.id,
      )
      if (newAllowance.length && oldAllowance.length) {
        allowanceChange.push({
          name: allowanceType.name,
          oldAllowanceAmount: oldAllowance[0].amount,
          newAllowanceAmount: newAllowance[0].amount,
        })
      } else if (newAllowance.length && oldAllowance.length === 0) {
        allowanceChange.push({
          name: allowanceType.name,
          oldAllowanceAmount: 0,
          newAllowanceAmount: newAllowance[0].amount,
        })
      } else if (newAllowance.length === 0 && oldAllowance.length) {
        allowanceChange.push({
          name: allowanceType.name,
          oldAllowanceAmount: oldAllowance[0].amount,
          newAllowanceAmount: 0,
        })
      }
    })
    setallowanceChange([])
    setallowanceChange([...allowanceChange, ...allowance_Change])
  }

  const formatDeduction = (deductionTypes, oldEmployeeDeductions, newEmployeeDeductions) => {
    let deduction_change = []
    deductionTypes.map((deductionType) => {
      let newDeduction = newEmployeeDeductions.filter(
        (value) => value.deduction_type_id === deductionType.id,
      )
      let oldDeduction = oldEmployeeDeductions.filter(
        (value) => value.deduction_type_id === deductionType.id,
      )

      if (newDeduction.length && oldDeduction.length) {
        deductionChange.push({
          name: deductionType.name,
          oldDeductionAmount: oldDeduction[0].amount,
          newDeductionAmount: newDeduction[0].amount,
        })
      } else if (newDeduction.length && oldDeduction.length === 0) {
        deductionChange.push({
          name: deductionType.name,
          oldDeductionAmount: 0,
          newDeductionAmount: newDeduction[0].amount,
        })
      } else if (newDeduction.length === 0 && oldDeduction.length) {
        deductionChange.push({
          name: deductionType.name,
          oldDeductionAmount: oldDeduction[0].amount,
          newDeductionAmount: 0,
        })
      }
    })
    setdeductionChange([])
    setdeductionChange([...deductionChange, ...deduction_change])
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()} size="lg">
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Salary Change Details</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Current Amount</th>
                  <th>Proposed Amount</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th style={{ color: 'blue' }}>Basic Salary</th>
                  <th style={{ color: 'green' }}>
                    {oldSalary ? wtFormatMoneyRoundData(oldSalary.basic_salary, '', '') : 0}
                  </th>
                  <th style={{ color: 'red' }}>
                    {newSalary ? wtFormatMoneyRoundData(newSalary.basic_salary, '', '') : 0}
                  </th>
                  <th style={{ color: 'blue' }}>
                    {oldSalary
                      ? wtFormatMoneyRoundData(
                          getDifference(newSalary.basic_salary, oldSalary.basic_salary),
                        )
                      : 0}
                  </th>
                </tr>
                {allowanceChange.length > 0 &&
                  allowanceChange.map((allowance, index) => (
                    <tr key={index}>
                      <td>{allowance.name}</td>
                      <td style={{ color: 'green' }}>
                        {wtFormatMoneyRoundData(allowance.oldAllowanceAmount)}
                      </td>
                      <td style={{ color: 'red' }}>
                        {wtFormatMoneyRoundData(allowance.newAllowanceAmount)}
                      </td>
                      <td style={{ color: 'blue' }}>
                        {wtFormatMoneyRoundData(
                          allowance.newAllowanceAmount - allowance.oldAllowanceAmount,
                        )}
                      </td>
                    </tr>
                  ))}
                  {deductionChange.length > 0 &&
                  deductionChange.map((deduction, index) => (
                    <tr key={index}>
                      <td>{deduction.name}</td>
                      <td style={{ color: 'green' }}>
                        {wtFormatMoneyRoundData(deduction.oldDeductionAmount)}
                      </td>
                      <td style={{ color: 'red' }}>
                        {wtFormatMoneyRoundData(deduction.newDeductionAmount)}
                      </td>
                      <td style={{ color: 'blue' }}>
                        {wtFormatMoneyRoundData(
                          deduction.newDeductionAmount - deduction.oldDeductionAmount,
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
              <tfoot>
                <tr>
                  <th style={{ color: 'blue' }}>Total</th>
                  <th style={{ color: 'green' }}>{wtFormatMoneyRoundData(totalOldSalary)}</th>
                  <th style={{ color: 'red' }}>{wtFormatMoneyRoundData(totalNewSalary)}</th>
                  <th style={{ color: 'blue' }}>{wtFormatMoneyRoundData(totalSalaryChange)}</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </CModalBody>
        <CModalFooter>
          {/* <CButton color="primary" onClick={() => save()}>
            Save
          </CButton> */}
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
