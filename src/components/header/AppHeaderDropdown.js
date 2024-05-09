import React from 'react'
import {
  CAvatar,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CDropdownHeader
} from '@coreui/react'
import {
  cilAccountLogout,
  cilLockLocked,
  cilUser,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { doLogout } from 'src/helpers/commons/ApiWrapper'
import { useNavigate } from 'react-router-dom'
import { wtGetFromLocalStorage, wtSaveToLocalStorage } from 'src/helpers/commons/LocalStorage'
import BaseListing from 'src/BaseListings'

const AppHeaderDropdown = ({ authUser, branches }) => {
  const navigate = useNavigate()
  const Base = new BaseListing();
  const default_branch_id = wtGetFromLocalStorage("default_branch_id");
  const changeBranch = (branchId, branchName) => {
    wtSaveToLocalStorage("default_branch_id", branchId)
    wtSaveToLocalStorage("default_branch_name", branchName)
    window.location.reload();
  }
  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0" caret={false}>
        <CAvatar src={authUser.profile_photo_url} size="md" />
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        {authUser.employee_id !== null && (
          <CDropdownItem onClick={() => navigate(`/employee-profile?id=${authUser.employee_id}`)} style={{ cursor: 'pointer' }}>
            <CIcon icon={cilUser} className="me-2" />
            My Profile
          </CDropdownItem>
        )}
        {!authUser.is_admin && (
          <CDropdownHeader className="bg-light fw-semibold py-2">Branches</CDropdownHeader>
        )}
        {Base.hasRights("View All Branches") && (
          <CDropdownItem onClick={() => changeBranch(-1, "All Branches")} style={{ cursor: 'pointer' }} disabled={-1 === default_branch_id ? true : false}>
            {"All Branches"}
          </CDropdownItem>
        )}
        {branches.map((item) => (
          <CDropdownItem onClick={() => changeBranch(item.id, item.name)} style={{ cursor: 'pointer' }} disabled={item.id === default_branch_id ? true : false}>
            {item.name}
          </CDropdownItem>
        ))}
        <CDropdownHeader className="bg-light fw-semibold py-2">Account</CDropdownHeader>
        <CDropdownItem onClick={() => navigate(`/my-profile`)} style={{ cursor: 'pointer' }}>
          <CIcon icon={cilLockLocked} className="me-2" />
          Change Password
        </CDropdownItem>
        <CDropdownItem onClick={doLogout} style={{ cursor: 'pointer' }}>
          <CIcon icon={cilAccountLogout} className="me-2" />
          Logout
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
