import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import Tree from 'antd/es/tree/Tree'

export default function Departments() {
  const [params, setParams] = useState({ isAdding: false })
  const Base = new BaseListing('departments', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])


  const updateTreeData = (list, key, children) =>
    list.map((node) => {

      if (node.key === key) {
        return {
          ...node,
          children,
        };
      }
      if (node.children) {
        return {
          ...node,
          children: updateTreeData(node.children, key, children),
        };
      }
      return node;
    });

  const onLoadData = ({ key, children, index }) =>
    new Promise((resolve) => {
      if (children) {
        resolve();
        return;
      }
      setTimeout(() => {
        getParentDepartment(key)
        resolve();
      }, 1000);
    });


  const getParentDepartment = (key) => {
    const temp_key = key.split('-');
    const type = temp_key[0];
    const id = temp_key[1];
    let node = null;
    return wtApiCall(
      'departments',
      {
        level: type === 'branch' ? 'parent_department' : 'sub_department',
        level_id: id
      },
      'get',
      (response) => {
        setData((origin) =>
          updateTreeData(origin, key, response.data),
        );
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const getData = () => {
    wtApiCall(
      'departments',
      {
        level: 'branch'
      },
      'get',
      (response) => {
        setData(response.data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  // Function to render a custom title for each tree node

  const renderNodeTitle = (node) => (
    <div>
    <div style={{width:'800px', display:'flex', justifyContent:'space-between'}}>
      <span style={{
        color: node.type === 'branch' ? 'black' :
               node.type === 'sub_department' ? 'blue' :
               'green',
        fontSize: '21px',
        fontWeight: node.type === 'branch' ? 'bold' : '',
     
      }}>
        {node.title}
      </span>
  
      {node.type === 'sub_department' && (
        <button style={{border: 'none', borderRadius:'50%', padding:'4px', backgroundColor:'red', color:'white'}} onClick={() => Base.deleteData('departments',node.column_id,()=>getData())}>
            <CIcon icon={cilTrash} size="lg"></CIcon></button>
      )}
    </div>
  </div>
  );


  const { isAdding } = params
  return (
    <>
      {isAdding && <Form onClose={() => onClose()} />}
      {!isAdding && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Departments</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Departments') && (
                      <CButton
                        color="success"
                        className="text-white"
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                        style={{ float: 'right' }}
                      >
                        Add New
                      </CButton>
                    )}
                  </CCol>
                </CRow>
                <Tree treeData={data} loadData={onLoadData} titleRender={renderNodeTitle}  />
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  )
}
