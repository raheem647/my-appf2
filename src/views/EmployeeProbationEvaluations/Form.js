import React, { useEffect, useState } from 'react'
import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CCol,
  CRow,
  CCard,
  CCardBody,
  CForm,
} from '@coreui/react'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { QuestionsOptions, RecommendedActionOptions } from 'src/helpers/commons/dropdownOptions'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from 'src/helpers/commons/loader'

export default function ProbationEvaluationForm({ visible, onClose, employeeData, viewOnly=false,editId=0 }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [employee,setEmployee]=useState(employeeData)

  const [errors, setErrors] = useState(null)

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_probation_evaluations',
      formData,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'employee_probation_evaluations/' + editId,
        {},
        'get',
        (response) => {
          setformData(response.data)
          setEmployee(response.data.employee)
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message)
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const [formData, setformData] = React.useState({
    quantity_of_work: 0,
    quality_of_work: 0,
    job_knowledge: 0,
    dependability: 0,
    communication: 0,
    taking_initiative: 0,
    problem_solving_skills: 0,
    working_relationship: 0,
    capacity_to_develop: 0,
    recommended_action: '',
    remarks: '',
    termination_effective_date: '',
    termination_details: '',
    extended_probation: '',
    extended_details: '',
    demotion: '',
    demotion_details: '',
    employee_id: employee ? employee.id : 0,
    branch_id: employee ? employee.branch_id : 0,
  })


  const onChange = (key, value) => {
    let ratings = { ...formData }
    ratings[key] = value.value
    setformData(ratings)
  }

  const getTotalRating = () => {
    const {
      quantity_of_work,
      quality_of_work,
      job_knowledge,
      dependability,
      communication,
      taking_initiative,
      problem_solving_skills,
      working_relationship,
      capacity_to_develop,
    } = formData
    let total =
      parseInt(quantity_of_work) +
      parseInt(quality_of_work) +
      parseInt(job_knowledge) +
      parseInt(dependability) +
      parseInt(communication) +
      parseInt(taking_initiative) +
      parseInt(problem_solving_skills) +
      parseInt(working_relationship) +
      parseInt(capacity_to_develop)
    return total
  }

  useEffect(() => {
    getData()
  }, [])
 if (isLoading) {
    return Loading
  }
  return (
    <CModal backdrop="static" visible={visible} onClose={onClose} size="xl">
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Probation Evaluation Form</CModalTitle>
        <CCloseButton white onClick={onClose} />
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol md={12}>
            <CCard style={{ borderColor: 'orange' }}>
              <CCardBody>
                <CForm>
                  <CRow>
                    <CCol md={3}>
                      <label>
                        <b>Id:</b>&nbsp;<span style={{ color: '#046ecc' }}>{employee ?employee.id : ''}</span>
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Employee Name:</b>&nbsp;
                        <span style={{ color: '#046ecc' }}>
                          {employee ? employee.first_name : '' || 'Employee Name'} {employee ?employee.last_name : '' || ''}
                        </span>
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Designation:</b>&nbsp;
                        <span style={{ color: '#046ecc' }}>{employee ?employee.designation.name : ''}</span>
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Department:</b>&nbsp;
                        <span style={{ color: '#046ecc' }}>{employee ?employee.department.name : ''}</span>
                      </label>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol md={3}>
                      <label>
                        <b>Date of Joining:</b>&nbsp;
                        <span style={{ color: '#046ecc' }}>{employee ?employee.date_of_joining : ''}</span>
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Location:</b>&nbsp;
                        <span style={{ color: '#046ecc' }}>{employee ?employee.branch.name : ''}</span>
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Probation End Period:</b>&nbsp;
                      </label>
                    </CCol>
                    <CCol md={3}>
                      <label>
                        <b>Confirmation Due Date:</b>&nbsp;
                      </label>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
        <div style={{ padding: '10px' }}>
          <table
            width="100%"
            // border="0"
            className="table table-striped"
            style={{
              marginTop: '16px',
              borderCollapse: 'collapse',
              fontFamily: 'Arial, sans-serif',
            }}
          >
            <tbody>
              <tr>
                <th style={{ width: '70px' }}>KNOWLEDGE, SKILLS & ABILITY – KSA’s</th>
                <th style={{ width: '24px' }}>RATING FACTORS</th>
                <th style={{ width: '6px' }}>RATING</th>
              </tr>
              <tr>
                <td>
                  <strong>Quantity of work:</strong>
                  The extent to which the employee accomplishes assigned work within a specified
                  time period against the expectations set by the supervisor.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.quantity_of_work}
                    onChange={(value) => onChange('quantity_of_work', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.quantity_of_work}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Quality of work:</strong>
                  The extent to which the employees work is well executed, thorough, effective and
                  accurate.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.quality_of_work}
                    onChange={(value) => onChange('quality_of_work', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.quality_of_work}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Job Knowledge:</strong>
                  The extent to which the employee knows and demonstrates job relevant knowledge and
                  essential skills.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.job_knowledge}
                    onChange={(value) => onChange('job_knowledge', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.job_knowledge}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Dependability:</strong>
                  Degree to which employee is reliable and dependable in performing job-related
                  tasks, finishing assigned projects, meeting deadlines and appointments.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.dependability}
                    onChange={(value) => onChange('dependability', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.dependability}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Communication:</strong>
                  The extent to which employee’s performance in exchanging information with others
                  is effective, timely, clear, concise, logical, and in organized manner.
                  Communications includes listening, speaking, writing, presenting, and sharing of
                  information.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.communication}
                    onChange={(value) => onChange('communication', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.communication}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Taking Initiative:</strong>
                  The extent to which the employee is self-directed, resourceful, and creative in
                  performing job duties individually or in a team.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.taking_initiative}
                    onChange={(value) => onChange('taking_initiative', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.taking_initiative}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Problem Solving Skills:</strong>
                  The ability to solve problems in an effective and timely manner without any
                  impediments.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.problem_solving_skills}
                    onChange={(value) => onChange('problem_solving_skills', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.problem_solving_skills}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Working Relationship:</strong>
                  Ability to work with others in a professional and friendly manner.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.working_relationship}
                    onChange={(value) => onChange('working_relationship', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.working_relationship}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Capacity to develop:</strong>
                  The extent to which the employee demonstrates the ability and willingness to
                  accept new/more complex duties/responsibilities.
                </td>
                <td>
                  <WidgetSelector
                    options={QuestionsOptions}
                    placeholder="Please Select"
                    selectedValue={formData.capacity_to_develop}
                    onChange={(value) => onChange('capacity_to_develop', value)}
                    viewOnly={viewOnly}
                  />
                </td>
                <td>
                  <b style={{ color: 'blue' }} readOnly={viewOnly}>
                    {formData !== null ? `${formData.capacity_to_develop}/5` : ''}
                  </b>
                </td>
              </tr>
              <tr>
                <td></td>
                <td></td>
                <td>
                  <b readOnly={viewOnly}>Total Rating:</b> {getTotalRating()} / 45
                </td>
              </tr>
            </tbody>
          </table>

          <br />
          <span>
            <b>Remarks</b>
          </span>
          <textarea
            className="form-control"
            style={{ resize: 'none' }}
            onChange={(event) => onChange('remarks', event.target)}
            readOnly={viewOnly}
            value={formData.remarks}
          />
          <CRow>
            <CCol md={5}>
              <span>
                <b>Recommended Action on Probationary Status:</b>
              </span>
              <WidgetSelector
                options={RecommendedActionOptions}
                placeHolder={'Please Select'}
                selectedValue={formData.recommended_action}
                onChange={(values) => onChange('recommended_action', values)}
                viewOnly={viewOnly}
              />
            </CCol>
            {formData.recommended_action === 'Termination of employment' && (
              <CCol md={4}>
                <span>
                  <b>Termination Effective Date:</b>
                </span>
                <input
                  className="form-control"
                  type="date"
                  onChange={(event) => onChange('termination_effective_date', event.target)}
                  readOnly={viewOnly}
                  value={formData.termination_effective_date}
                />
              </CCol>
            )}
            {formData.recommended_action === 'Extension of probationary period' && (
              <CCol md={4}>
                <span>
                  <b>Extended Probation Period Up to:</b>
                </span>
                <input
                  className="form-control"
                  type="date"
                  onChange={(event) => onChange('extended_probation', event.target)}
                  readOnly={viewOnly}
                  value={formData.extended_probation}
                />
              </CCol>
            )}
            {formData.recommended_action === 'Demotion' && (
              <CCol md={4}>
                <span>
                  <b>Demotion From:</b>
                </span>
                <input
                  className="form-control"
                  type="date"
                  onChange={(event) => onChange('demotion', event.target)}
                  readOnly={viewOnly}
                  value={formData.demotion}
                />
              </CCol>
            )}
          </CRow>
          {formData.recommended_action === 'Termination of employment' && (
            <div>
              <span>
                <b>Provide Details About Termination:</b>
              </span>
              <textarea
                className="form-control"
                style={{ resize: 'none' }}
                onChange={(event) => onChange('termination_details', event.target)}
                readOnly={viewOnly}
                value={formData.termination_details}
              />
            </div>
          )}
          {formData.recommended_action === 'Extension of probationary period' && (
            <div>
              <span>
                <b>Provide Details About Probation To Be Extended:</b>
              </span>
              <textarea
                className="form-control"
                style={{ resize: 'none' }}
                onChange={(event) => onChange('extended_details', event.target)}
                readOnly={viewOnly}
                value={formData.extended_details}
              />
            </div>
          )}
          {formData.recommended_action === 'Demotion' && (
            <div>
              <span>
                <b>Provide Details About Demotion:</b>
              </span>
              <textarea
                className="form-control"
                style={{ resize: 'none' }}
                onChange={(event) => onChange('demotion_details', event.target)}
                readOnly={viewOnly}
                value={formData.demotion_details}
              />
            </div>
          )}
        </div>
      </CModalBody>

      <CModalFooter>
        <CButton color="primary" onClick={save}>
          Save
        </CButton>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
