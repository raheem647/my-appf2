import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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
    CRow,
    CInputGroup
} from '@coreui/react';
import { cilPlus, cilTrash } from '@coreui/icons'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { quantityInputRegex } from 'src/helpers/commons/regular_expressions/specific_format';

import CIcon from '@coreui/icons-react'

import Loading from '../../helpers/commons/loader';
// import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
import WidgetPettyRequestSelector from 'src/widgets/Selectors/WidgetPettyRequestSelector';
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector';
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector';
import WidgetCashAccountSelector from 'src/widgets/Selectors/WidgetCashAccountSelector';
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized';
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'

import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

import { PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE, PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_BANK, PettyCashAdditionalPaymentsModel, PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME, PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_DROPDOWN_OPTIONS } from 'src/models/petty-cash-additional-payments'


import BaseListing from 'src/BaseListings';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';


export default function Form(props) {
    const { onClose, editId, viewOnly } = props
    const { id } = useParams();
    const [params, setParams] = useState({ id });
    const Base = new BaseListing();
    const [code, setCode] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [employees, setEmployees] = useState([]);
    const [branches, setBranches] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [projects, setProjects] = useState([]);
    const [bank_accounts, setBankAccounts] = useState([]);
    const [cashAccounts, setCashAccounts] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [pettyRequests, setPettyRequests] = useState([]);
    const [model, setModel] = useState(PettyCashAdditionalPaymentsModel);
    const [isDisabled, setIsDisabled] = useState(false)

    const [cheques, setCheques] = useState([])
    const [detailsLoading, setDetailsLoading] = useState(false)




    const getData = () => {
        if (editId !== 0) {
            wtApiCall(
                'petty_cash_additional_payments/' + editId,
                {},
                'get',
                (response) => {
                    setModel(response.data)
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

    const changeValues = (key, val, recordId) => {
        let record = { ...model };

            record.petty_cash_id=id

        if (key === 'branch_id') {

            if (val !== null) {
                record.branch_id = val.value;
                record.branch.name = val.label;
            }
            else {
                record.branch.name = '';
            }
        }
        if (key === 'department_id') {
            if (val !== null) {
                record.department_id = val.value;
                record.department.name = val.label;
            }
            else {
                record.department.name = '';
            }
        }
        if (key === 'account_id') {
            record.account_id = val;
            // record.account.name = val;
            if (val === null) {
                record.account.name = '';
            }

        }
        if (key === 'project_id') {
            record.project_id = val;
            if (val === null) {
                record.project.name = '';
            }
           
        }

        else if (key === 'pay_through') {
            record.pay_through = val.value
            record.bank_account_id = null
            record.cash_account_id = null
            record.cheque_date = null
            record.cheque_number = null
        }
        else if (key === 'bank_account_id') {
            record.bank_account_id = val.value
            record.bank_account.name = val.label
            getBankCheckNumber(record.bank_account_id)

        }
        else if (key === 'cash_account_id') {
            record.cash_account_id = val.value
            record.cash_account.name = val.label
        }
        else if (key === 'amount') {
            if (quantityInputRegex.test(val)) {
                record.amount = val;
            }
        }

        else if (key === 'employee_id') {
            record.employee_id = val.value;
            record.employee.name = val.label;
        }

        else if (key === 'petty_request_id') {
            record.petty_request_id = val.value;
            record.petty_request.name = val.label;
        }

        else if (key === 'petty_remark') {
            record.remarks = val;
        }

        else if (key === 'cheque_date') {
            record.cheque_date = val;
        }

        else if (key === 'cheque_number') {
            record.cheque_number = val.value;
        }

        setModel(record);
    };

    const getBankCheckNumber = (id) => {
        if (id != 0) {
            Base.dropdownData('cheques', { bank_account_id: id }, [setCheques], 1)
        }
    }

    const save = () => {
        setIsDisabled(true)
        wtApiCall(
            'petty_cash_additional_payments' + (editId > 0 ? '/' + editId : ''),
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



    useEffect(() => {
        Base.dropdownData('cash_accounts,bank_accounts,accounts,petty_request,employees', {}, [setCashAccounts, setBankAccounts, setAccounts, setPettyRequests, setEmployees], 1);
        getData();

    }, []);
    if (isLoading) {
        return Loading
    }
    const { cheque_number, petty_request, petty_request_id, branch_id, branch, department_id, department, project, project_id, employee, employee_id, bank_account_id, bank_account, cash_account_id, cash_account, pay_through, amount, cheque_date, remarks, account_id, account } = model;

    return (
        <CRow>
            <CCol md={12}>
                <CCard className="card-dark">
                    <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                        <CCardTitle className="text-white">Petty Cash Additional Payments</CCardTitle>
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
                                        <label>Branch</label>
                                        <WidgetBranchSelector
                                            branches={props.branches}
                                            displayValue={branch.name}
                                            reloadDropdownData={() => Base.dropdownData('branches', {}, [setBranches], 1)}
                                            onChange={(values) => changeValues("branch_id", values)}
                                            value={branch_id}
                                            viewOnly={viewOnly}
                                            className={errors.branch_id ? 'is-invalid' : ''}
                                        />
                                        {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Department</label>
                                        <WidgetDepartmentSelector
                                            departments={props.departments}
                                            displayValue={department.name}
                                            onChange={(values) => changeValues("department_id", values)}
                                            reloadDropdownData={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
                                            value={department_id}
                                            viewOnly={viewOnly}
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
                                            data={props.projects}
                                            displayValue={project.name} // Display project name
                                            value={project_id || project.id} // Selected project ID
                                            viewOnly={viewOnly}
                                            reloadDropdownData={() => props.reloadProjects}
                                            className={errors.project_id ? 'is-invalid' : ''}
                                        />
                                        {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                                    </div>
                                </CCol>

                                <CCol md={3}>
                                    <div className="form-group">
                                        <label style={{ fontWeight: 'bold' }}>Amount</label>
                                        <CFormInput
                                            type="number"
                                            placeholder="Enter Amount"
                                            value={amount}
                                            onChange={(ev) => changeValues('amount', ev.target.value)}

                                            viewOnly={viewOnly}

                                            className={errors.amount ? 'is-invalid' : ''}
                                        />
                                        {errors.amount && <ErrorMessage messages={errors.amount} />}
                                    </div>
                                </CCol>


                                <CCol md={3}>

                                    <CInputGroup>
                                        <label>Pay Through</label>
                                        <WidgetSelector
                                            selectedValue={pay_through}
                                            displayValue={PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_NAME[pay_through]}
                                            options={PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_DROPDOWN_OPTIONS}
                                            showCloudIcon={false}
                                            onChange={(values) => changeValues('pay_through', values)}
                                            viewOnly={viewOnly}

                                            className={errors.pay_through ? 'is-invalid' : ''}
                                        />
                                        {errors.pay_through && <ErrorMessage messages={errors.pay_through} />}
                                    </CInputGroup>
                                </CCol>
                                {(pay_through === PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE || pay_through === PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_BANK) && (
                                    <>
                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label>Bank Account</label>
                                                <WidgetBankAccountSelector
                                                    bank_accounts={bank_accounts}
                                                    onChange={(values) => changeValues("bank_account_id", values)}
                                                    reloadDropdownData={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
                                                    value={bank_account_id}
                                                    displayValue={bank_account.name}

                                                    viewOnly={viewOnly}

                                                    className={errors.bank_id ? 'is-invalid' : ''}
                                                />
                                                {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                                            </div>
                                        </CCol>
                                    </>
                                )}

                                {pay_through === PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE && (
                                    <>

                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label style={{ fontWeight: 'bold' }}>Cheque Number</label>
                                                <WidgetChequeSelector
                                                    value={cheque_number}
                                                    displayValue={cheque_number}
                                                    onChange={(values) => changeValues('cheque_number', values)}
                                                    reloadDropdownData={() =>
                                                        Base.dropdownData(
                                                            'cheques',
                                                            { bank_account_id: bank_id },
                                                            [setCheques],
                                                            1,
                                                        )
                                                    }
                                                    viewOnly={viewOnly}
                                                    cheques={cheques}
                                                    className={errors.cheque_number ? 'is-invalid' : ''}
                                                />
                                                {errors.cheque_number && <ErrorMessage messages={errors.cheque_number} />}
                                            </div>
                                        </CCol>

                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label style={{ fontWeight: 'bold' }}>Cheque Date</label>
                                                <WidgetDatePicker
                                                    value={cheque_date}
                                                    setDate={(values) => changeValues("cheque_date", values)}

                                                    viewOnly={viewOnly}

                                                    className={errors.cheque_date ? 'is-invalid' : ''}
                                                />
                                                {errors.cheque_date && <ErrorMessage messages={errors.cheque_date} />}
                                            </div>
                                        </CCol>


                                    </>
                                )}


                                {pay_through === 3 && (
                                    <>
                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label>Cash Account</label>
                                                <WidgetCashAccountSelector
                                                    cash_accounts={cashAccounts}
                                                    onChange={(values) => changeValues("cash_account_id", values)}
                                                    reloadDropdownData={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
                                                    value={cash_account_id}
                                                    displayValue={cash_account.name}

                                                    viewOnly={viewOnly}

                                                    className={errors.bank_id ? 'is-invalid' : ''}
                                                />
                                                {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                                            </div>
                                        </CCol>
                                    </>
                                )}



                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Employee</label>
                                        <WidgetEmployeeSelector
                                            employees={employees}
                                            onChange={(values) => changeValues("employee_id", values)}
                                            displayValue={employee.name}
                                            reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                                            value={employee_id}
                                            viewOnly={viewOnly}
                                            className={errors.employee_id ? 'is-invalid' : ''}
                                        />
                                        {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                                    </div>
                                </CCol>



                                <CCol md={3}>
                                    <div className="form-group">
                                        <label style={{ fontWeight: 'bold' }}>Account</label>
                                        <WidgetAccountsSelectorVirtualized
                                            onChange={(values) => changeValues("account_id", values)}
                                            data={accounts}
                                            value={account_id}
                                            displayValue={account ? account.name : ''}
                                            reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                                            showFormInputView={true}
                                            viewOnly={viewOnly}
                                            className={errors.account_id ? 'is-invalid' : ''}
                                        />
                                        {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                                    </div>
                                </CCol>







                            </CRow>


                            <CCol>
                                <div className="form-group">
                                    <label style={{ fontWeight: 'bold' }}>Remarks</label>
                                    <textarea
                                        // className='form-control form-control-sm'
                                        rows={4}  // Increased number of rows
                                        cols={50}  // Specify the number of columns
                                        // value={petty_remark}
                                        value={remarks}

                                        onWheel={() => document.activeElement.blur()}
                                        onChange={(ev) => changeValues("petty_remark", ev.target.value)}
                                        viewOnly={viewOnly}
                                        className={`form-control form-control-sm ${errors.remarks ? 'is-invalid' : ''}`}

                                    />
                                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}

                                </div>
                            </CCol>

                            <br></br>
                            {!viewOnly && (

                            <CButton
                                color="primary"
                                disabled={isDisabled}
                                style={{ float: 'right' }}
                                onClick={save}
                            >
                                Save
                            </CButton>
                            )}

                        </CForm>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>

    );
}
