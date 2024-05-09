import React, { useEffect, useState } from 'react'
import {
    CButton,
    CCol,
    CFormInput,
    CFormTextarea,
    CRow,
    CTable,
    CTableBody,
    CTableDataCell,
    CTableFoot,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
} from '@coreui/react'
import { cilPlus, cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import WidgetAccountsSelector from '../Selectors/WidgetAccountsSelector';
import Loading from 'src/helpers/commons/loader';
import WidgetProjectSelector from '../Selectors/WidgetProjectSelector';
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils';
import BaseListing from 'src/BaseListings';

export default function WidgetGlAccountComponent(props) {
    const decimalRegex = /^\d{0,11}(\.\d{0,3})?$/;
    const Base = new BaseListing("accounts")
    const { data, setData, detailsLoading, viewOnly } = props;
    const [accounts, setAccounts] = useState([])
    const [projects, setProjects] = useState([])

    const HandleAddClick = () => {
        setData([...data, { credit: 0, debit: 0, narration: '', account_id: null, project_id: null, project: { name: '' }, account: { name: '' }, bank_entry: 0 }])
    }

    const copyProjects = (index) => {
        let record = [...data];
        const project_id = record[index].project_id;

        for (let i = 0; i < record.length; i++) {
            record[i].project_id = project_id;
            record[i].project.name = ''
        }

        setData(record)
    }

    const calculateTotalCredit = () => {
        let totalCredit = 0
        let record = [...data]
        if (record.length > 0) {
            record.map((item) => {
                if (item.credit != '') {
                    totalCredit += parseFloat(item.credit)
                }

                return totalCredit;
            })
        }
        return totalCredit
    }

    const calculateTotalDebit = () => {
        let totalDebit = 0
        let record = [...data]
        if (record.length > 0) {
            record.map((item) => {
                if (item.debit != '') {
                    totalDebit += parseFloat(item.debit)
                }

                return totalDebit;
            })
        }
        return totalDebit
    }

    const HandleInputChange = (e, index) => {
        const { name, value } = e.target
        const list = [...data]
        list[index][name] = value
        setData(list)
    }

    const HandleAccountChange = (value, index) => {
        const list = [...data]
        list[index]['account_id'] = value
        if (value === null) {
            list[index]['account'].name = ""
        }
        setData(list)
    }

    const HandleProjectChange = (value, index) => {
        const list = [...data]
        list[index].project_id = value
        if (value === null) {
            list[index]['project'].name = ""
        }
        setData(list)
    }

    const HandleRemove = (index) => {
        const list = [...data]
        list.splice(index, 1)
        setData(list)
    }

    const handleCredit = (value, index) => {
        let record = [...data]
        if (decimalRegex.test(value) || value === '') {
            record[index].debit = 0
            record[index].credit = value

            if (props.model) {
                props.model.hash_amount = value
            }
        }

        setData(record)
    }

    const handleDebit = (value, index) => {
        let record = [...data]
        if (decimalRegex.test(value) || value === '') {
            record[index].credit = 0
            record[index].debit = value

            if (props.model) {
                props.model.hash_amount = value
            }
        }

        setData(record)
    }

    const [errors, setErrors] = useState([])

    useEffect(() => {
        Base.dropdownData("accounts,projects", {}, [setAccounts, setProjects], 1)
    }, [])

    return (
        <div>
            <CRow>
                <CCol>
                    {props.allowAdd && (
                        <CButton
                            color="success"
                            className="text-white btn-sm"
                            style={{ float: 'right' }}
                            onClick={HandleAddClick}
                        >
                            {' '}
                            <CIcon icon={cilPlus} />
                            Add More
                        </CButton>
                    )}
                </CCol>
                <br />
                <br />
            </CRow>

            {detailsLoading ? (
                Loading
            ) : (
                <>
                    {data.length > 0 && (
                        <CTable>
                            <CTableHead>
                                <CTableRow>
                                    <CTableHeaderCell style={{ width: '3%' }}>S#</CTableHeaderCell>
                                    <CTableHeaderCell style={{ width: '50%' }}>Account</CTableHeaderCell>
                                    {/* <CTableHeaderCell style={{ width: '20%' }}>Project</CTableHeaderCell> */}
                                    <CTableHeaderCell style={{ width: '15%' }}>Debit</CTableHeaderCell>
                                    <CTableHeaderCell style={{ width: '15%' }}>Credit</CTableHeaderCell>
                                    <CTableHeaderCell style={{ width: '20%' }}>Narration</CTableHeaderCell>
                                    <CTableHeaderCell style={{ width: '2%' }}></CTableHeaderCell>
                                </CTableRow>
                            </CTableHead>

                            <CTableBody>
                                {data.map((val, i) => {
                                    return (
                                        <>
                                            <CTableRow key={i}>
                                                <CTableDataCell>{(i + 1)}</CTableDataCell>
                                                <CTableDataCell>
                                                    <WidgetAccountsSelector
                                                        onChange={(value) => HandleAccountChange(value, i)}
                                                        data={accounts}
                                                        value={val.account_id}
                                                        displayValue={val.account.name}
                                                        viewOnly={viewOnly || val.bank_entry || props.disableAccounts}
                                                        reloadDropdownData={() => Base.dropdownData("accounts", {}, [setAccounts], 1)}
                                                        showFormInputView={true}
                                                    />
                                                </CTableDataCell>
                                                {/* <CTableDataCell>
                                                    <WidgetProjectSelector
                                                        onChange={(value) => HandleProjectChange(value, i)}
                                                        data={projects}
                                                        displayValue={val.project.name}
                                                        value={val.project_id}
                                                        viewOnly={viewOnly}
                                                        reloadDropdownData={() => Base.dropdownData("projects", {}, [setProjects], 1)}
                                                    />
                                                    {i === 0 && !viewOnly && (
                                                        <small style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copyProjects(i)}>Copy to all</small>
                                                    )}
                                                </CTableDataCell> */}
                                                <CTableDataCell>
                                                    <CFormInput
                                                        placeholder="Enter Debit"
                                                        name="debit"
                                                        value={val.debit ? val.debit : 0}
                                                        onChange={(e) => handleDebit(e.target.value, i)}
                                                        disabled={viewOnly}
                                                        className={errors.debit ? 'is-invalid' : ''}
                                                        step={0.001}
                                                    />
                                                    {errors.debit && <ErrorMessage messages={errors.debit} />}
                                                </CTableDataCell>
                                                <CTableDataCell>
                                                    <CFormInput
                                                        placeholder="Enter Credit"
                                                        name="credit"
                                                        value={val.credit ? val.credit : 0}
                                                        onChange={(e) => handleCredit(e.target.value, i)}
                                                        disabled={viewOnly}
                                                        className={errors.credit ? 'is-invalid' : ''}
                                                        step={0.001}
                                                    />
                                                    {errors.credit && <ErrorMessage messages={errors.credit} />}
                                                </CTableDataCell>
                                                <CTableDataCell>
                                                    <CFormTextarea
                                                        placeholder="Enter narration"
                                                        name="narration"
                                                        value={val.narration}
                                                        onChange={(e) => HandleInputChange(e, i)}
                                                        disabled={viewOnly}
                                                        className={errors.narration ? 'is-invalid' : ''}
                                                    />
                                                    {errors.narration && <ErrorMessage messages={errors.narration} />}
                                                </CTableDataCell>
                                                <CTableDataCell>
                                                    {data.length !== 1 && props.allowDelete && (
                                                        <CButton
                                                            className="text-white btn-sm"
                                                            shape="rounded-pill"
                                                            color="danger"
                                                            onClick={() => HandleRemove(i)}
                                                        >
                                                            <CIcon icon={cilTrash} />
                                                        </CButton>
                                                    )}
                                                </CTableDataCell>
                                            </CTableRow>
                                        </>
                                    )
                                })}
                            </CTableBody>

                            <CTableFoot>
                                <CTableRow>
                                    <th style={{ color: '#046ecc', textAlign: 'center' }} colSpan={2}>
                                        Total
                                    </th>
                                    <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalDebit(), "PKR", "")}</th>
                                    <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalCredit(), "PKR", "")}</th>
                                    <th></th>
                                    <th></th>
                                </CTableRow>
                            </CTableFoot>
                        </CTable>
                    )}
                </>
            )}
        </div>
    )
}
