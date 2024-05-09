import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { CSidebar, CSidebarBrand, CSidebarNav, CSidebarToggler } from '@coreui/react'
import CIcon from '@coreui/icons-react'

import { AppSidebarNav } from './AppSidebarNav'

import { logoNegative } from 'src/assets/brand/logo-negative'
import { sygnet } from 'src/assets/brand/sygnet'

import SimpleBar from 'simplebar-react'
import 'simplebar/dist/simplebar.min.css'

// sidebar nav config
import navAdmin from './_nav-admin'
import navSuper from './_nav-super'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import { Scrollbar } from 'react-scrollbars-custom'

const AppSidebar = () => {
  const dispatch = useDispatch()
  const unfoldable = useSelector((state) => state.sidebarUnfoldable)
  const sidebarShow = useSelector((state) => state.sidebarShow)
  const authUser = wtGetFromLocalStorage("authUser");

  return (
    <CSidebar
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
      <CSidebarBrand className="d-none d-md-flex" to="/">
        <label className="sidebar-brand-full" style={{ fontSize: "20px", fontFamily: "serif" }}>CONEXION ERP</label>
        {/* <CIcon className="sidebar-brand-full" icon={logoNegative} height={35} /> */}
      </CSidebarBrand>
      <CSidebarNav>
        {/* <SimpleBar>
          <AppSidebarNav items={authUser.is_admin ? navSuper : navAdmin} />
        </SimpleBar> */}
        <Scrollbar>
          <AppSidebarNav items={authUser.is_admin ? navSuper : navAdmin} />
        </Scrollbar>
      </CSidebarNav>
      <CSidebarToggler
        className="d-none d-lg-flex"
        onClick={() => dispatch({ type: 'set', sidebarUnfoldable: !unfoldable })}
      />
    </CSidebar>
  )
}

export default React.memo(AppSidebar)
