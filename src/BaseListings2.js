import { wtApiCall } from "./helpers/commons/ApiWrapper";
import { wtGetFromLocalStorage } from "./helpers/commons/LocalStorage";
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from "./helpers/commons/notifications";
export const hasRights = (name) => {
    const userRights = wtGetFromLocalStorage("rights");
    return userRights.includes(name);
}

export const deleteData = (entity, id, callBackFunction) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
        wtApiCall(entity + '/' + id,
            {},
            'delete',
            (response) => {
                lzNotifySuccessMessage(response.data);
                callBackFunction();
            },
            (error) => {
                lzNotifyErrorMessageFromResult(error)
            })
    }
}

export const dropdownData = (dropdownNames, extraCallParams = {}) => {

    Object.assign(extraCallParams, { dropdown_names: dropdownNames });

    wtApiCall(
        'dropdown',
        extraCallParams,
        "get",
        (result) => {
            if (result != null) {
                if (result.data.length > 0) {
                    let dropdowns = dropdownNames.split(',');
                    for (let i = 0; i < result.data.length; i++) {
                        let dropdownName = dropdowns[i];
                        this.setState({ [dropdownName]: result.data[i][dropdownName] });
                    }
                }
            }
        },
        (result) => {
            lzNotifyErrorMessageFromResult(result);
        }
    );
}
