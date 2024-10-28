import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  CContainer,
  CHeader,
  CHeaderDivider,
  CHeaderNav,
  CHeaderToggler,
  CNavLink,
  CNavItem,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMenu } from '@coreui/icons'

import { AppBreadcrumb } from './index'
import { AppHeaderDropdown } from './header/index'
import { logo } from 'src/assets/brand/logo'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import AppBranchDropdown from './header/AppBranchDropdown'

const AppHeader = () => {
  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)
  const authUser = wtGetFromLocalStorage("authUser");
  const branches = wtGetFromLocalStorage("branches");
  const defaultBranchName = wtGetFromLocalStorage("default_branch_name");
  const companyName = wtGetFromLocalStorage("company_name");

  return (
    <CHeader position="sticky" className="mb-4">
      <CContainer fluid>
        <CHeaderToggler
          className="ps-1"
          onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
        >
          <CIcon icon={cilMenu} size="lg" />
        </CHeaderToggler>
        {/* <CHeaderBrand className="mx-auto d-md-none" to="/">
          <CIcon icon={logo} height={48} alt="Logo" />
        </CHeaderBrand> */}
        <CHeaderNav className="d-none d-md-flex me-auto">
          <CNavItem>
            <CNavLink to="/dashboard" component={NavLink}>
              Dashboard
            </CNavLink>
          </CNavItem>

        </CHeaderNav>

        {!authUser.is_admin && (
          <CHeaderNav className="d-md-flex align-items-center">
            <strong>Currently Logged In: <span style={{ color: 'blue' }}>{companyName}-{defaultBranchName}</span></strong>
          </CHeaderNav>
        )}
        <CHeaderNav className="ms-3 d-flex align-items-center">
          <strong>{authUser.name}</strong>
          <AppHeaderDropdown authUser={authUser} branches={branches} />
        </CHeaderNav>
      </CContainer>
      <CHeaderDivider />
      <CContainer fluid>
        <AppBreadcrumb />
      </CContainer>
    </CHeader>
  )
}

export default AppHeader
