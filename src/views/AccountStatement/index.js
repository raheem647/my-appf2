import React, { useEffect, useState } from 'react';
import { Card, Form, Button, Row, Col, DatePicker, Spin, Table, Switch } from 'antd';
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage';
import BaseListing from 'src/BaseListings';
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector';
import { SOURCE_TYPE_NAMES, STATUS_NAME, STATUS_POSTED, VOUCHER_STATUS_DROPDOWN_OPTIONS } from 'src/models/vouchers';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';
import { wtApiCall, wtApiPostWithContentTypeHandling } from 'src/helpers/commons/ApiWrapper';
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications';
import { wtFormatMoney } from 'src/helpers/commons/utils';
import VoucherPDF from 'src/PDF/VoucherPDF';
import dayjs from 'dayjs';
import WidgetPartySelector from 'src/widgets/Selectors/WidgetPartySelector';
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized';

const AccountStatement = () => {
  const Base = new BaseListing('account_statement')
  const [isLoading, setIsLoading] = useState(false)
  const [form] = Form.useForm();

  const [accounts, setAccounts] = useState([])
  const [projects, setProjects] = useState([])
  const [parties, setParties] = useState([])

  const [accountId, setAccountId] = useState()
  const [accountName, setAccountName] = useState('')
  const [projectId, setProjectId] = useState()
  const [projectName, setProjectName] = useState('')
  const [partyId, setPartyId] = useState()
  const [partyName, setPartyName] = useState('')

  const [voucherStatus, setVoucherStatus] = useState()
  const [voucherStatusName, setVoucherStatusName] = useState('')

  const [branchId, setBranchId] = useState(0)
  const [branchName, setBranchName] = useState('')
  const [accountStatementData, setAccountStatementData] = useState([])
  const [openingBalance, setOpeningBalance] = useState(0)
  const [closingBalance, setClosingBalance] = useState(0)
  const [dateRange, setDateRange] = useState([])

  const [searchMore, setSearchMore] = useState(false)
  const [hideClosingEntries, setHideClosingEntries] = useState(false)

  const companyName = wtGetFromLocalStorage("company_name");
  const branches = wtGetFromLocalStorage("branches");

  // Define columns of account statement
  const accountStatementHeaderColumns = [
    {
      title: 'Voucher No',
      dataIndex: 'voucher_no',
      key: 'voucher_no',
      fixed: 'left',
      width: "8%",
      render: (text, record) => (
        <span style={{
          cursor: "pointer",
          color: "blue"
        }}
          onClick={() => getPdfData(record.voucher_id)}
          title='Download Voucher'
        >
          {text}
        </span>
      )
    },
    {
      title: 'Branch',
      dataIndex: 'branch_name',
      key: 'branch_name',
      width: "8%",
    },
    {
      title: 'Date',
      dataIndex: 'voucher_date',
      key: 'voucher_date',
      width: "6%",
    },
    {
      title: 'Source',
      dataIndex: 'source_type',
      key: 'source_type',
      width: "6%",
    },
    {
      title: 'Account',
      dataIndex: 'account_name',
      key: 'account_name',
      width: "30%",
    },
    {
      title: 'Party',
      dataIndex: 'party_name',
      key: 'party_name',
      width: "10%",
    },
    {
      title: 'Project',
      dataIndex: 'project_name',
      key: 'project_name',
      width: "8%",
    },
    {
      title: 'Reference',
      dataIndex: 'reference',
      key: 'reference',
      width: "10%",
    },
    {
      title: 'Cheque No',
      dataIndex: 'cheque_no',
      key: 'cheque_no',
      width: "8%",
    },
    {
      title: 'Cheque Date',
      dataIndex: 'cheque_date',
      key: 'cheque_date',
      width: "8%",
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: "8%",
    },
    {
      title: 'Narration',
      dataIndex: 'narration',
      key: 'narration',
      width: "50%",
    },
    {
      title: 'Created By',
      dataIndex: 'created_by',
      key: 'created_by',
      width: "10%",
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
      width: "8%",
    },
    {
      title: 'Audited By',
      dataIndex: 'approved_by',
      key: 'approved_by',
      width: "10%",
    },
    {
      title: 'Audited At',
      dataIndex: 'approved_at',
      key: 'approved_at',
      width: "8%",
    },
    {
      title: 'Approved By',
      dataIndex: 'posted_by',
      key: 'posted_by',
      width: "10%",
    },
    {
      title: 'Approved At',
      dataIndex: 'posted_at',
      key: 'posted_at',
      width: "8%",
    },
    {
      title: 'Debit (PKR)',
      dataIndex: 'debit',
      key: 'debit',
      width: "8%",
      fixed: 'right',
      align: 'right'
    },
    {
      title: 'Credit (PKR)',
      dataIndex: 'credit',
      key: 'credit',
      width: "8%",
      fixed: 'right',
      align: 'right'
    },
    {
      title: 'Balance (PKR)',
      dataIndex: 'showBalance',
      key: 'showBalance',
      width: "8%",
      fixed: 'right',
      align: 'right'
    },
  ];

  const changeValues = (key, val) => {

    //Set initial values
    setOpeningBalance(0);
    setClosingBalance(0);
    setAccountStatementData([]);

    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'account_id') {
      setAccountId(val)
      if (val === '') {
        setAccountName('');
      }
    }
    if (key === 'project_id') {
      setProjectId(val)
      if (val === '') {
        setProjectName('');
      }
    }
    if (key === 'party_id') {
      setPartyId(val)
      if (val === '') {
        setPartyName('');
      }
    }
    if (key === 'voucher_status') {
      setVoucherStatus(val.value)
      setVoucherStatusName(val.label)
    }
    if (key === 'date_range') {
      setDateRange(val);
    }
    if (key === 'hide_closing_entries') {
      setHideClosingEntries(val);
    }

  }

  useEffect(() => {
    Base.dropdownData('accounts,projects,parties', { ignore_last_level: false, enable_all_levels: true }, [setAccounts, setProjects, setParties], 1);
    getQueryParams();
  }, []);

  useEffect(() => {
    if (typeof dateRange !== 'undefined' && dateRange !== null && typeof accountId !== 'undefined') {
      getReportData();
    }

  }, [dateRange, accountId]);

  const getQueryParams = async () => {

    //get URL
    const url = new URL(window.location.href);

    // Get the search parameters from the URL
    const searchParams = new URLSearchParams(url.search);

    // Get the value of the 'fromDate' parameter
    let fromDate = searchParams.get('fromDate');
    let toDate = searchParams.get('toDate');
    const accountId = searchParams.get('accountId');
    const voucherStatus = searchParams.get('voucherStatus');
    const branchId = searchParams.get('branchId');
    const branchName = searchParams.get('branchName');
    const projectId = searchParams.get('projectId');
    const partyId = searchParams.get('partyId');
    const hideClosingEntries = searchParams.get('hideClosingEntries');

    if (fromDate !== '' && toDate !== '' && typeof fromDate !== 'undefined' && typeof toDate !== 'undefined' && fromDate !== null && toDate !== null) {

      fromDate = dayjs(fromDate, "YYYY-MM-DD");
      toDate = dayjs(toDate, "YYYY-MM-DD");
      setDateRange([fromDate, toDate])
      setHideClosingEntries(+hideClosingEntries);
    }
    if (+accountId > 0) {
      setAccountId(+accountId);
    }
    if (+voucherStatus > 0) {
      setVoucherStatus(voucherStatus);
      setVoucherStatusName(STATUS_NAME[voucherStatus])
    }
    if (+branchId > 0) {
      setBranchId(branchId);
      setBranchName(branchName);
    }
    if (+projectId > 0) {
      setProjectId(+projectId);
    }
    if (+partyId > 0) {
      setPartyId(+partyId);
    }

  }


  const getReportData = () => {
    if (dateRange.length < 2) {
      lzNotifyErrorMessageFromResult("Please select date range");
      return;
    }
    const fromDate = dateRange[0];
    const toDate = dateRange[1];

    setIsLoading(true);
    wtApiCall(
      'reports/account_statement',
      {
        branch_id: branchId,
        from_date: fromDate.format('YYYY-MM-DD'),
        to_date: toDate.format('YYYY-MM-DD'),
        account_id: accountId,
        project_id: projectId,
        voucher_status: voucherStatus,
        party_id: partyId,
        hide_closing_entries: hideClosingEntries,
      },
      'get',
      (response) => {

        //set data
        if (response !== null) {
          if (response.data !== null) {
            if (response.data.transactional_data.length > 0) {
              // Add balance to each transactional data object
              const dataWithBalance = response.data.transactional_data.map((item, index) => {
                if (index === 0) {
                  item.balance = parseFloat(response.data.opening_balance) + parseFloat(item.debit) - parseFloat(item.credit);
                } else {
                  const prevBalance = parseFloat(response.data.transactional_data[index - 1].balance);
                  item.balance = prevBalance + parseFloat(item.debit) - parseFloat(item.credit);
                }
                //Sert source type
                item.source_type = SOURCE_TYPE_NAMES[item.source_type];
                item.status = STATUS_NAME[item.status];

                //check if balance is -ve than show () in value
                item.showBalance = wtFormatMoney(item.balance, '', true, 2);

                item.debit = wtFormatMoney(item.debit, '', true, 2);
                item.credit = wtFormatMoney(item.credit, '', true, 2);
                return item;
              });

              // Calculate closing balance
              const closingBalance = wtFormatMoney(dataWithBalance[dataWithBalance.length - 1].balance, '', true, 2);

              //set all data
              setOpeningBalance(wtFormatMoney(response.data.opening_balance, '', true, 2));
              setClosingBalance(closingBalance);
              setAccountStatementData(dataWithBalance);
            }
            else {
              //Set initial values
              setOpeningBalance(0);
              setClosingBalance(0);
              setAccountStatementData([]);
            }
          }
        }

        setIsLoading(false);
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error);
        setIsLoading(false);
      },
    );

  };


  const getPdfData = (id) => {
    wtApiCall(
      'vouchers/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        VoucherPDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }


  const exportToExcel = () => {
    setIsLoading(true);
    wtApiPostWithContentTypeHandling('reports/account_statement/export', { opening_balance: openingBalance, data: accountStatementData, closing_balance: closingBalance });
    setIsLoading(false);
  }


  return (
    <div className='container-fluid' style={{
      padding: "1em", backgroundColor: "white", minHeight: "100vh", fontFamily: "Helvetica",
    }}>
      <Form
        layout={'vertical'}
        form={form}
        onFinish={getReportData}
        style={{ maxWidth: "100%", margin: '0 auto' }}
      >
        <Card title={<span style={{ fontSize: '22px', marginLeft: "40%" }}>{companyName + " Account Statement"}</span>} style={{ width: "100%" }}>

          <Row gutter={[24, 24]}>
            <Col xs={15} sm={10} md={5}>
              <label>Date Range: *</label>
              <DatePicker.RangePicker
                onChange={(value) => changeValues('date_range', value)}
                style={{ width: '100%', height: 35 }}
                value={dateRange}
              />
            </Col>
            <Col xs={20} sm={16} md={11}>
              <label className='account_dropdown_label_class'>Account: *</label>
              <WidgetAccountsSelectorVirtualized
                data={accounts}
                value={accountId}
                displayValue={accountName}
                height={35}
                onChange={(value) => changeValues('account_id', value)}
                reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
              />
            </Col>
            <Col xs={9} sm={6} md={3}>
              <label>Voucher Status: </label>
              <WidgetSelector
                selectedValue={voucherStatus}
                displayValue={voucherStatusName}
                options={VOUCHER_STATUS_DROPDOWN_OPTIONS}
                showCloudIcon={false}
                onChange={(values) => changeValues("voucher_status", values)}
              />
            </Col>


            <Col xs={12} sm={8} md={5}>
              <Button style={{ marginTop: 30, marginRight: 5 }} type="primary" htmlType="submit" disabled={isLoading ? true : false}>Search</Button>
              <Button style={{ marginTop: 30, marginRight: 5, color: "#fff", backgroundColor: "#E29C06" }} onClick={() => setSearchMore(!searchMore)} disabled={isLoading ? true : false}>{searchMore ? "Less..." : "More..."}</Button>
              <Button style={{ marginTop: 30, backgroundColor: "#4BB543", color: "#fff" }} onClick={exportToExcel} disabled={isLoading ? true : false}>Export</Button>
            </Col>


          </Row>

          {searchMore && (
            <Row gutter={[24, 24]}>
              <Col xs={15} sm={10} md={5}>
                <label>Branch:</label>
                <WidgetBranchSelector
                  value={branchId}
                  displayValue={branchName}
                  branches={branches}
                  placeholder="Select Branch"
                  onChange={(values) => changeValues('branch_id', values)}
                  showCloudIcon={false}
                />

              </Col>
              <Col xs={15} sm={10} md={6}>
                <label>Project: </label>
                <WidgetProjectSelector
                  onChange={(value) => changeValues('project_id', value)}
                  data={projects}
                  value={projectId}
                  displayValue={projectName}
                  height={35}
                  reloadDropdownData={() => Base.dropdownData('projects', {}, [setProjects], 1)}
                />
              </Col>
              <Col xs={18} sm={12} md={6}>
                <label>Party: </label>
                <WidgetPartySelector
                  onChange={(value) => changeValues("party_id", value)}
                  parties={parties}
                  displayValue={partyName}
                  value={partyId}
                  reloadDropdownData={() => Base.dropdownData('parties', {}, [setParties], 1)}
                />
              </Col>

              <Col xs={9} sm={6} md={3}>
                <label>Hide Closing Entries:</label>
                <Switch style={{ marginTop: 15 }} value={hideClosingEntries} onChange={(value) => changeValues('hide_closing_entries', value)} />
              </Col>

            </Row>
          )}

          <br />
          <div style={{ width: "100%" }}>
            <Table
              columns={accountStatementHeaderColumns}
              dataSource={accountStatementData}
              pagination={false}
              bordered
              size="small"
              scroll={{ x: '300%' }}
              sticky={{
                offsetHeader: 0,
              }}
              loading={{ indicator: <div><Spin /></div>, spinning: isLoading }}
              title={() => (
                <div style={{ textAlign: "right" }}>
                  <h6 style={{ marginBottom: 0 }}>Opening Balance: {openingBalance}</h6>
                </div>
              )}
              footer={() => (
                <div style={{ textAlign: "right" }}>
                  <h6 style={{ marginBottom: 0 }}>Closing Balance: {closingBalance}</h6>
                </div>
              )}

            />
          </div>

        </Card>
      </Form>
    </div >
  );
};

export default AccountStatement;
