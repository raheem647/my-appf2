import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetLeaveTypeSelector({
  value,
  displayValue,
  leave_types,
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
        options={leave_types}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Leave Type"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
