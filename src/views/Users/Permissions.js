import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CFormSwitch, CRow, CTable } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from "../../helpers/commons/notifications";
import Loading from '../../helpers/commons/loader';

export default function Permissions() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setselectedPermissions] = useState([]);
  const [allPermissions, setAllPermissions] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false)

  const getData = () => {
    wtApiCall(`users/permissions/${state.id}`,
      {
      },
      "get",
      (response) => {
        setIsLoading(false);
        console.log(response.data)
        setPermissions(response.data.permission_class);
        setselectedPermissions(response.data.selected_permissions);
        setAllPermissions(response.data.all_permissions);
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error);
      })
  }

  const handleChange = (event) => {

    const value = parseInt(event.target.value)
    let exists = selectedPermissions.includes(value);
    if (exists) {
      const updatedPermission = selectedPermissions.filter(filter => filter !== value);
      setselectedPermissions(updatedPermission);
    }
    else {
      setselectedPermissions([...selectedPermissions, value]);
    }
  }

  const handleSelectAll = (e) => {
    setselectedPermissions(e.target.checked ? allPermissions.map((c) => c.id) : []);
  }

  const permissionGroupCheckAll = (key) => {
    let permissionClass = permissions.filter(filter => filter.permission_class === key);
    let new_permission = [];
    let permissionGroup = permissionClass[0].group;
    for (let i = 0; i < permissionGroup.length; i++) {
      permissionGroup[i].permissions.map((item) => {
        if (!selectedPermissions.includes(item.id)) {
          new_permission.push(item.id);
        }
      })
    }
    setselectedPermissions([...selectedPermissions, ...new_permission]);
  }

  const permissionGroupUnCheckAll = (key) => {
    let permissionClass = permissions.filter(filter => filter.permission_class === key);
    let new_permission = [];
    let permissionGroup = permissionClass[0].group;
    for (let i = 0; i < permissionGroup.length; i++) {
      permissionGroup[i].permissions.map((item) => {
        if (selectedPermissions.includes(item.id)) {
          new_permission.push(item.id);
        }
      });
    }

    new_permission.map((item) => {
      if (selectedPermissions.includes(item)) {
        selectedPermissions.splice(selectedPermissions.indexOf(item), 1);
      }
    });
    setselectedPermissions([...selectedPermissions])

  }

  const save = () => {
    setIsDisabled(true)
    if (window.confirm("Are you sure you want to update the permissions?")) {

      // console.log(selectedPermissions);
      wtApiCall(`/users/permissions/${state.id}`, {
        permissions: selectedPermissions
      },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data);
          setIsDisabled(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error);
          setIsDisabled(false)
        })
    }
  }

  useEffect(() => {
    getData();
  }, [])

  if (isLoading) {
    return Loading;
  }
  return (
    <>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>User Permissions</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="content">
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader>
                <CCardTitle>Permissions Assigned</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CButton onClick={() => navigate('/users')} color='warning' className='btn-sm'><i className='fa fa-arrow-left'></i> Back</CButton>
                <br /><br />
                <CRow>
                  <CCol md={12}>
                    <div className="form-group">
                      <CFormSwitch size="xl" onClick={(event) => handleSelectAll(event)} checked={allPermissions.length === selectedPermissions.length ? true : false} label="Select All" />
                    </div>
                  </CCol>
                </CRow>
                <br />
                <table className='table table-striped'>
                  <tbody>
                    {permissions.map((permission_class, index) =>
                      <>
                        <tr key={`class-${index}`}>
                          <td style={{ textTransform: 'uppercase' }}>
                            <h5><strong>{permission_class.permission_class}</strong></h5>
                          </td>
                          <td>
                            <CButton color='success' className="btn-sm text-white" onClick={() => permissionGroupCheckAll(permission_class.permission_class)}>Check All</CButton>
                            <CButton color='danger' className="btn-sm text-white" style={{ marginLeft: '1%' }} onClick={() => permissionGroupUnCheckAll(permission_class.permission_class)}>Uncheck All</CButton>
                          </td>

                        </tr>
                        {
                          permission_class.group.map((permission_group, index) =>
                            <>
                              <tr key={`group-${index}`}>
                                <td style={{ width: '200px' }}>
                                  <label style={{ textTransform: 'capitalize', fontSize: '18px' }}>{permission_group.permission_group.replace(/_/g, ' ')}</label>
                                </td>
                                <td>
                                  {permission_group.permissions.map((permission) =>
                                    <label className="control-label" style={{ margin: '1%', fontSize: '14px' }}>
                                      <input
                                        type="checkbox"
                                        value={permission.id}
                                        className="minimal-red mx-1 permission"
                                        checked={selectedPermissions.includes(permission.id)}
                                        onChange={(ev) => handleChange(ev)}
                                      />
                                      {permission.name}
                                    </label>
                                  )}
                                </td>
                              </tr>

                            </>
                          )
                        }
                      </>
                    )}
                  </tbody>
                </table>
                <CButton color='primary' onClick={() => save()} disabled={isDisabled}>Save</CButton>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>

      </section>
    </>
  )
}
