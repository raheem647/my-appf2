import React, { useState } from 'react'
import { CButton, CCard, CCardBody, CCol, CForm, CFormInput, CRow } from '@coreui/react'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import lockimg from 'src/views/MyProfile/lock.png'
export default function MyProfile() {
  const [isDisabled, setIsDisabled] = useState(false)
  const [attachments, setAttachments] = useState('')
  const [current_password, setCurrentPassword] = useState('')
  const [password, setNewPassword] = useState('')
  const [password_confirmation, setPasswordConfirmation] = useState('')

  const uploadPicture = () => {
    setIsDisabled(true)

    const formdata = new FormData()
    attachments.map((item) => formdata.append('attachments', item))

    wtApiCall(
      'upload-profile',
      formdata,
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        setIsDisabled(false)
        window.location.reload();
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
    setIsDisabled(false)
  }

  const onChange = (e) => {
    // console.log(e.target.files[0])
    setAttachments(e)
  }

  const resetpassword = () => {
    setIsDisabled(true)
    wtApiCall(
      'reset-password',
      {
        current_password: current_password,
        password: password,
        password_confirmation: password_confirmation,
      },
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        setNewPassword('')
        setCurrentPassword('')
        setPasswordConfirmation('')
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  return (
    <>
      <CCard style={{ backgroundColor: '' }}>
        <CCardBody>
          {/* <CRow>
            <CCol>
              <label>
                <h4>Profile Information</h4>
              </label>
              <br></br>
              <label>Update your account's profile information and email address.</label>
            </CCol>
            <CCol md={6}>
              <CCard>
                <CCardBody>
                  <CForm>
                    <CRow>
                      <CCol md={12}>
                        <div className="form-group">
                          <label>Photo</label>
                          <WidgetMediaUploader
                            onChange={(e) => onChange(e)}
                            attachments={attachments}
                          />
                        </div>
                      </CCol>
                    </CRow>
                    <br />
                    <CButton
                      color="primary"
                      onClick={() => uploadPicture()}
                      style={{ float: 'right' }}
                    >
                      Save
                    </CButton>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow> */}
          <hr></hr>
          <CRow>
           
            <CCol md={6} style={{border:'', paddingTop:'20px'}}>
            <label style={{fontFamily:'Times, Times New Roman, serif', paddingLeft:'20px'}}>
                <h4>Update Password</h4>
              </label>
               <br></br>
              <label style={{fontFamily:'Times, Times New Roman, serif' , paddingLeft:'20px'}}>Ensure your account is using a long, random password to stay secure.</label>
              <br></br>
              <br></br>



                <CCardBody>
                  <CForm>

                    <CRow>
                      <CCol md={12}>
                        
                        <div className="form-group">
                          <label>Current Password</label>
                          <CFormInput
                            type="password"
                            placeholder="Enter Current Password"
                            value={current_password}
                            onChange={(ev) => setCurrentPassword(ev.target.value)}
                          />
                        </div>
                      </CCol>
                      <CCol md={12}>
                        <div className="form-group">
                          <label>New Password</label>
                          <CFormInput
                            type="password"
                            placeholder="Enter New Password"
                            value={password}
                            onChange={(ev) => setNewPassword(ev.target.value)}
                          />
                        </div>
                      </CCol>
                      <CCol md={12}>
                        <div className="form-group">
                          <label>Confirm Password</label>
                          <CFormInput
                            type="password"
                            placeholder="Enter Confirm Password"
                            value={password_confirmation}
                            onChange={(ev) => setPasswordConfirmation(ev.target.value)}
                          />
                        </div>
                      </CCol>
                    </CRow>
                    <br />
                    <CButton
                      color="primary"
                      onClick={() => resetpassword()}
                      style={{ float: 'left' }}
                      disabled={isDisabled}
                    >
                      Save
                    </CButton>
                  </CForm>
                </CCardBody>
              
            </CCol>
            <CCol md={6} style={{textAlign:'center'}}>
              <img style={{width:'75%'}} src={lockimg} alt='Lock Image' />
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>
    </>
  )
}
