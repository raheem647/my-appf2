import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetCashAccountSelector({
  value,
  displayValue,
  cash_accounts,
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
        options={cash_accounts}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Cash Account"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
