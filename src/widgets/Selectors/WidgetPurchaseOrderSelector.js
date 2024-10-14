import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetPurchaseOrderSelector({
  value,
  displayValue,
  purchase_orders,
  onChange,
  reloadDropdownData,
  viewOnly,
  size,
  placeHolder = "Select PO"
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={purchase_orders}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder={placeHolder}
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
