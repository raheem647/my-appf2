import { CCard, CFormInput, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
// import "./style.css";
import { wtFormatMoneyRoundData, wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import DataTable from 'src/widgets/DataTables/DataTable'
import { Input } from 'antd'
import WidgetBankSelector from 'src/widgets/Selectors/WidgetBankSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function EmployeeSalaryExpenses() {
    const Base = new BaseListing()

    const [banks, setBanks] = useState([])
    const [BankId, setBankId] = useState(0)
    const [BankName, setBankName] = useState('')
    const [errors, setErrors] = useState([])
    const [BeneficiaryName, setBeneficiaryName] = useState('')
    const [Amount, setAmount] = useState('')
    const [CheckedDate, setCheckedDate] = useState('')


    const changeValues = (key, val) => {
        if (key === 'bank_id') {
            setBankId(val.value)
            setBankName(val.label)
        }

    }

    const printPDF = () => {
        const message = `${BankId} - ${BankName} - ${BeneficiaryName} - ${Amount} - ${CheckedDate}`;
        
        alert(message);
    }
    

    useEffect(() => {
        Base.dropdownData("banks", {}, [setBanks], 1)
    }, [])
    return (
        <>
            <CRow>
                <CCol>
                    <CCard className="card-dark">
                        <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                            <CCardTitle className="text-white">Cheque Printing</CCardTitle>
                        </CCardHeader>
                        <CCardBody>
                            <CRow>
                                <CCol md={3}>
                                    <CInputGroup >
                                        <label style={{ fontWeight: 'bold', }}>Bank Name: </label>
                                        <WidgetBankSelector
                                            banks={banks}
                                            displayValue={BankName}
                                            value={BankId}
                                            placeholder="Select Bank"
                                            onChange={(values) => changeValues('bank_id', values)}
                                            reloadDropdownData={() =>
                                                Base.dropdownData('banks', {}, [setBanks], 1)
                                            }
                                        // viewOnly={viewOnly}
                                        />
                                        {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                                    </CInputGroup>
                                </CCol>


                                <CCol md={3}>
                                    <div className="form-group" >
                                        <label style={{ fontWeight: 'bold', }}>
                                            Name:
                                        </label>
                                        <CFormInput
                                            placeholder="Enter Beneficiary Name"
                                            value={BeneficiaryName}
                                            onChange={(ev) => setBeneficiaryName(ev.target.value)}
                                            // readOnly={viewOnly}
                                            className={errors.beneficiary_name ? 'is-invalid' : ''}
                                        />
                                        {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group" >
                                        <label style={{ fontWeight: 'bold', }}>
                                            Amount:
                                        </label>
                                        <CFormInput
                                            type="number"
                                            placeholder="Enter Amount"
                                            value={Amount}
                                            onChange={(ev) => setAmount(ev.target.value)}
                                            // readOnly={viewOnly}
                                            className={errors.beneficiary_name ? 'is-invalid' : ''}
                                        />
                                        {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group" >
                                        <label style={{ fontWeight: 'bold', }}>
                                            Checked Date:
                                        </label>
                                        <WidgetDatePicker value={CheckedDate} setDate={setCheckedDate} />
                                        {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                    </div>
                                </CCol>
                                <CCol md="1">
                                    <CButton color='primary' style={{ marginTop: '40%' }} onClick={() => printPDF()}>Show</CButton>
                                </CCol>
                            </CRow>

                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>

        </>

    )
}