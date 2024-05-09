import React from 'react'
import moment from 'moment'

import HttpHelper from './helpers/httpHelper'
import { wtGetFromLocalStorage } from './helpers/commons/LocalStorage'

// Cannot use connect/props here because it is generating a strange error
// const reduxState = window.reduxStore ? window.reduxStore.getState() : null;

class Base extends React.Component {
  /**
   * Helper for centralized api calls through http.
   */
  httpRequest = new HttpHelper()
  /**
   * Helper for moment
   * */
  moment = moment

  constructor(props) {
    super(props)

    const authUser = wtGetFromLocalStorage('authUser', null)
  }
}

export default Base
