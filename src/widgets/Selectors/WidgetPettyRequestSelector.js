import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetBankSelector({
  value,
  displayValue,
  petty_request,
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
        options={petty_request}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Petty Request"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
