import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetTaxHeadSelector({
  value,
  displayValue,
  tax_heads,
  onChange,
  viewOnly,
  reloadDropdownData,
  size,
  placeHolder
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={tax_heads}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder={placeHolder}
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
