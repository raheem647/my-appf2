import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import Select from 'react-select'
import Loading from 'src/helpers/commons/loader'

export default function PurchaseOrderModal({ visible, onClose, quotationId, reloadData }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [selectedPurchaseOrders, setSelectedPurchaseOrders] = useState([])
  const [branchId, setBranchId] = useState(0)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const resetForm = () => {
    setSelectedPurchaseOrders([])
    setPurchaseOrders([])
    setErrors({})
    setBranchId(0)
    reloadData()
  }

  const save = () => {
    if (selectedPurchaseOrders.length === 0) {
      lzNotifyErrorMessageFromResult('Please select at least one purchase order')
      return
    }

    setIsDisabled(true)
    wtApiCall(
      `item-quotations/purchase-order`,
      {
        item_quotation_id: quotationId,
        purchase_order_ids: selectedPurchaseOrders.map((po) => po.value),
      },
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        resetForm() // ✅ Clear dropdown & state
        onClose(false)
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      }
    )
  }

  const getData = () => {
    if (!quotationId) {
      console.error('No quotationId provided')
      return
    }

    setIsLoading(true)
    wtApiCall(
      `item_quotations/${quotationId}`,
      {},
      'get',
      (response) => {
        const { data } = response
        setBranchId(data.branch_id)
        if (data.branch_id) {
          loadPurchaseOrders(data.branch_id)
        }
        if (data.purchase_orders.length) {
          let selectedOptions = []
          data.purchase_orders.map(item => selectedOptions.push({ label: item.code, value: item.id }))
          setSelectedPurchaseOrders(selectedOptions)
        } else {
          setSelectedPurchaseOrders([])
        }
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      }
    )
  }

  const loadPurchaseOrders = (branchId) => {
    if (!branchId) return

    wtApiCall(
      'dropdown',
      { branch_id: branchId, dropdown_names: 'purchase_orders' },
      'get',
      (response) => {
        const purchaseOrdersData = response.data[0]?.purchase_orders || []
        setPurchaseOrders(purchaseOrdersData)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      }
    )
  }

  const handlePurchaseOrderChange = (selectedOptions) => {
    setSelectedPurchaseOrders(selectedOptions)
    setErrors({ ...errors, purchase_order_ids: null })
  }

  useEffect(() => {
    if (visible) {
      getData()
    }
  }, [visible])

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Select Purchase Orders</CModalTitle>
        <CCloseButton white onClick={() => onClose(true)} />
      </CModalHeader>

      <CModalBody>
        {isLoading ? Loading : (
          <div className="form-group">
            <label>Purchase Orders *</label>
            <Select
              isMulti
              options={purchaseOrders}
              value={selectedPurchaseOrders}
              onChange={handlePurchaseOrderChange}
              className={errors.purchase_order_ids ? 'is-invalid' : ''}
              placeholder="Select Purchase Orders"
            />
            {errors.purchase_order_ids && (
              <ErrorMessage messages={errors.purchase_order_ids} />
            )}
          </div>
        )}
      </CModalBody>
      <CModalFooter>
        <CButton
          color="primary"
          disabled={isDisabled || selectedPurchaseOrders.length === 0}
          onClick={save}
        >
          Save
        </CButton>
        <CButton color="secondary" onClick={() => onClose(true)}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
