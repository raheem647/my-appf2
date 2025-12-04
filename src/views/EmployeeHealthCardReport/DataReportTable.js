import React, { useState } from 'react'
import { CCol, CRow } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilChevronBottom, cilChevronTop, cilPaperclip } from '@coreui/icons'
import './table.css'
import { wtFormatDate } from 'src/helpers/commons/moment'
import { Link } from 'react-router-dom'

export default function HealthCardReportTable({ reportData, setReportData }) {
  const [sortedKey, setSortedKey] = useState('')
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc',
  })

  // Function to get the attachment link
  const getAttachmentLink = (media) => {
    if (media && media.file_preview_path) {
      return `${process.env.REACT_APP_API_URL || ''}${media.file_preview_path}`;
    }
    return null;
  }

  const sortTable = (key) => {
    let direction = 'asc'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    const sorted = [...reportData].sort((a, b) => {
      const valA = a[key] || '';
      const valB = b[key] || '';
      if (valA < valB) {
        return direction === 'asc' ? -1 : 1
      }
      if (valA > valB) {
        return direction === 'asc' ? 1 : -1
      }
      return 0
    })
    setReportData(sorted)
    setSortedKey(key)
    setSortConfig({ key, direction })
  }

  return (
    <CRow>
      <CCol md={12}>
        <table className="table table-bordered data-table">
          <thead className="thead-dark" style={{ backgroundColor: '#e8e9eb' }}>
            <tr>
              <th onClick={() => sortTable('id')}>Sr</th>
              <th onClick={() => sortTable('id')}>
                ERP ID{' '}
                {sortedKey === 'id' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('full_name')}>
                Full Name
                {sortedKey === 'full_name' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('department.name')}>
                Department
                {sortedKey === 'department.name' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('designation.name')}>
                Designation
                {sortedKey === 'designation.name' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('date_of_birth')}>
                Employee DOB
                {sortedKey === 'date_of_birth' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('date_of_joining')}>
                Date Of Joining
                {sortedKey === 'date_of_joining' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('cnic')}>
                Employee CNIC
                {sortedKey === 'cnic' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('job_status')}>
                Job Status
                {sortedKey === 'job_status' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('card_no')}>
                Card No.
                {sortedKey === 'card_no' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('issuance_date')}>
                Issuance Date
                {sortedKey === 'issuance_date' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('valid_upto')}>
                Valid Upto
                {sortedKey === 'valid_upto' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              {/* <th onClick={() => sortTable('party_name')}>
                Party Name
                {sortedKey === 'party_name' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th> */}
              <th onClick={() => sortTable('relationship')}>
                Relationship
                {sortedKey === 'relationship' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('name')}>
                Family Member Name
                {sortedKey === 'name' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('cnic')}>
                Family Member CNIC
                {sortedKey === 'cnic' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('date_of_birth')}>
                Family Member DOB
                {sortedKey === 'date_of_birth' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th onClick={() => sortTable('occupation')}>
                Occupation
                {sortedKey === 'occupation' && (
                  <CIcon icon={sortConfig.direction === 'asc' ? cilChevronTop : cilChevronBottom} />
                )}
              </th>
              <th style={{ cursor: 'default' }}>
                Attachments
              </th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((employee, index) => {
              const rowspanCount = employee.family_particular.length > 0 ? employee.family_particular.length : 1;

              return (
                <React.Fragment key={employee.id}>
                  <tr>
                    <td rowSpan={rowspanCount}>{index + 1}</td>
                    <td rowSpan={rowspanCount} style={{ color: 'blue' }}>
                      <Link to={`/employee-profile?id=${employee.id}`} target="_blank">
                        {employee.id}
                      </Link>
                    </td>
                    <td rowSpan={rowspanCount} style={{ color: 'blue' }}>
                      <Link to={`/employee-profile?id=${employee.id}`} target="_blank">
                        {employee.full_name}
                      </Link>
                    </td>
                    <td rowSpan={rowspanCount}>{employee.department.name}</td>
                    <td rowSpan={rowspanCount}>{employee.designation.name}</td>
                    <td rowSpan={rowspanCount}>{wtFormatDate(employee.date_of_birth)}</td>
                    <td rowSpan={rowspanCount}>{wtFormatDate(employee.date_of_joining)}</td>
                    <td rowSpan={rowspanCount}>{employee.cnic}</td>
                    <td rowSpan={rowspanCount}>{employee.job_status}</td>
                    <td rowSpan={rowspanCount}>{employee.card_no}</td>
                    <td rowSpan={rowspanCount}>{wtFormatDate(employee.issuance_date)}</td>
                    <td rowSpan={rowspanCount}>{wtFormatDate(employee.valid_upto)}</td>
                    {/* <td rowSpan={rowspanCount}>{employee.party_name}</td> */}

                    {employee.family_particular.length > 0 ? (
                      <>
                        <td>{employee.family_particular[0].relationship}</td>
                        <td>{employee.family_particular[0].name}</td>
                        <td>{employee.family_particular[0].cnic}</td>
                        <td>{wtFormatDate(employee.family_particular[0].date_of_birth)}</td>
                        <td>{employee.family_particular[0].occupation}</td>
                      </>
                    ) : (
                      <>
                        <td>N/A</td>
                        <td>N/A</td>
                        <td>N/A</td>
                        <td>N/A</td>
                        <td>N/A</td>
                      </>
                    )}

                    {/* Attachment column with rowspan */}
                    <td rowSpan={rowspanCount}>
                      {employee.media ? (
                        <a
                          href={getAttachmentLink(employee.media)}
                          download
                          title="Download Attachment"
                        >
                          <CIcon icon={cilPaperclip} style={{ cursor: 'pointer', color: 'blue' }} />
                        </a>
                      ) : (
                        'N/A'
                      )}
                    </td>
                  </tr>

                  {/* Additional rows for remaining family members */}
                  {employee.family_particular.length > 1 &&
                    employee.family_particular.map((item, itemIndex) => {
                      if (itemIndex === 0) return null;

                      return (
                        <tr key={`${employee.id}-family-${itemIndex}`}>
                          {/* All employee and health card columns are covered by rowspan */}
                          <td>{item.relationship}</td>
                          <td>{item.name}</td>
                          <td>{item.cnic}</td>
                          <td>{wtFormatDate(item.date_of_birth)}</td>
                          <td>{item.occupation}</td>
                          {/* Attachment column already covered by rowspan */}
                        </tr>
                      );
                    })
                  }
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </CCol>
    </CRow>
  )
}
