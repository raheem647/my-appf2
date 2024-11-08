import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetGoodsReceivedNoteSelector({
  value,
  displayValue,
  goods_received_notes,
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
        options={goods_received_notes}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select GRN"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
