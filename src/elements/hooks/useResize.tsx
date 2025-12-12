import { useState, useRef, useCallback, useEffect } from "react";
import type { Id, SlideElements } from "../../custom_types";
import { useDispatch } from "react-redux";
import { handleElementResize } from "../redux/updateState";
import { undoRedoPushState } from "../redux/presentationSlice";
import store from "../redux/store";
import { changePosition, changeSize } from "../redux/presentationSlice";
import { useDnd } from "./useDnd";
export function useResize(element: SlideElements) {
    const dispatch = useDispatch();
    const [size, setSize] = useState({ width: element.size.width, height: element.size.heigth });
    console.log(size)
    const { positionDnd } = useDnd(element)
    const [position, setPosition] = useState({ x: positionDnd.x, y: positionDnd.y });
    console.log(position)
    const isResizing = useRef(false);
    const isReleased = useRef(false);
    const startSize = useRef({ width: 0, height: 0 });
    const startMouse = useRef({ x: 0, y: 0 });
    const startPosition = useRef({ x: 0, y: 0 });
    const resizeCorner = useRef<"nw" | "ne" | "sw" | "se" | null>(null);

    

    const handleMouseDown = useCallback((e: React.MouseEvent, corner: "nw" | "ne" | "sw" | "se") => {
        e.stopPropagation();
        isResizing.current = true;
        isReleased.current = false;
        resizeCorner.current = corner;

        startPosition.current = { x: positionDnd.x, y: positionDnd.y };
        startSize.current = { width: element.size.width, height: element.size.heigth };
        startMouse.current = { x: e.clientX, y: e.clientY };

        dispatch(undoRedoPushState())
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing.current || !resizeCorner.current) return;
            const deltaX = e.clientX - startMouse.current.x;
            const deltaY = e.clientY - startMouse.current.y;

            let newWidth = startSize.current.width;
            let newHeight = startSize.current.height;
            let newX = startPosition.current.x;
            let newY = startPosition.current.y;

            const minWidth = 30;
            const minHeight = 20;

            // Горизонталь
            if (resizeCorner.current === "nw" || resizeCorner.current === "sw") {
                newWidth = Math.max(minWidth, startSize.current.width - deltaX);
                newX = startPosition.current.x + (startSize.current.width - newWidth);

            } else if (resizeCorner.current === "ne" || resizeCorner.current === "se") {
                newWidth = Math.max(minWidth, startSize.current.width + deltaX);
            }

            // Вертикаль
            if (resizeCorner.current === "nw" || resizeCorner.current === "ne") {
                newHeight = Math.max(minHeight, startSize.current.height - deltaY);
                newY = startPosition.current.y + (startSize.current.height - newHeight);
                console.log(newY)
            } else if (resizeCorner.current === "sw" || resizeCorner.current === "se") {
                newHeight = Math.max(minHeight, startSize.current.height + deltaY);
            }

            setSize({ width: newWidth, height: newHeight });
            setPosition({ x: newX, y: newY });

        };

        const handleMouseUp = () => {
            isResizing.current = false;
            isReleased.current = true;
            resizeCorner.current = null;
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
            setTimeout(() => {
                dispatch(undoRedoPushState());
                console.log('push - конечное состояние сохранено');
            }, 10);

        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        /* const currentEditor = store.getState().presentation.editor
         handleElementResize(currentEditor, element.id, position.x, position.y, size.width, size.height, dispatch)*/
       /* const currentSlideId = store.getState().presentation.editor.selection.currentSlideId
        dispatch(changePosition({ slideId: currentSlideId, elementId: element.id, newX: position.x, newY: position.y }))
        dispatch(changeSize({ slideId: currentSlideId, elementId: element.id, newHeigth: size.height, newWidth: size.width}))*/
    }, [size, dispatch]);

    return {
        isResizing,
        isReleased,
        size,
        position,
        handleMouseDown,
        setPosition,
        setSize
    }
}