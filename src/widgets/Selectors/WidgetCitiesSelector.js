import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetCitiesSelector({
    value,
    viewOnly,
    displayValue,
    cities,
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
                options={cities}
                onChange={(values) => onChange(values)}
                reloadDropdownData={() => reloadDropdownData()}
                placeHolder="Select City"
                showCloudIcon={true}
                size={size}
            />
        </>
    )
}
