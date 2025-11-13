import {useEffect, useRef, useState} from 'react';
import {Toast} from 'bootstrap';


export function useToast() {
    const [toastMessage, setToastMessage] = useState('');
    const toastRef = useRef(null);

    useEffect(() => {
        if (toastMessage && toastRef.current) {
            if (toastRef.current.toastInstance) {
                toastRef.current.toastInstance.dispose();
            }

            const toast = new Toast(toastRef.current, {
                autohide: false,
            });

            toastRef.current.toastInstance = toast;

            const handleHidden = () => {
                setToastMessage('');
            };

            toastRef.current.addEventListener('hidden.bs.toast', handleHidden);
            toast.show();

            return () => {
                if (toastRef.current) {
                    toastRef.current.removeEventListener('hidden.bs.toast', handleHidden);
                }
            };
        }
    }, [toastMessage]);

    return {toastRef, toastMessage, setToastMessage};
}
