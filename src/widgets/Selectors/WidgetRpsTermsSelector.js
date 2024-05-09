import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetRpsTermsSelector({
  value,
  displayValue,
  rps_terms,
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
        options={rps_terms}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Rps Term"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
