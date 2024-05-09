import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetGlAccountSelector({
  value,
  displayValue,
  gl_accounts,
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
        options={gl_accounts}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Bank"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
