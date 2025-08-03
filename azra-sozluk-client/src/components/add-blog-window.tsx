import React, { useState } from 'react';
import { X } from 'lucide-react';
import BlogServices from "../services/blog-services.tsx";

interface AddBlogWindowProps {
    tagId: string;
    onClose: (isUsed: boolean) => void;
}

const AddBlogWindow: React.FC<AddBlogWindowProps> = ({ tagId, onClose }) => {
    const HEADER_MAX_LENGTH = 255;
    const CONTENT_MAX_LENGTH = 5000;

    const [header, setHeader] = useState('');
    const [content, setContent] = useState('');

    const handleHeaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value.length <= HEADER_MAX_LENGTH) {
            setHeader(value);
        }
    };

    const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value;
        if (value.length <= CONTENT_MAX_LENGTH) {
            setContent(value);
        }
    };

    const handleAdd = async () => {
        if (header.trim() && content.trim()) {
            const result = await BlogServices.addBlog(tagId, header.trim(), content.trim());
            if (result.success) {
                onClose(true);
            } else {
                alert(result.errorMessage || 'Failed to add blog.');
            }
        } else {
            alert('Please fill both header and content.');
        }
    };


    const handleClose = () => {
        onClose(false);
    };

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 999,
            }}
        >
            <div
                style={{
                    position: 'relative',
                    backgroundColor: '#FF4C8B',
                    padding: '2rem',
                    borderRadius: '10px',
                    minWidth: '400px',
                    maxWidth: '600px',
                    boxShadow: '0 0 20px rgba(0,0,0,0.3)',
                    color: '#ffe6f0',
                }}
            >
                {/* Close Button */}
                <div
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        cursor: 'pointer',
                        color: '#ffe6f0',
                    }}
                    aria-label="Close"
                >
                    <X />
                </div>

                {/* Blog Header */}
                <label
                    htmlFor="blog-header"
                    style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.3rem' }}
                >
                    Blog Header
                </label>
                <input
                    id="blog-header"
                    type="text"
                    value={header}
                    onChange={handleHeaderChange}
                    maxLength={HEADER_MAX_LENGTH}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '5px',
                        border: 'none',
                        backgroundColor: '#ffe6f0',
                        color: '#4b4444',
                        fontSize: '1rem',
                        fontWeight: 500,
                        marginBottom: '0.2rem',
                    }}
                />
                <small style={{ display: 'block', textAlign: 'right', marginBottom: '1rem', fontSize: '0.8rem' }}>
                    {HEADER_MAX_LENGTH - header.length}
                </small>

                {/* Blog Content */}
                <label
                    htmlFor="blog-content"
                    style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.3rem' }}
                >
                    Blog Content
                </label>
                <textarea
                    id="blog-content"
                    value={content}
                    onChange={handleContentChange}
                    maxLength={CONTENT_MAX_LENGTH}
                    rows={10}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '5px',
                        border: 'none',
                        backgroundColor: '#ffe6f0',
                        color: '#4b4444',
                        fontSize: '1rem',
                        fontWeight: 500,
                        resize: 'none',
                    }}
                />
                <small style={{ display: 'block', textAlign: 'right', marginBottom: '1.5rem', fontSize: '0.8rem' }}>
                    {CONTENT_MAX_LENGTH - content.length}
                </small>

                {/* Add Button */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={handleAdd}
                        style={{
                            paddingRight: '1rem',
                            paddingLeft: '1rem',
                            height: '2.5rem',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            backgroundColor: '#ffffff',
                            color: '#ff4c8b',
                            border: '1px solid #ffe6f0',
                            borderRadius: '5px',
                            cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#FF4C8B';
                            e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#ffffff';
                            e.currentTarget.style.color = '#ff4c8b';
                        }}
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddBlogWindow;
