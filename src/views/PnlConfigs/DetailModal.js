import {
    CButton,
    CModal,
    CModalBody,
    CModalFooter,
    CModalHeader,
    CModalTitle,
    CCloseButton,
    CRow,
    CCol,
    CTable,
    CTableHead,
    CTableRow,
    CTableHeaderCell,
    CTableBody,
    CTableDataCell,
    CFormInput,
    CSpinner,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
    lzNotifyErrorMessageFromResult
} from '../../helpers/commons/notifications'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import CIcon from '@coreui/icons-react'
import { SOURCE_TYPE_ACCOUNT, SOURCE_TYPE_PNL_CONFIG_DETAIL, TYPE_GROUP, TYPE_TOTAL } from 'src/models/pnlConfig'
import { cilTrash } from '@coreui/icons'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'

export default function DetailModal({ visible, onClose, accounts, reloadAccounts, viewOnly, detailModalIndex, model, setModel }) {
    const [isLoading, setIsLoading] = useState(false)
    const [accountId, setAccountId] = useState('')
    const [accountName, setAccountName] = useState('')
    const [groupData, setGroupData] = useState([])
    const [operatorData, setOperatorData] = useState([])
    const [groupId, setGroupId] = useState(0)
    const [groupName, setGroupName] = useState('')


    const changeValues = (key, val, label = '') => {

        if (key === 'account_id') {
            setAccountId(val);
            setAccountName(label);
        }

        else if (key === 'group_id') {
            setGroupId(val.value);
            setGroupName(val.label);
        }
    }

    const HandleAddDetail = (key) => {

        if (key === 'account') {
            //check account is selected
            if (accountId == '' || typeof accountId === 'undefined') {
                lzNotifyErrorMessageFromResult("Please select an account!");
                return;
            }

            const record = { ...model };

            // Check if account already exists in pnl_config_detail_accounts
            const exists = record.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.some(item => item.source_id === accountId);

            if (!exists) {
                // Create a copy of pnl_config_details array
                const pnlConfigDetailAccount = { source_type: SOURCE_TYPE_ACCOUNT, source_id: accountId, source_name: accountName, operator: '+' };
                record.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.push(pnlConfigDetailAccount);
            }

            setModel(record);
        }

        if (key === 'group') {
            //check group is selected
            if (groupId == '' || typeof groupId === 'undefined' || groupId <= 0) {
                lzNotifyErrorMessageFromResult("Please select an group!");
                return;
            }
            getGroupDetailData(groupId, groupName);
        }
    }


    const getGroupDetailData = (groupId, groupName) => {

        setIsLoading(true);

        const record = { ...model };

        // Check if account already exists in pnl_config_detail_accounts
        const exists = record.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.some(item => item.source_id === groupId);

        if (!exists) {
            // Create a copy of pnl_config_details array
            const pnlConfigDetailAccount = { source_type: SOURCE_TYPE_PNL_CONFIG_DETAIL, source_id: groupId, source_name: groupName, operator: '' };
            record.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.push(pnlConfigDetailAccount);
        }

        setModel(record);

        setIsLoading(false);
    }


    const DeleteDetailAccount = (index) => {

        const record = { ...model };

        //remove row
        record.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.splice(index, 1);

        setModel(record);

    }

    const createGroupDropdownData = () => {

        let data = [];
        let operatorData = [];
        if (model.pnl_config_details.length > 0) {
            for (let i = 0; i < model.pnl_config_details.length; i++) {

                //get all previous group values from this index
                if (i < detailModalIndex) {
                    data.push({ value: model.pnl_config_details[i].id, label: model.pnl_config_details[i].name });
                }

            }
        }
        setGroupData(data);


        operatorData.push(
            { value: "+", label: "+" },
            { value: "-", label: "-" },
        );
        setOperatorData(operatorData);
    }


    const changeOperator = (values, j) => {

        const record = { ...model };

        model.pnl_config_details[detailModalIndex].pnl_config_detail_accounts[j].operator = values;

        setModel(record);

    }

    useEffect(() => {
        createGroupDropdownData()
    }, [])

    return (
        <>
            <CModal backdrop="static" visible={visible} onClose={() => onClose()} size='lg'>
                <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
                    <CModalTitle className="text-white">Add {(model.pnl_config_details[detailModalIndex].type === TYPE_GROUP) ? "Accounts" : "Groups"}</CModalTitle>
                    <CCloseButton white onClick={() => onClose(true)} />
                </CModalHeader>
                {(model.pnl_config_details[detailModalIndex].type === TYPE_GROUP) &&
                    <CModalBody>
                        <CRow>
                            <CCol md="8">
                                <div className="form-group">
                                    <label>Accounts</label>
                                    <WidgetAccountsSelector
                                        onChange={(value, label) => changeValues('account_id', value, label)}
                                        data={accounts}
                                        value={accountId}
                                        viewOnly={viewOnly}
                                        reloadDropdownData={() => reloadAccounts()}
                                        showFormInputView={false}
                                    />
                                </div>
                            </CCol>
                            <CCol md="1">
                                <CButton
                                    color="success"
                                    className="text-white btn-sm"
                                    onClick={() => HandleAddDetail('account')}
                                    style={{ marginTop: 45 }}
                                >
                                    Add
                                </CButton>
                            </CCol>
                            {isLoading && <CCol md="1"><CSpinner style={{ marginTop: 45 }} /></CCol>}
                        </CRow>
                        <br />
                        <CRow>
                            <CCol md="12">
                                {model.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.length > 0 && (
                                    <CTable style={{ width: "100%" }}>
                                        <CTableHead>
                                            <CTableRow>
                                                <CTableHeaderCell style={{ width: '10%' }}>S#</CTableHeaderCell>
                                                <CTableHeaderCell style={{ width: '70%' }}>Account</CTableHeaderCell>
                                                <CTableHeaderCell style={{ width: '20%' }}></CTableHeaderCell>
                                            </CTableRow>
                                        </CTableHead>

                                        <CTableBody>
                                            {model.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.map((pnlConfigDetailAccount, j) => {
                                                return (
                                                    <>
                                                        <CTableRow key={"pnlDetailAccount-" + j}>
                                                            <CTableDataCell>{(j + 1)}</CTableDataCell>
                                                            <CTableDataCell>
                                                                <CFormInput
                                                                    size='sm'
                                                                    type='text'
                                                                    value={pnlConfigDetailAccount.source_name}
                                                                    disabled={true}
                                                                />
                                                            </CTableDataCell>
                                                            <CTableDataCell>
                                                                <CButton
                                                                    color="danger"
                                                                    className="text-white btn-sm"
                                                                    onClick={() => DeleteDetailAccount(j)}
                                                                    style={{ float: "right" }}
                                                                >
                                                                    <CIcon icon={cilTrash} />
                                                                </CButton>
                                                            </CTableDataCell>
                                                        </CTableRow>
                                                    </>
                                                )
                                            })}
                                        </CTableBody>

                                    </CTable>
                                )}

                            </CCol>
                        </CRow>
                    </CModalBody>
                }
                {(model.pnl_config_details[detailModalIndex].type === TYPE_TOTAL) &&
                    <CModalBody>
                        <CRow>
                            <CCol md="8">
                                <div className="form-group">
                                    <label>Groups</label>
                                    <WidgetSelector
                                        selectedValue={groupId}
                                        displayValue={groupName}
                                        options={groupData}
                                        showCloudIcon={false}
                                        onChange={(values) => changeValues("group_id", values)}
                                    />
                                </div>
                            </CCol>
                            <CCol md="1">
                                <CButton
                                    color="success"
                                    className="text-white btn-sm"
                                    onClick={() => HandleAddDetail('group')}
                                    style={{ marginTop: 45 }}
                                >
                                    Add
                                </CButton>
                            </CCol>
                            {isLoading && <CCol md="1"><CSpinner style={{ marginTop: 45 }} /></CCol>}
                        </CRow>
                        <br />
                        <CRow>
                            <CCol md="12">
                                {model.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.length > 0 && (
                                    <CTable style={{ width: "100%" }}>
                                        <CTableHead>
                                            <CTableRow>
                                                <CTableHeaderCell style={{ width: '10%' }}>S#</CTableHeaderCell>
                                                <CTableHeaderCell style={{ width: '15%' }}>Operator</CTableHeaderCell>
                                                <CTableHeaderCell style={{ width: '65%' }}>Account</CTableHeaderCell>
                                                <CTableHeaderCell style={{ width: '10%' }}></CTableHeaderCell>
                                            </CTableRow>
                                        </CTableHead>

                                        <CTableBody>
                                            {model.pnl_config_details[detailModalIndex].pnl_config_detail_accounts.map((pnlConfigDetailAccount, j) => {
                                                return (
                                                    <>
                                                        <CTableRow key={"pnlDetailAccount-" + j}>
                                                            <CTableDataCell>{(j + 1)}</CTableDataCell>
                                                            <CTableDataCell>
                                                                <WidgetSelector
                                                                    size="sm"
                                                                    selectedValue={pnlConfigDetailAccount.operator}
                                                                    displayValue={pnlConfigDetailAccount.operator}
                                                                    options={operatorData}
                                                                    showCloudIcon={false}
                                                                    onChange={(values) => changeOperator(values.value, j)}
                                                                />

                                                            </CTableDataCell>
                                                            <CTableDataCell>
                                                                <CFormInput
                                                                    size='sm'
                                                                    type='text'
                                                                    value={pnlConfigDetailAccount.source_name}
                                                                    disabled={true}
                                                                />
                                                            </CTableDataCell>
                                                            <CTableDataCell>
                                                                <CButton
                                                                    color="danger"
                                                                    className="text-white btn-sm"
                                                                    onClick={() => DeleteDetailAccount(j)}
                                                                    style={{ float: "right" }}
                                                                >
                                                                    <CIcon icon={cilTrash} />
                                                                </CButton>
                                                            </CTableDataCell>
                                                        </CTableRow>
                                                    </>
                                                )
                                            })}
                                        </CTableBody>

                                    </CTable>
                                )}

                            </CCol>
                        </CRow>
                    </CModalBody>
                }
                <CModalFooter>
                    <CButton color="secondary" onClick={() => onClose(true)}>
                        Close
                    </CButton>
                </CModalFooter>
            </CModal>
        </>
    )
}
