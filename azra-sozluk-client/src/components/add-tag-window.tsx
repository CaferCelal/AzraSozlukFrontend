import React, { useState } from 'react';
import { X } from 'lucide-react';
import TagServices from "../services/tag-services.tsx";

interface AddTagWindowProps {
    onClose: (isUsed: boolean) => void;
}

const AddTagWindow: React.FC<AddTagWindowProps> = ({ onClose }) => {
    const [tag, setTag] = useState('#');
    const TAG_MAX_LENGTH = 101;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        // Ensure it starts with # and is within max length
        if (value.startsWith('#') && value.length <= TAG_MAX_LENGTH) {
            setTag(value);
        }
    };

    const handleAdd = async () => {
        if (tag.length > 1) {
            const tagName = tag.slice(1); // remove '#'
            const result = await TagServices.createTag(tagName);

            if (!result.errorMessage) {
                onClose(true); // success
            } else {
                // Optionally show error to user here
                alert(`Failed to create tag: ${result.errorMessage}`);
            }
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
                    minWidth: '300px',
                    boxShadow: '0 0 20px rgba(0,0,0,0.3)',
                }}
            >
                {/* X Close Button */}
                <div
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        cursor: 'pointer',
                        color: '#ffe6f0',
                    }}
                >
                    <X />
                </div>

                {/* Label */}
                <label
                    htmlFor="tag-input"
                    style={{
                        display: 'block',
                        color: '#ffe6f0',
                        marginBottom: '0.5rem',
                        fontWeight: 'bold',
                    }}
                >
                    Tag name
                </label>

                {/* Input */}
                <input
                    id="tag-input"
                    type="text"
                    value={tag}
                    onChange={handleInputChange}
                    maxLength="100"
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        borderRadius: '5px',
                        border: 'none',
                        backgroundColor: '#ffe6f0',
                        color: '#4b4444',
                        fontSize: '1rem',
                        fontWeight: 500,
                    }}
                />
                <small style={{ display: 'block', textAlign: 'right', fontSize: '0.8rem', color: '#ffe6f0' }}>
                    {TAG_MAX_LENGTH - tag.length}
                </small>

                {/* Add Button */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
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

export default AddTagWindow;
