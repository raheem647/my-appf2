import { CNav, CNavItem, CNavLink } from '@coreui/react'
import React from 'react'
import tabs from './tabs.css'
import CIcon from '@coreui/icons-react'
// import { cilUser } from '@coreui/icons';
// import { cilPeople  } from '@coreui/icons';
import {
  cilUser,
  cilUserFollow,
  cilDollar,
  cilCheck,
  cilFile,
  cilBookmark,
  cilBriefcase,
  cilCalendar,
  cilClock,
  cilLeaf,
  cilInfo,
  cilEducation,
  cilUserFemale,
} from '@coreui/icons'
export default function EmployeeTabs({ currentTab, setCurrentTab }) {
  return (
    <>
      <CNav className="Alltabs" variant="pills small">
        <CNavItem>
          <CNavLink
            active={currentTab === 1}
            onClick={() => setCurrentTab(1)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilUser} size="lg" /> Basic
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 2}
            onClick={() => setCurrentTab(2)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilUserFollow} size="lg" /> Family
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 3}
            onClick={() => setCurrentTab(3)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilUserFemale} size="lg" /> Next Of Kin
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 4}
            onClick={() => setCurrentTab(4)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilBriefcase} size="lg" /> Work
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 5}
            onClick={() => setCurrentTab(5)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilEducation} size="lg" /> Education
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 6}
            onClick={() => setCurrentTab(6)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilBookmark} size="lg" /> Reference
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 7}
            onClick={() => setCurrentTab(7)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilFile} size="lg" /> Documents
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 8}
            onClick={() => setCurrentTab(8)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilDollar} size="lg" /> Salary
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 9}
            onClick={() => setCurrentTab(9)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilCalendar} size="lg" /> Leave
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 10}
            onClick={() => setCurrentTab(10)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilCheck} size="lg" /> Attendance
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={currentTab === 11}
            onClick={() => setCurrentTab(11)}
            style={{ cursor: 'pointer' }}
          >
            <CIcon icon={cilCheck} size="lg" /> Evaluations
          </CNavLink>
        </CNavItem>
      </CNav>
      <br />
    </>
  )
}
