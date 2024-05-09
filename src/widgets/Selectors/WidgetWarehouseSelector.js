import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetWarehouseSelector({
  value,
  displayValue,
  warehouses,
  onChange,
  viewOnly,
  reloadDropdownData,
  size,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={warehouses}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Warehouses"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
