import { MultiRequestHttpHelper } from "../../httpHelper";
import { wtGetFromLocalStorage } from "../LocalStorage";

export const wtMultiApiCall = (multiRequests = [], successCallback = function () { }, failureCallback = function () { }, regardless = function () { }) => {

  // Get state and dispatch from redux store
  const reduxState = window.reduxStore ? window.reduxStore.getState() : null;
  let requests = [];
  for (let i = 0; i < multiRequests.length; i++) {

    // Build headers to send
    const headers = {
      'Content-type': 'application/json',
    };

    let url = multiRequests[i].url;

    let method = multiRequests[i].method;

    let data = multiRequests[i].data;
    data.__branchId = wtGetFromLocalStorage('branchId', 0);
    data.__fiscalYearId = wtGetFromLocalStorage('fiscalYearId', 0);

    // Special handling for laravel resources
    if ('get' === method || 'post' === method) {
      data._method = method;
    }
    else {
      // this goes for methods like patch, put, delete, etc.
      data._method = method;
      method = 'post';
    }

    // Attach auth token if exists
    if (reduxState && reduxState.authToken && reduxState.authToken !== '') {
      headers.Authorization = 'Bearer ' + reduxState.authToken;
    }

    // Build settings for the call
    let settings = {
      url,
      headers,
      data,
      timeout: 90000
    };

    if (method === 'get') {
      settings['params'] = data;
    }
    else {
      settings['data'] = data;
    }

    // Set failure callback if not set already
    if (!failureCallback) {
      failureCallback = (result) => {
        console.log(result);
      };
    }

    requests.push({
      method: method,
      settings: settings,
    });
  }
  let multiRequestHttpHelper = new MultiRequestHttpHelper(requests, successCallback, failureCallback, regardless);

  multiRequestHttpHelper.hit();
};
