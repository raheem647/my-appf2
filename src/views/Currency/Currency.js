import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications';
import BaseListing from 'src/BaseListings';
import CIcon from '@coreui/icons-react'
// import CurrencyPDF from 'src/PDF/CurrencyPDF'; // Assuming you have a CurrencyPDF component
import { useLocation } from 'react-router-dom';
import Form from './Form'
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX, cilArrowRight } from '@coreui/icons'
export default function Currencies() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 });
  const Base = new BaseListing('currencies', params);
  const { state } = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [currencies, setCurrencies] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [displayFromCount, setDisplayFromCount] = useState(0);
  const [displayToCount, setDisplayToCount] = useState(0);
  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value));
    getData();
  };

  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current;
    const Size = pagination.pageSize;
    getData(current_page, Size, sorter);
  };

  const getPdfData = (id) => {
    wtApiCall(
      'currencies/' + id,
      {},
      'get',
      (response) => {
        const { data } = response;
        // CurrencyPDF(data); // Assuming you pass the data to the CurrencyPDF component
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error);
      }
    );
  };

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true);
    wtApiCall(
      'currencies',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        // Adjust filters according to your currency data
      },
      'get',
      (response) => {
        setData(response.data.data);
        setIsLoading(false);
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error);
      }
    );
  };

  useEffect(() => {
    Base.dropdownData('currencies', {}, [setCurrencies], 1); // Assuming currency data is available
    Base.loadActionFromHash((value) => setParams(value));
    getData();
  }, []);

  // data Table columns
  const columns = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name', // Assuming your data contains full name field
      sorter: true,
      sortDirections: ['ascend', 'descend']
      // Add other properties or functions as needed
    },
    {
      key: 'code',
      title: 'Code',
      dataIndex: 'code', // Assuming your data contains short name field
      sorter: true,
      sortDirections: ['ascend', 'descend']
      // Add other properties or functions as needed
    },
    {
      key: 'symbol',
      title: 'Symbol',
      dataIndex: 'symbol', // Assuming your data contains short name field
      sorter: true,
      sortDirections: ['ascend', 'descend']
      // Add other properties or functions as needed
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Currencies') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Currencies') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Currencies') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('currencies', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
         
          </>
        )
      },
    },
    // Add other columns as needed for currency data
  ];

  const { isAdding, editId, viewId } = params;

  return (
    <>
      {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

      {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Currencies</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Currencies') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                      >
                        Add New
                      </CButton>
                    )}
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
                <RowCount displayFromCount={displayFromCount} displayToCount={displayToCount} totalRecords={totalRecords} />
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  );
}
