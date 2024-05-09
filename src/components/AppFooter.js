import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter>
      <div>
        <a href="#" target="_blank" rel="noopener noreferrer">
          Conexion ERP
        </a>
        <span className="ms-1">&copy; 2024.</span>
      </div>
      <div className="ms-auto">
        <span className="me-1">Version:</span>
        <a href="#" target="_blank" rel="noopener noreferrer">
          1.0.0
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
