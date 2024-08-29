import { Form, Input } from 'antd'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetProjectSelector from '../../widgets/Selectors/WidgetProjectSelector'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function ProjectEditForm({ visible, onClose, employeeId }) {
  const Base = new BaseListing()
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState()
  const [ProjectName, setProjectName] = useState('')
  const [effective_date, setEffectiveDate] = useState('')
  const [attachments, setAttachments] = useState([])
  const [remarks, setRemarks] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)
  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'project_id') {
      setProjectId(val)
      if (val === null) {
        setProjectName('')
      }
      
    }
  }

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('project_id', projectId)
    formdata.append('employee_id', employeeId)
    wtApiCall(
      'edit_project/',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const onChange = (e) => {
    setAttachments(e)
  }

  useEffect(() => {
    Base.dropdownData('projects', {}, [setProjects], 1)
  }, [])
  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Edit Project</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <Form>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Project:</label>
           
               <WidgetProjectSelector
                      onChange={(value) => changeValues('project_id', value)}
                      data={projects}
                      displayValue={ProjectName}
                      value={projectId}
                      // viewOnly={viewOnly}
                      reloadDropdownData={() =>
                        Base.dropdownData('projects', {}, [setProjects], 1)
                      }
                    />
              {errors.project_id && <ErrorMessage messages={errors.project_id} />}
            </div>
          
          </Form>
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" onClick={() => save()}>
            Save
          </CButton>
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
