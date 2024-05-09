import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetSaleOrderDeliverySelector({
  value,
  displayValue,
  sale_order_deliveries,
  onChange,
  reloadDropdownData,
  viewOnly,
  size,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={sale_order_deliveries}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select SOD"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
