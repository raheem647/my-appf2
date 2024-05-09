import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetShiftSelector({
  value,
  displayValue,
  shifts,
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
        options={shifts}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Shift"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
