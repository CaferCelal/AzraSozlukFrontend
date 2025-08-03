import React, { useEffect, useState } from 'react';
import './toast.css';

type ToastProps = {
    message: string | null;
    onClose?: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message !== null) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                if (onClose) onClose();
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message || !visible) return null;

    return (
        <div className="box">
            {message ?? "Something went wrong."}
        </div>
    );
};

export default Toast;
