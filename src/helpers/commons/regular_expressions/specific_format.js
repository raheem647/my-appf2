export const all_numeric = (input) => {
    let allNumericRegex = /^[0-9]+$/;
    if (input.match(allNumericRegex)) {
        return input;
    }
    else {
        return 0;
    }
}

export const decimalRegex = /^\d{0,12}(\.\d{0,3})?$/;
export const quantityRegex = /^\d{0,9}(\.\d{0,3})?$/;
export const quantityInputRegex = /^\d{0,10}(\.\d{0,3})?$/;
export const wholeNumberRegex = /^\d{0,9}?$/;