import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetCountrySelector({
    value,
    viewOnly,
    displayValue,
    countries,
    onChange,
    reloadDropdownData,
    size
}) {
    return (
        <>
            <WidgetSelector
                viewOnly={viewOnly || false}
                selectedValue={value}
                displayValue={displayValue}
                options={countries}
                onChange={(values) => onChange(values)}
                reloadDropdownData={() => reloadDropdownData()}
                placeHolder="Select Country"
                showCloudIcon={true}
                size={size}
            />
        </>
    )
}
