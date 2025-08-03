import React, {useState} from 'react';
import {X} from 'lucide-react';
import CommentServices from "../services/comment-services.tsx";
interface AddBlogWindowProps {
    blogId: string;
    onClose: (isUsed: boolean) => void;
}

const AddCommentWindow: React.FC<AddBlogWindowProps> = ({blogId, onClose}) => {
    const CONTENT_MAX_LENGTH = 5000;

    const [content, setContent] = useState('');

    const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value;
        if (value.length <= CONTENT_MAX_LENGTH) {
            setContent(value);
        }
    };

    const handleClose = () => {
        onClose(false);
    };

    const handleAdd = async () => {
        if (!content.trim()) {
            alert("Comment cannot be empty.");
            return;
        }

        const result = await CommentServices.addComment(blogId, content.trim());

        if (result.success) {
            onClose(true); // close the modal and notify the parent that a comment was added
        } else {
            alert(result.errorMessage || "Failed to add comment");
        }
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
                    <X/>
                </div>


                {/* Comment Content */}
                <label
                    htmlFor="comment-content"
                    style={{display: 'block', fontWeight: 'bold', marginBottom: '0.3rem'}}
                >
                    Comment
                </label>
                <textarea
                    id="comment-content"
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
                <small style={{display: 'block', textAlign: 'right', marginBottom: '1.5rem', fontSize: '0.8rem'}}>
                    {CONTENT_MAX_LENGTH - content.length}
                </small>

                {/* Add Button */}
                <div style={{display: 'flex', justifyContent: 'center'}}>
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

export default AddCommentWindow;
