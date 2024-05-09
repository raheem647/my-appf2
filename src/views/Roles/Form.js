import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CFormInput,
  CFormSwitch,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { YesNoOptions } from 'src/helpers/commons/dropdownOptions'

export default function Form(props) {
  const [isLoading, setIsLoading] = useState(true)
  const [permissions, setPermissions] = useState([])
  const [selectedPermissions, setselectedPermissions] = useState([])
  const [allPermissions, setAllPermissions] = useState([])
  const [name, setName] = useState('')
  const [showAllEmployees, setShowAllEmployees] = useState(0)
  const [isDisabled, setIsDisabled] = useState(false)

  const getData = () => {
    const url = props.editId > 0 ? 'roles/' + props.editId : 'roles/create'
    wtApiCall(
      url,
      {},
      'get',
      (response) => {
        // console.log(response)
        setIsLoading(false)
        setPermissions(response.data.permission_class)
        setAllPermissions(response.data.all_permissions)
        if (props.editId > 0) {
          setselectedPermissions(response.data.selected_permissions)
          setName(response.data.role)
          setShowAllEmployees(response.data.show_all_employees)
        }
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const handleChange = (event) => {
    const value = parseInt(event.target.value)
    let exists = selectedPermissions.includes(value)
    if (exists) {
      const updatedPermission = selectedPermissions.filter((filter) => filter !== value)
      setselectedPermissions(updatedPermission)
    } else {
      setselectedPermissions([...selectedPermissions, value])
    }
  }

  const handleSelectAll = (e) => {
    setselectedPermissions(e.target.checked ? allPermissions.map((c) => c.id) : [])
  }

  const permissionGroupCheckAll = (key) => {
    let permissionClass = permissions.filter((filter) => filter.permission_class === key)
    let new_permission = []
    let permissionGroup = permissionClass[0].group
    for (let i = 0; i < permissionGroup.length; i++) {
      permissionGroup[i].permissions.map((item) => {
        if (!selectedPermissions.includes(item.id)) {
          new_permission.push(item.id)
        }
      })
    }
    setselectedPermissions([...selectedPermissions, ...new_permission])
  }

  const permissionGroupUnCheckAll = (key) => {
    let permissionClass = permissions.filter((filter) => filter.permission_class === key)
    let new_permission = []
    let permissionGroup = permissionClass[0].group
    for (let i = 0; i < permissionGroup.length; i++) {
      permissionGroup[i].permissions.map((item) => {
        if (selectedPermissions.includes(item.id)) {
          new_permission.push(item.id)
        }
      })
    }

    new_permission.map((item) => {
      if (selectedPermissions.includes(item)) {
        selectedPermissions.splice(selectedPermissions.indexOf(item), 1)
      }
    })
    setselectedPermissions([...selectedPermissions])
  }

  const save = () => {
    setIsDisabled(true)
    // console.log(selectedPermissions)
    const url = props.editId > 0 ? 'roles/' + props.editId : 'roles'
    if (window.confirm('Are you sure you want to update the permissions?')) {
      wtApiCall(
        url,
        {
          permissions: JSON.stringify(selectedPermissions),
          name: name,
          company_id: props.companyId,
          show_all_employees: showAllEmployees
        },
        props.editId > 0 ? 'put' : 'post',
        (response) => {
          lzNotifySuccessMessage(response.data)
          setIsDisabled(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
          setIsDisabled(false)
        },
      )
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Permissions Assigned</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton onClick={() => props.onClose()} color="warning" className="btn-sm">
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <br />
              <br />
              <CRow>
                <CCol md="4">
                  <div className="form-group">
                    <label>Role Name</label>
                    <CFormInput
                      className="form-control"
                      value={name}
                      type="text"
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                    />
                  </div>
                </CCol>
                <CCol md="4">
                  <div className="form-group">
                    <label>Show All Employees?</label>
                    <WidgetSelector
                      options={YesNoOptions}
                      selectedValue={showAllEmployees}
                      onChange={(values) => setShowAllEmployees(values.value)}
                      viewOnly={props.viewOnly}
                      showCloudIcon={false}
                    />
                  </div>
                </CCol>
              </CRow>
              <br></br>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <CFormSwitch
                      size="xl"
                      onClick={(event) => handleSelectAll(event)}
                      checked={allPermissions.length === selectedPermissions.length ? true : false}
                      label="Select All"
                      disabled={props.viewOnly}
                    />
                  </div>
                </CCol>
              </CRow>

              <br />
              <table className="table table-striped">
                <tbody>
                  {permissions.map((permission_class, index) => (
                    <>
                      <tr key={`class-${index}`}>
                        <td style={{ textTransform: 'uppercase' }}>
                          <h5>
                            <strong>{permission_class.permission_class}</strong>
                          </h5>
                        </td>
                        <td>
                          <CButton
                            color="success"
                            className="btn-sm text-white"
                            onClick={() =>
                              permissionGroupCheckAll(permission_class.permission_class)
                            }
                          >
                            Check All
                          </CButton>
                          <CButton
                            color="danger"
                            className="btn-sm text-white"
                            style={{ marginLeft: '1%' }}
                            onClick={() =>
                              permissionGroupUnCheckAll(permission_class.permission_class)
                            }
                          >
                            Uncheck All
                          </CButton>
                        </td>
                      </tr>
                      {permission_class.group.map((permission_group, index) => (
                        <>
                          <tr key={`group-${index}`}>
                            <td style={{ width: '200px' }}>
                              <label style={{ textTransform: 'capitalize', fontSize: '18px' }}>
                                {permission_group.permission_group.replace(/_/g, ' ')}
                              </label>
                            </td>
                            <td>
                              {permission_group.permissions.map((permission) => (
                                <label
                                  className="control-label"
                                  style={{ margin: '1%', fontSize: '14px' }}
                                >
                                  <input
                                    type="checkbox"
                                    value={permission.id}
                                    className="minimal-red mx-1 permission"
                                    checked={selectedPermissions.includes(permission.id)}
                                    onChange={(ev) => handleChange(ev)}
                                  />
                                  {permission.name}
                                </label>
                              ))}
                            </td>
                          </tr>
                        </>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
              <br />
              {!props.viewOnly && (
                <CButton style={{marginRight:'1%'}} color="primary" onClick={() => save()} disabled={isDisabled}>
                  Save
                </CButton>
              )}
              <CButton color="secondary" className='text-white' onClick={() => props.onClose()}>
                Close
              </CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
