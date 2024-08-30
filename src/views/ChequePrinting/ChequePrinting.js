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
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'
export default function EmployeeSalaryExpenses() {
    const Base = new BaseListing()

    const [banks, setBanks] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const [BankId, setBankId] = useState(0)
    const [BankName, setBankName] = useState('')
    const [errors, setErrors] = useState([])
    const [BeneficiaryName, setBeneficiaryName] = useState('')
    const [Amount, setAmount] = useState('')
    const [ChequeDate, setChequeDate] = useState('')
    const [beneficiaryNameX, setBeneficiaryNameX] = useState('')
    const [beneficiaryNameY, setBeneficiaryNameY] = useState('')
    const [chequeDateX, setChequeDateX] = useState('')
    const [chequeDateY, setChequeDateY] = useState('')
    const [amountInWordX, setAmountInWordX] = useState('')
    const [amountInWordY, setAmountInWordY] = useState('')
    const [amountX, setAmountX] = useState('')
    const [amountY, setAmountY] = useState('')




    const getData = (id) =>
    {
        if (id !== 0) {
            wtApiCall(
                'banks/' + id,
                {},
                'get',
                (response) => {
                    setBeneficiaryNameX(response.data.beneficiary_name_x)
                    setBeneficiaryNameY(response.data.beneficiary_name_y)
                    setChequeDateX(response.data.cheque_date_x)
                    setChequeDateY(response.data.cheque_date_y)
                    setAmountInWordX(response.data.amount_in_word_x)
                    setAmountInWordY(response.data.amount_in_word_y)
                    setAmountX(response.data.amount_x)
                    setAmountY(response.data.amount_y)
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
        if (key === 'bank_id') {
            setBankId(val.value)
            setBankName(val.label)
            if(val.value!==0)
            {
                getData(val.value)
            }
        }

    }

    const printPDF = () => {
        const data = {
            bankId: BankId,
            bankName: BankName,
            beneficiaryName: BeneficiaryName,
            amount: Amount,
            chequeDate: ChequeDate,
            beneficiary_name_x:beneficiaryNameX,
            beneficiary_name_y:beneficiaryNameY,
            cheque_date_x:chequeDateX,
            cheque_date_y:chequeDateY,
            amount_in_word_x:amountInWordX,
            amount_in_word_y:amountInWordY,
            amount_x:amountX,
            amount_y:amountY
        };
        ChequePrintPDF(data);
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
                                        <label style={{ fontWeight: 'bold', }}>Bank Name </label>
                                        <WidgetBankSelector
                                            banks={banks}
                                            displayValue={BankName}
                                            value={BankId}
                                            required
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
                                            Beneficiary Name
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
                                            Cheque Date
                                        </label>
                                        <WidgetDatePicker value={ChequeDate} setDate={setChequeDate} />
                                        {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group" >
                                        <label style={{ fontWeight: 'bold', }}>
                                            Amount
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