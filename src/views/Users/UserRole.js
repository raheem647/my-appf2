import {
  CButton,
  CInputGroup,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import { get } from 'jquery'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import WidgetRoleSelector from 'src/widgets/Selectors/WidgetRoleSelector'

export default function UserRole({ visible, setVisible, userId }) {
  const Base = new BaseListing()
  const [roles, setRoles] = useState([])
  const [roleId, setRoleId] = useState(0)
  const [roleName, setRoleName] = useState('')
  const getData = () => {
    wtApiCall(
      'users/role/' + userId,
      {},
      'get',
      (response) => {
        setRoles(response.data.roles)
      },
      (error) => {
       lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const save = () => {
    wtApiCall(
      '/users/role/' + userId,
      {
        role_id: roleId,
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        setVisible()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (val) => {
    setRoleId(val.value)
    setRoleName(val.label)
  }
  useEffect(() => {
    getData()
  }, [])
  return (
    <>
      <CModal backdrop={'static'} className="fade" visible={visible} onClose={() => setVisible()}>
        <CModalHeader onClose={() => setVisible(false)}>
          <CModalTitle>Assign Role</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CInputGroup>
            <label>Role</label>
            <WidgetRoleSelector
              roles={roles}
              value={roleId}
              displayValue={roleName}
              onChange={(values) => changeValues(values)}
              reloadDropdownData={() => getData}
            />
          </CInputGroup>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisible()}>
            Close
          </CButton>
          <CButton color="primary" onClick={() => save()}>
            Save changes
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
