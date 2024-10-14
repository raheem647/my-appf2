import React, { useEffect, useState } from 'react';
import {
    CModal,
    CModalBody,
    CModalHeader,
    CModalTitle,
    CCloseButton,
    CButton,
    CModalFooter,
} from '@coreui/react';
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import { InboxOutlined } from '@ant-design/icons';
import { message, Upload } from 'antd';

const { Dragger } = Upload;

export default function UploaderForm({ visible, onClose, getData, id }) {
    const [isDisabled, setIsDisabled] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [model, setModel] = useState([]); // Store selected files

    const handleBeforeUpload = (file) => {
        setModel((prev) => [...prev, file]); // Append file to the array
        message.success(`${file.name} file selected.`);
        return false; // Prevent automatic upload
    };

    const handleRemove = (file) => {
        setModel((prev) => prev.filter((f) => f.uid !== file.uid));
        message.success(`${file.name} file removed.`);
    };

    const uploaderProps = {
        name: 'file',
        multiple: true,
        beforeUpload: handleBeforeUpload,
        onRemove: handleRemove,
        fileList: model, // Ensure fileList is defined
    };

    const saveUploader = () => {
        setIsDisabled(true);
        setIsLoading(true);

        const formData = new FormData();
        model.forEach((file) => {
            formData.append('attachments[]', file); // Append each file
        });
        formData.append('id', id); // Append the ID

        wtApiCall(
            'petty_cash_detail_attachments',
            formData,
            'post',
            (response) => {
                setIsDisabled(false);
                setIsLoading(false);
                lzNotifySuccessMessage(response.data);
                onClose();
                getData();
            },
            (error) => {
                setIsDisabled(false);
                setIsLoading(false);
                lzNotifyErrorMessageFromResult(error.message);
                if (error.errors) {
                    // Handle specific errors if needed
                }
            },
        );
    };

    useEffect(() => {
        // Any side-effects when the component mounts or updates can go here
    }, []);

    return (
        <CModal backdrop="static" visible={visible} onClose={onClose}>
            <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
                <CModalTitle className="text-white">Add Attachments</CModalTitle>
                <CCloseButton white onClick={onClose} />
            </CModalHeader>
            <CModalBody>
                <Dragger {...uploaderProps}>
                    <p className="ant-upload-drag-icon">
                        <InboxOutlined />
                    </p>
                    <p className="ant-upload-text">Click or drag file to this area to upload</p>
                    <p className="ant-upload-hint">
                        Support for a single or bulk upload. Strictly prohibited from uploading company data or other banned files.
                    </p>
                </Dragger>
            </CModalBody>
            <CModalFooter>
                <CButton color="primary" onClick={saveUploader} disabled={isDisabled}>
                    {isLoading ? 'Uploading...' : 'Save'}
                </CButton>
                <CButton color="secondary" onClick={onClose}>
                    Close
                </CButton>
            </CModalFooter>
        </CModal>
    );
}
