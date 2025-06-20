import React, { useEffect, useState } from 'react'
import { Card, Form, Button, Row, Col, DatePicker, Spin, Table } from 'antd'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications'
import { wtFormatMoney, wtRoundValue } from 'src/helpers/commons/utils'
import dayjs from 'dayjs'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import BaseListing from 'src/BaseListings'

const StockReport = () => {
  const [form] = Form.useForm()
  const [isLoading, setIsLoading] = useState(false)
  const [dateRange, setDateRange] = useState(moment().format('YYYY-MM-DD'))
  const [stockData, setStockData] = useState([])
  const [totalCost, setTotalCost] = useState(0)
  const [warehouses, setWarehouses] = useState([])
  const [WarehouseName, setWarehouseName] = useState('')
  const [WarehouseId, setWarehouseId] = useState(0)
  const Base = new BaseListing('stock_report')

  const companyName = wtGetFromLocalStorage('company_name')

  const changeValues = (key, val) => {
    if (key === 'warehouse_id') {
      setWarehouseId(val.value)
      setWarehouseName(val.label)
    }
  }

  const columns = [
    {
      title: 'Item Code',
      dataIndex: ['item', 'code'],
      key: 'item_code',
    },
    {
      title: 'Item Name',
      dataIndex: ['item', 'name'],
      key: 'item_name',
    },
    {
      title: 'Brand',
      dataIndex: ['item_brand', 'name'],
      key: 'brand_name',
    },
    {
      title: 'Unit',
      dataIndex: ['item_unit', 'name'],
      key: 'unit_name',
    },
    {
      title: 'Quantity',
      dataIndex: 'total_quantity',
      key: 'total_quantity',
      align: 'right',
      render: (value) => wtRoundValue(value, 0),
    },
    {
      title: 'Total Cost',
      dataIndex: 'total_value',
      key: 'total_value',
      align: 'right',
      render: (value) => wtFormatMoney(value, '', true, 0),
    },
  ]

  const getReportData = () => {
    setIsLoading(true)
    wtApiCall(
      'reports/stock_report',
      {
        date: dateRange,
        warehouse_id:WarehouseId
      },
      'get',
      (response) => {
        if (response && response.data) {
          setStockData(response.data.data || [])
          setTotalCost(wtFormatMoney(response.data.totalCost, 'PKR', true, 0))
        } else {
          setStockData([])
          setTotalCost(0)
        }
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setIsLoading(false)
      },
    )
  }

  useEffect(() => {
    getReportData()
    Base.dropdownData('warehouses', {}, [setWarehouses], 1)
  }, [])

  return (
    <div
      className="container-fluid"
      style={{
        padding: '1em',
        backgroundColor: 'white',
        minHeight: '100vh',
        fontFamily: 'Helvetica',
      }}
    >
      <Card
        title={
          <span style={{ fontSize: '22px', marginLeft: '40%' }}>
            {companyName + ' Stock Report'}
          </span>
        }
        style={{ width: '100%' }}
      >
        <Row gutter={[24, 24]}>
          <Col xs={15} sm={10} md={6}>
            <label>As Of: *</label>
            <WidgetDatePicker value={dateRange} setDate={setDateRange} />
          </Col>

          <Col xs={15} sm={10} md={6}>
            <div className="form-group">
              <label>Warehouse *</label>
              <WidgetWarehouseSelector
                warehouses={warehouses}
                onChange={(values) => changeValues('warehouse_id', values)}
                displayValue={WarehouseName}
                reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                value={WarehouseId}
              />
            </div>
          </Col>

          <Col xs={12} sm={8} md={5}>
            <Button
              style={{ marginTop: 30 }}
              type="primary"
              onClick={getReportData}
              disabled={isLoading}
            >
              Generate Report
            </Button>
          </Col>
        </Row>

        <br />
        <div style={{ width: '100%' }}>
          <Table
            columns={columns}
            dataSource={stockData}
            pagination={false}
            bordered
            size="small"
            rowKey={(record, index) => index}
            loading={{ indicator: <Spin />, spinning: isLoading }}
            footer={() => (
              <div style={{ textAlign: 'right' }}>
                <h6 style={{ marginBottom: 0 }}>Total Inventory Value: {totalCost}</h6>
              </div>
            )}
          />
        </div>
      </Card>
    </div>
  )
}

export default StockReport
