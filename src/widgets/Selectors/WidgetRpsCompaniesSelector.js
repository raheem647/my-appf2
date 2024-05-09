import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetRpsCompaniesSelector({
  value,
  displayValue,
  rps_companies,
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
        options={rps_companies}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Rps Company"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
