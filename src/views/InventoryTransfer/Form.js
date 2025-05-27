import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardHeader,
  CCol,
  CRow,
  CCardTitle,
  CCardBody,
  CButton,
  CFormInput,
} from '@coreui/react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import './style.css'
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
export default function Form(props) {

  const {
    onClose,
    editId,
    viewOnly,
  } = props
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const Base = new BaseListing('inventory_transfer')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [Warehouses, setWarehouses] = useState([])
  const [FromWarehouseId, setFromWarehouseId] = useState('')
  const [FromWarehouseName, setFromWarehouseName] = useState('')
  const [ToWarehouseId, setToWarehouseId] = useState('')
  const [ToWarehouseName, setToWarehouseName] = useState('')
  const [transferQuantities, setTransferQuantities] = useState({})
  const [TransferDate, setTransferDate] = useState('')

  const onTableChange = (pagination, filters, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
    if (sorter.order) {
      const sortedData = [...data].sort((a, b) => {
        if (sorter.order === 'ascend') {
          return a[sorter.field] > b[sorter.field] ? 1 : -1
        }
        if (sorter.order === 'descend') {
          return a[sorter.field] < b[sorter.field] ? 1 : -1
        }
        return 0
      })
      setData(sortedData)
    } else {
      setData(data)
    }
  }

  const FetcgInventoryData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'fetch_inventory_items',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        from_warehouse_id: FromWarehouseId,
      },
      'get',
      (response) => {
        setIsLoading(false)
        const dataWithSelected = response.data.map((item) => ({
          ...item,
          selected: false,
        }))
        setData(dataWithSelected)
        setTotalRecords(response.data.length)
        setDisplayToCount(response.data.length)
        setTransferQuantities({}) // reset transfer quantities when data reloads
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const getData = (page = '', size = '', sorter = {}) => {
    if (editId <= 0) return;  // early return if invalid editId
    setIsLoading(true);
    wtApiCall(
      `inventory_transfer/${editId}`,
      {},
      'get',
      (response) => {
        const details = response.data.details || [];
        setTransferDate(response.data.transfer_date);
        setFromWarehouseName(response.data.from_warehouse.name);
        setFromWarehouseId(response.data.from_warehouse.id);
        setToWarehouseName(response.data.to_warehouse.name);
        setToWarehouseId(response.data.to_warehouse.id);
        const dataWithSelected = details.map((item) => ({
          ...item,
          selected: false,
          transfer_quantity: item.quantity || '',
          total_quantity: item.quantity || 0,
        }));
        const transferQty = {};
        dataWithSelected.forEach(item => {
          transferQty[item.item_id] = item.transfer_quantity;
        });

        setData(dataWithSelected);
        setTransferQuantities(transferQty);
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        lzNotifyErrorMessageFromResult(error);
      }
    );
  };



  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked
    const updatedData = data.map((item) => ({
      ...item,
      selected: isChecked,
    }))
    setData(updatedData)

    if (isChecked) {
      const newQuantities = {}
      updatedData.forEach((item) => {
        newQuantities[item.item_id] = transferQuantities[item.item_id] || ''
      })
      setTransferQuantities(newQuantities)
    } else {
      setTransferQuantities({})
    }
  }

  const handleCheckboxChange = (e, record) => {
    const isChecked = e.target.checked
    const updatedData = data.map((item) =>
      item.item_id === record.item_id ? { ...item, selected: isChecked } : item,
    )
    setData(updatedData)

    if (!isChecked) {
      setTransferQuantities((prev) => {
        const copy = { ...prev }
        delete copy[record.item_id]
        return copy
      })
    } else {
      setTransferQuantities((prev) => ({
        ...prev,
        [record.item_id]: prev[record.item_id] || '',
      }))
    }
  }

  const handleTransferQuantityChange = (e, record) => {
    const value = e.target.value
    if (value === '') {
      setTransferQuantities((prev) => ({
        ...prev,
        [record.item_id]: '',
      }))
      return
    }
    if (!/^[0-9\b]+$/.test(value)) {
      return
    }
    const inputQty = parseInt(value, 10)
    const totalQty = record.total_quantity
    if (inputQty > totalQty) {
      record.transfer_quantity = record.total_quantity
      return
    }

    setTransferQuantities((prev) => ({
      ...prev,
      [record.item_id]: value,
    }))
  }

  const processSelectedRows = () => {
    const selectedRows = data.filter((item) => item.selected)
    if (selectedRows.length === 0) {
      lzNotifyErrorMessageFromResult('Kindly select a record')
      return
    }
    if (!FromWarehouseId || !ToWarehouseId) {
      lzNotifyErrorMessageFromResult('Please select both From and To Warehouses.')
      return
    }
    const rowsWithQuantity = selectedRows.map((row) => ({
      ...row,
      transfer_quantity: transferQuantities[row.item_id] || '0',
    }))
    const payload = {
      rows: rowsWithQuantity,
      from_warehouse_id: FromWarehouseId,
      to_warehouse_id: ToWarehouseId,
      transfer_date: TransferDate,
    }
    setIsLoading(true)
    wtApiCall(
      'inventory_transfer',
      payload,
      'post',
      (response) => {
        lzNotifySuccessMessage('Success Inventory Transfer')
        onClose()
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'from_warehouse_id') {
      setFromWarehouseId(val.value)
      setFromWarehouseName(val.label)
    }
    if (key === 'to_warehouse_id') {
      setToWarehouseId(val.value)
      setToWarehouseName(val.label)
    }
  }

  const columns = [
    !viewOnly && {
      key: 'selection',
      title: (
        <input
          type="checkbox"
          checked={data.length > 0 && data.every((item) => item.selected)}
          onChange={handleSelectAllChange}
        />
      ),
      width: 50,
      render: (text, record) => (
        <input
          type="checkbox"
          checked={record.selected || false}
          onChange={(e) => handleCheckboxChange(e, record)}
        />
      ),
    },
    {
      key: 'item_code',
      title: 'Code',
      dataIndex: ['item', 'code'],
    },
    {
      key: 'item_name',
      title: 'Item Name',
      dataIndex: ['item', 'name'],
    },
    {
      key: 'brand_name',
      title: 'Brand',
      dataIndex: ['item_brand', 'name'],
    },
    {
      key: 'unit_name',
      title: 'Unit',
      dataIndex: ['item_unit', 'name'],
    },
    {
      key: 'total_quantity',
      dataIndex: 'total_quantity',
      title: 'Quantity',
    },
    {
      key: 'transfer_quantity',
      title: 'Transfering Quantity',
      render: (text, record) => (
        <input
          type="number"
          min="0"
          value={transferQuantities[record.item_id] || ''}
          onChange={(e) => handleTransferQuantityChange(e, record)}
          disabled={record.selected}
          placeholder="Enter Transfering Qty"
        />
      ),
    },
  ].filter(Boolean);  // Remove any falsey values like `false` from the array

  useEffect(() => {
    Base.dropdownData('warehouses', {}, [setWarehouses], 1)
  }, [])

  if (editId > 0) {
    useEffect(() => {
      getData()
    }, [])
  }

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">
                {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Inventory Transfer
              </CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <CRow>
                <CCol md={3}>
                  <label>From Warehouse</label>
                  <WidgetWarehouseSelector
                    warehouses={Warehouses}
                    onChange={(values) => changeValues('from_warehouse_id', values)}
                    displayValue={FromWarehouseName}
                    reloadDropdownData={() =>
                      Base.dropdownData('warehouses', {}, [setWarehouses], 1)
                    }
                    value={FromWarehouseId}
                  />
                </CCol>

                <CCol md={3}>
                  <label>To Warehouse</label>
                  <WidgetWarehouseSelector
                    warehouses={Warehouses}
                    onChange={(values) => changeValues('to_warehouse_id', values)}
                    displayValue={ToWarehouseName}
                    reloadDropdownData={() =>
                      Base.dropdownData('warehouses', {}, [setWarehouses], 1)
                    }
                    value={ToWarehouseId}
                  />
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Transfer Date </label>
                    <WidgetDatePicker
                      value={TransferDate}
                      setDate={setTransferDate}
                      placeholder="Select Transfer Date"
                    />
                  </div>
                </CCol>

                {!viewOnly && (
                  <>
                    <CCol md={3} className="mt-4">
                      <div className="form-group">
                        <CButton
                          color="primary"
                          onClick={() => FetcgInventoryData()}
                          style={{ marginLeft: '0%', marginTop: '10px' }}
                        >
                          Search
                        </CButton>
                      </div>
                    </CCol>
                  </>
                )

                }

                <br></br>
                <CCol md={12}>
                  {!viewOnly && (
                    <>
                      <CButton
                        color="primary"
                        className="mt-4"
                        onClick={processSelectedRows}
                        disabled={isLoading}
                        style={{ float: 'right' }}
                      >
                        Process
                      </CButton>
                    </>
                  )
                  }
                </CCol>
              </CRow>
              <br />
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onTableChange={onTableChange}
                isLoading={isLoading}
                currentPage={currentPage}
              />
              <RowCount
                displayFromCount={displayFromCount}
                displayToCount={displayToCount}
                totalRecords={totalRecords}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow >
    </>
  )
}
