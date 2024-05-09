import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetSaleOrderSelector({
  value,
  displayValue,
  sale_orders,
  onChange,
  reloadDropdownData,
  viewOnly,
  size,
  placeHolder = "Select SOD"
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={sale_orders}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder={placeHolder}
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
