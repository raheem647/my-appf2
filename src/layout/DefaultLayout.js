import React, { useEffect } from 'react'
import { AppContent, AppSidebar, AppFooter, AppHeader } from '../components/index'
import { CButton, CToast, CToastBody, CToastClose, CToaster, CToastHeader } from '@coreui/react'
import { connect, useSelector } from 'react-redux'
import { wtLoadLoggedInData } from 'src/helpers/commons/utils'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'

const DefaultLayout = () => {



  const errorMessages = useSelector((state) => state.errorMessages)
  const successMessages = useSelector((state) => state.successMessages)

  const discardErrorMsg = (dex) => {
    const reduxDispatch = window.reduxStore.dispatch
    const msgs = errorMessages.slice()
    msgs.splice(dex, 1)
    reduxDispatch({ type: 'set', errorMessages: msgs })
  }

  const discardSuccessMsg = (dex) => {
    const reduxDispatch = window.reduxStore.dispatch

    const msgs = successMessages.slice()
    msgs.splice(dex, 1)
    reduxDispatch({ type: 'set', successMessages: msgs })
  }

  useEffect(() => {
    //call logged in api again to update user (user rights)
    const authToken = wtGetFromLocalStorage('authToken', '');
    if (authToken !== null && authToken !== '' && typeof authToken !== 'undefined') {
      wtLoadLoggedInData();
    }
  }, [])

  return (
    <div>
      <CToaster placement="top-end">
        {errorMessages.length > 0 &&
          errorMessages.map((eMsg, eDex) => (
            <CToast
              animation={true}
              autohide={true}
              visible={true}
              key={eDex}
              color="danger"
              onClick={() => discardErrorMsg(eDex)}
            >
              <CToastBody className="text-white">
                <CToastClose className="me-2 m-auto" white style={{ float: 'right' }} />
                <h4>
                  <strong>Error!</strong>
                </h4>
                {eMsg}
              </CToastBody>
            </CToast>
          ))}

        {successMessages.length > 0 &&
          successMessages.map((eMsg, eDex) => (
            <CToast key={eDex} animation={true} autohide={true} visible={true} color="success">
              <CToastBody className="text-white">
                <CToastClose
                  className="me-2 m-auto"
                  white
                  style={{ float: 'right' }}
                  onClick={() => discardSuccessMsg(eDex)}
                />
                <h4>
                  <strong>Success!</strong>
                </h4>
                {eMsg}
              </CToastBody>
            </CToast>
          ))}
      </CToaster>
      <div>
        <AppSidebar />
        <div className="wrapper d-flex flex-column min-vh-100 bg-light">
          <AppHeader />
          <div className="body flex-grow-1 px-3">
            <AppContent />
          </div>
          <AppFooter />
        </div>
      </div>
    </div>
  )
}


export default DefaultLayout
