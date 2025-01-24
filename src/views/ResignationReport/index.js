import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, DatePicker, Spin, Table, Switch } from 'antd';
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage';
import { wtApiCall } from 'src/helpers/commons/ApiWrapper';
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications';
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector';
import { Link } from 'react-router-dom';
const ResignationReport = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [form] = Form.useForm();
  const [branchId, setBranchId] = useState(0)
  const [branchName, setBranchName] = useState('')
  const [ResignationReportData, setResignationReportData] = useState([])
  const [dateRange, setDateRange] = useState([])
  const branches = wtGetFromLocalStorage("branches");
  const ResignationReportHeaderColumns = [
    {
      title: 'Employee ID',
      dataIndex: 'employee',
      key: 'employee_id',
      width: "15%",
      render: (employee) => (
        <Link 
          to={`/employee-profile?id=${employee.id}`} 
          target="_blank"
        >
          {`${employee.id}`}
        </Link>
      ),
    },
    {
      title: 'Full Name',
      dataIndex: 'employee',
      key: 'full_name',
      width: "15%",
      render: (employee) => (
        <Link 
          to={`/employee-profile?id=${employee.id}`} 
          target="_blank"
        >
          {`${employee.first_name} ${employee.last_name}`}
        </Link>
      ),
    },
    
   
    {
      title: 'Designation',
      dataIndex: ['employee', 'designation', 'name'],
      key: 'name',
      width: "15%",
    },
    {
      title: 'Department',
      dataIndex: ['employee', 'department', 'name'],
      key: 'name',
      width: "13%",
    },
    {
      title: 'Branch',
      dataIndex: ['employee', 'branch', 'name'],
      key: 'name',
      width: "9%",
    },

    {
      title: 'Date Of Joining',
      dataIndex: ['employee', 'date_of_joining'],
      key: 'date_of_joining',
      width: "8%",
    },
    {
      title: 'Resignation Date',
      dataIndex: 'resignation_date',
      key: 'resignation_date',
      width: "8%",
    },
    {
      title: 'Reason',
      dataIndex: 'reason',
      key: 'reason',
      width: "25%",
    },

  ];
  const changeValues = (key, val) => {
    setResignationReportData([]);
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'date_range') {
      setDateRange(val);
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
      'reports/resignation_report',
      {
        from_date: fromDate.format('YYYY-MM-DD'),
        to_date: toDate.format('YYYY-MM-DD'),
        branch_id: branchId,
      },
      'get',
      (response) => {
        setResignationReportData(response.data);
        setIsLoading(false);
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error);
        setIsLoading(false);
      },
    );
  };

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
        <Card title={<span style={{ fontSize: '22px', marginLeft: "40%" }}>{" Resignation Report"}</span>} style={{ width: "100%" }}>
          <Row gutter={[24, 24]}>
            <Col xs={15} sm={10} md={5}>
              <label>Date Range: *</label>
              <DatePicker.RangePicker
                onChange={(value) => changeValues('date_range', value)}
                style={{ width: '100%', height: 35 }}
                value={dateRange}
              />
            </Col>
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
            <Col xs={12} sm={8} md={5}>
              <Button style={{ marginTop: 30, marginRight: 5 }} type="primary" htmlType="submit" disabled={isLoading ? true : false}>Search</Button>
              {/* <Button style={{ marginTop: 30, backgroundColor: "#4BB543", color: "#fff" }} onClick={exportToExcel} disabled={isLoading ? true : false}>Export</Button> */}
            </Col>
          </Row>
          <br />
          <div style={{ width: "100%" }}>
            <Table
              columns={ResignationReportHeaderColumns}
              dataSource={ResignationReportData}
              pagination={false}
              bordered
              size="small"
              loading={{ indicator: <div><Spin /></div>, spinning: isLoading }}
            />
          </div>

        </Card>
      </Form>
    </div >
  );
};

export default ResignationReport;
