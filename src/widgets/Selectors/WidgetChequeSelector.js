import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetChequeSelector({
  value,
  displayValue,
  cheques,
  onChange,
  viewOnly,
  reloadDropdownData,
  size,
  placeholder
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={cheques}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder={placeholder ? placeholder : 'Select Cheque No.'}
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
