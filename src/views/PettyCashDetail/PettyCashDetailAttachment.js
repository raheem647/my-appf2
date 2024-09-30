import { Form, Input } from 'antd'
import {
    CModal,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CCloseButton,
    CButton,
    CModalFooter,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'
import UploaderModal from './UploaderModal'
import DataTable from '../../widgets/DataTables/DataTable';

import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'


export default function PettyCashDetailAttachment({ id, attachmentsColumns, onClose, handleAttachments, attachmentsModel }) {
    const Base = new BaseListing()
    const [attachmentData, setAttachmentData] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState([])


    const getAttachmentData = () => {
        setIsLoading(true);
        wtApiCall(
            'petty_cash_detail_get_attachment',
            {
                petty_cash_id: id,

            },
            'get',
            (response) => {
                setAttachmentData(response.data);
                setIsLoading(false)

            },
            (error) => {
                lzNotifyErrorMessageFromResult(error);
            }
        );
    };
    const onChange = (e) => {
        setAttachments(e)
    }

    useEffect(() => {
        getAttachmentData()
    }, [])


    return (
        <>
            {attachmentsModel && (
                <UploaderModal
                    visible={attachmentsModel}
                    onClose={() => onClose()}
                    getData={getAttachmentData}
                    id={id}
                />
            )}

            <CButton
                color="success"
                style={{ float: 'right', marginBottom: '20px' }}
                onClick={() => handleAttachments()}
                className="btn-sm text-white"
            >
                Add Attachements
            </CButton>

            <DataTable
                data={attachmentData}
                columns={attachmentsColumns}
                isLoading={isLoading}
                pagination={false}
            />
        </>


    )
}
