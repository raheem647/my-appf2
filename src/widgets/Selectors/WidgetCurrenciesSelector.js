import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetCurrenciesSelector({
  value,
  displayValue,
  currencies,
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
        options={currencies}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Currency"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
