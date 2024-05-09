import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CFormInput,
  CFormTextarea,
  CInputGroup,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetGlClassSelector from 'src/widgets/Selectors/WidgetItemSelector'
import BaseListing from 'src/BaseListings'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import GlClasses from '../GlClasses/GlClasses'

export default function Form({
  editId,
  isEdit,
  visible,
  gl_classes,
  onClose,
  viewOnly,
  isParent,
  parentId,
  reloadGlClasses,
  addChild = false
}) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(isParent ? false : true)
  const [GlClassId, setGlClassId] = useState(0)
  const [GlClassName, setGlClassName] = useState('')
  const [parentAccount, setParentAccount] = useState('')
  const [breadcrumbCode, setBreadcrumbCode] = useState('')
  const [name, setName] = useState('')
  const [Code, setCode] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      '/accounts' + (editId > 0 ? '/' + editId : ''),
      {
        nature: GlClassId,
        isParent: isParent,
        name: name,
        code: Code,
        breadcrumb_code: breadcrumbCode,
        parent_account_id: parentId,
        level: 1,
      },
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose(false)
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

  const getData = () => {

    if (!isParent) {
      setIsLoading(true)
      wtApiCall(
        `/accounts/${editId ? editId : parentId}`,
        {
          addChild: addChild
        },
        'get',
        (response) => {
          const { data } = response
          setParentAccount(data.parent_account_name)
          setGlClassId(data.gl_class_id)
          setGlClassName(data.gl_class_name)
          setBreadcrumbCode(data.code)
          if (viewOnly || isEdit) {
            setCode(data.code)
            setName(data.name)
          }

          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const changeValues = (key, val) => {
    if (key === 'gl_class_id') {
      setGlClassId(val.value)
      setGlClassName(val.label)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) return Loading

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Gl Accounts</CModalTitle>
          <CCloseButton white onClick={() => onClose(true)} />
        </CModalHeader>
        <CModalBody>
          {!isParent && parentAccount && (
            <div className="form-group" style={{ padding: '2%' }}>
              <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>Parent Account:</label>
              <CFormInput placeholder="Enter Code" value={parentAccount} disabled={true} />
            </div>
          )}
          {/* {!isParent && !parentAccount && breadcrumbCode && (
            <div className="form-group" style={{ padding: '2%' }}>
              <label style={{ fontWeight: 'bold', marginBottom:'3px' }}>Code</label>
              <CFormInput placeholder="Enter Code" value={breadcrumbCode} disabled={true} />
            </div>
          )} */}
          <div className="form-group" style={{ padding: '2%' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>Nature: *</label>
            {/* <WidgetGlClassSelector
              gl_classes={gl_classes}
              displayValue={GlClassName}
              value={GlClassId}
              placeHolder="Select Nature"
              onChange={(values) => changeValues('gl_class_id', values)}
              reloadDropdownData={() => reloadGlClasses()}
              viewOnly={isParent ? false : true}
            /> */}
            <WidgetSelector
              selectedValue={GlClassId}
              options={gl_classes}
              displayValue={GlClassName}
              placeHolder={"Select Nature"}
              onChange={(values) => changeValues('gl_class_id', values)}
              showCloudIcon={false}
              viewOnly={isParent ? false : true}
            />
            {errors.nature && <ErrorMessage messages={errors.nature} />}
          </div>
          <div className="form-group" style={{ padding: '2%' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>Code: *</label>
            <CFormInput
              placeholder="Enter Code"
              value={Code}
              onChange={(ev) => setCode(ev.target.value)}
              disabled={viewOnly}
              className={errors.code ? 'is-invalid' : ''}
              type="number"
            />
            {errors.code && <ErrorMessage messages={errors.code} />}
          </div>
          <div className="form-group" style={{ padding: '2%' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>Name: *</label>
            <CFormInput
              placeholder="Enter Name"
              value={name}
              onChange={(ev) => setName(ev.target.value)}
              disabled={viewOnly}
              className={errors.name ? 'is-invalid' : ''}
              type="text"
            />
            {errors.name && <ErrorMessage messages={errors.name} />}
          </div>
        </CModalBody>
        <CModalFooter>
          {!viewOnly && (
            <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
              Save
            </CButton>
          )}
          <CButton color="secondary" onClick={() => onClose(true)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
