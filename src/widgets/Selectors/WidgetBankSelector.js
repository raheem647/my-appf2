import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetBankSelector({
  value,
  displayValue,
  banks,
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
        options={banks}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Bank"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
