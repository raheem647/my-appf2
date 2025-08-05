import React, { useState, useEffect, useRef } from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CFormInput,
  CButton,
  CAvatar,
  CBadge,
  CSpinner
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilSend, cilPaperclip, cilCloudDownload, cilTrash, cilPencil } from '@coreui/icons';
import POTabs from 'src/widgets/tabs/POTabs'
import { useLocation } from 'react-router-dom'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'

const GroupChatScreen = () => {
  const location = useLocation()
  const { state } = location
  const poId = state?.po_id
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(['John Doe', 'Sarah Smith', 'Mike Johnson']);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const messagesEndRef = useRef(null);
  const [showMenuId, setShowMenuId] = useState(null);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    fetchComments();
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenuId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [poId]);
  //change image
  const fetchComments = () => {
    wtApiCall(
      `purchase_order_comments?purchase_order_id=${poId}`,
      {},
      'get',
      (response) => {
        const rawMessages = response.data;
        const loginUserId = rawMessages.length > 0 ? rawMessages[0].logined_user_id : null;

        const transformedMessages = rawMessages.map((msg) => ({
          id: msg.id,
          sender: msg.created_by.name,
          avatar: msg.created_by.profile_photo_url,
          text: msg.comment,
          createdAt: new Date(msg.created_at),
          updatedById: msg.updated_by_id,
          timestamp: new Date(msg.created_at).toLocaleString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          }),

          isCurrentUser: msg.created_by_id === loginUserId,
          attachment: msg.media
            ? {
              name: msg.media.file_name.split('/').pop(),
              url: `${msg.media.file_preview_path}`,
            }
            : null,
        }));

        setMessages(transformedMessages);

        setTimeout(() => {
          scrollToBottom();
        }, 100);
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message);
      }
    );
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === '' && !file) return;

    const formData = new FormData();
    formData.append('purchase_order_id', poId);
    formData.append('comment', newMessage);
    if (file) formData.append('attachment_path', file);

    setLoading(true);

    const endpoint = editingMessageId
      ? `purchase_order_comments/${editingMessageId}`
      : 'purchase_order_comments';

    const method = editingMessageId ? 'put' : 'post';

    wtApiCall(
      endpoint,
      formData,
      method,
      (response) => {
        lzNotifySuccessMessage(response.data);
        setNewMessage('');
        setFile(null);
        setEditingMessageId(null);
        setLoading(false);
        fetchComments();
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message);
        setLoading(false);
      },
      true
    );
  };


  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    } else {
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 2000);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      wtApiCall(
        `purchase_order_comments/${id}`,
        {},
        'delete',
        (res) => {
          lzNotifySuccessMessage('Message deleted.');
          fetchComments();
          setShowMenuId(null);
        },
        (err) => lzNotifyErrorMessageFromResult(err.message)
      );
    }
  };

  const handleEdit = (message) => {
    setNewMessage(message.text);
    setEditingMessageId(message.id);
    setShowMenuId(null);
  };


  return (
    <>
      <POTabs tab_id={3} viewId={poId} />
      <CCard className="h-100">
        <CCardHeader className="position-relative" style={{ height: '35px' }}>
          <h5 className="position-absolute top-50 start-50 translate-middle m-0">PO Comments</h5>
        </CCardHeader>


        <CCardBody className="p-1 d-flex flex-column" style={{ height: '440px', backgroundColor: 'rgb(233, 239, 240, 0.81)' }}>
          <div className="flex-grow-1 p-3 overflow-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-2 d-flex ${message.isCurrentUser ? 'justify-content-end' : 'justify-content-start'}`}
                style={{ flexWrap: 'nowrap', alignItems: 'flex-end' }}
              >
                {!message.isCurrentUser && (
                  <div className="position-relative" style={{ alignSelf: 'flex-start' }} >
                  <CAvatar
                    src={message.avatar}
                    className="me-2 align-self-end flex-shrink-0"
                    title={message.sender}
                    style={{ backgroundColor: 'blue', fontWeight: 'bold', color: 'white', fontSize: '14px' }}
                  />
                  </div>
                )}

                <div
                  className={`p-2 d-flex flex-column ${message.isCurrentUser ? 'align-items-end' : 'align-items-start'}`}
                  style={{ maxWidth: '80%' }}
                >
                  <div
                    className='rounded'
                    style={{
                      backgroundColor: message.isCurrentUser ? 'rgb(92, 121, 148)' : '#ffffff',
                      color: message.isCurrentUser ? 'white' : 'black',
                      wordBreak: 'break-word',
                      width: '100%',
                      position: 'relative',
                    }}
                  >

                    {!message.isCurrentUser && (
                      <div style={{ fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '2px', marginLeft: '8px', marginTop: '3px', color: 'blue' }}>
                        {message.sender}
                      </div>
                    )}

                    {message.attachment && (
                      <div className="mt-2">
                        {message.attachment.url.match(/\.(jpeg|jpg|png|gif|webp)$/i) ? (
                          <div style={{ position: 'relative', display: 'inline-block', marginTop: '5px' }}>
                            <img
                              src={message.attachment.url}
                              alt={message.attachment.name}
                              onClick={() => setPreviewImage(message.attachment.url)}
                              onLoad={scrollToBottom}
                              style={{
                                maxWidth: '100%',
                                maxHeight: '200px',
                                display: 'block',
                                cursor: 'pointer',
                              }}
                            />
                            <a
                              href={message.attachment.url}
                              download
                              onClick={(e) => e.stopPropagation()}
                              style={{
                                position: 'absolute',
                                top: '-13px',
                                right: '1px',
                                backgroundColor: 'rgb(92, 121, 148',
                                borderRadius: '2px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                              title="Download Image"
                            >
                              <CIcon icon={cilCloudDownload} size="lg" className="text-white" />
                            </a>
                          </div>
                        ) : (
                          <a href={message.attachment.url} rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                            <CBadge
                              color="info"
                              className="text-truncate d-inline-block"
                              title={message.attachment.name}
                              style={{
                                maxWidth: '100%',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                              }}
                            >
                              <span
                                style={{
                                  borderRadius: '5px',
                                  padding: '4px',
                                  display: 'inline-block',
                                }}
                              >
                                <CIcon icon={cilCloudDownload} size="lg" className="text-white" />
                              </span>
                              <CIcon icon={cilPaperclip} className="me-1" />
                              {message.attachment.name}
                            </CBadge>
                          </a>
                        )}
                      </div>
                    )}

                    <div style={{ padding: '0 5px' }}>{message.text}</div>

                    <div className="d-flex justify-content-between mt-1" style={{ fontSize: '0.75rem' }}>
                      {message.updatedById && <span style={{ fontStyle: 'italic', padding: '0 5px', color: 'blue' }}>edited</span>}
                      <div className="mt-1" style={{ textAlign: 'right' }}>
                        {message.isCurrentUser ? (
                          <span style={{ padding: '0 5px', color: 'white' }} >
                            {message.timestamp}
                          </span>
                        ) : (
                          <span className="text-muted" style={{ padding: '0 5px', color: 'black' }}>
                            {message.timestamp}
                          </span>
                        )}
                      </div>

                    </div>
                  </div>
                </div>

                {message.isCurrentUser && (
                  <div className="position-relative" style={{ alignSelf: 'flex-start' }} >
                    <CButton
                      color="link"
                      size="sm"
                      onClick={() => setShowMenuId(showMenuId === message.id ? null : message.id)}
                      style={{ textDecoration: 'none' }}
                    >
                      &#8942;
                    </CButton>

                    {showMenuId === message.id && (
                      <div ref={menuRef} className="bg-white border shadow-sm rounded position-absolute" style={{ right: 0, zIndex: 1000 }}>
                        <CButton
                          color="danger"
                          variant="ghost"
                          size="sm"
                          className="w-100 d-flex align-items-center"
                          onClick={() => handleDelete(message.id)}
                        >
                          <CIcon icon={cilTrash} />
                        </CButton>
                        {!message.attachment &&
                          Date.now() - new Date(message.createdAt).getTime() < 30 * 60 * 1000 && (
                            <CButton
                              color="info"
                              variant="ghost"
                              size="sm"
                              className="w-100 d-flex align-items-center"
                              onClick={() => handleEdit(message)}
                            >
                              <CIcon icon={cilPencil} />
                            </CButton>
                          )}
                      </div>
                    )}
                  </div>
                )}
                {message.isCurrentUser && (
                  <div className="position-relative" style={{ alignSelf: 'flex-start' }} >
                  <CAvatar
                    src={message.avatar}
                    className="ms-2 align-self-end flex-shrink-0"
                    title={message.sender}
                    style={{ backgroundColor: 'blue', fontWeight: 'bold', color: 'white', fontSize: '14px'}}
                    />
                    </div>

                )}
              </div>
            ))}

            {isTyping && (
              <div className="mb-3 d-flex justify-content-start">
                <CAvatar
                  src="https://randomuser.me/api/portraits/men/1.jpg"
                  className="me-2 align-self-end"
                  size="sm"
                />
                <div className="bg-light p-2 rounded">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-top p-3">
            <CRow className="g-2 align-items-center">
              <CCol xs="auto">
                <label htmlFor="file-upload" className="btn btn-outline-secondary mb-0">
                  <CIcon icon={cilPaperclip} />
                  <input
                    id="file-upload"
                    type="file"
                    className="d-none"
                    onChange={handleFileChange}
                  />
                </label>
                {file && (
                  <CBadge color="info" className="ms-2">
                    {file.name}
                  </CBadge>
                )}
              </CCol>
              <CCol>
                <CFormInput
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                />
              </CCol>
              <CCol xs="auto">
                <CButton
                  color="primary"
                  onClick={handleSendMessage}
                  disabled={loading || (newMessage.trim() === '' && !file)}
                >
                  {loading ? <CSpinner size="sm" /> : (<><CIcon icon={cilSend} className="me-1" />Send</>)}
                </CButton>
              </CCol>
            </CRow>
          </div>
        </CCardBody>
      </CCard>
      {previewImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
          onClick={() => setPreviewImage(null)} // click anywhere to close
        >
          <div style={{ position: 'relative' }}>
            <img
              src={previewImage}
              alt="Preview"
              style={{ maxHeight: '90vh', maxWidth: '90vw', borderRadius: '8px' }}
            />
            <CButton
              color="danger"
              size="sm"
              style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                borderRadius: '50%',
              }}
              onClick={(e) => {
                e.stopPropagation(); // avoid closing modal
                setPreviewImage(null);
              }}
            >
              ×
            </CButton>
          </div>
        </div>
      )}
    </>
  );
};

export default GroupChatScreen;
