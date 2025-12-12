import { useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { undo, redo } from '../redux/presentationSlice';

export function useUndoRedoHotKeys() {
    const dispatch = useDispatch();
    const isProcessing = useRef(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.repeat) return;

            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                e.preventDefault();
                if (!isProcessing.current) {
                    isProcessing.current = true;
                    dispatch(undo());
                    console.log('Undo (Ctrl+Z)');
                    setTimeout(() => {
                        isProcessing.current = false;
                    }, 100);
                }
            }
            else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                e.preventDefault();
                if (!isProcessing.current) {
                    isProcessing.current = true;
                    dispatch(redo());
                    console.log('Redo (Ctrl+Y)');
                    setTimeout(() => {
                        isProcessing.current = false;
                    }, 100);
                }
            }

        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [dispatch]);
}