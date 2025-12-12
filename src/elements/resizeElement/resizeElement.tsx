import type { Position, Size, SlideElements, Id } from "../../custom_types"
import { useResize } from "../hooks/useResize";
import { useEffect, useCallback } from "react";
import ImageElement from "../SlideElement/slideElement";
import { useDnd } from "../hooks/useDnd";
import type { RootState } from "../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { changePosition, selectElement, changeSize } from "../redux/presentationSlice";
import { handleClickOnElement } from "../redux/updateState";
import store from "../redux/store";

type ResizeElemProps = {
    position: Position,
    size: Size,
    element: SlideElements,
    scale: number,
    isIcon: boolean
}

export default function ResizableElement(props: ResizeElemProps) {
    const dispatch = useDispatch();
    const editor = useSelector((state: RootState) => state.presentation.editor);

    const { isDragging, positionDnd, onMouseDown } = useDnd(props.element);
    const { isResizing, size, position, handleMouseDown, setPosition } = useResize(props.element);
    const isActive = editor.selection.elementIds.includes(props.element.id);
    const currentSlideId: Id = store.getState().presentation.editor.selection.currentSlideId

    console.log(props.element)
    const handleMouseClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(selectElement(props.element.id));
        onMouseDown(e, props.element.id);
        handleClickOnElement(e, editor, props.element.id, dispatch);
    }, [dispatch, props.element.id, onMouseDown, editor]);


    useEffect(() => {
        if (isDragging.current && !isResizing.current) {

            dispatch(changePosition({ slideId: currentSlideId, elementId: props.element.id, newX: positionDnd.x, newY: positionDnd.y }))
            setPosition(positionDnd);
            console.log(position)
        } else if (isResizing.current && !isDragging.current) {
            dispatch(changePosition({ slideId: currentSlideId, elementId: props.element.id, newX: position.x, newY: position.y }))
            dispatch(changeSize({ slideId: currentSlideId, elementId: props.element.id, newHeigth: size.height, newWidth: size.width }))
        }

    }, [position, size, positionDnd, isDragging, isResizing]);


    const scaledWidth = props.size.width * props.scale;
    const scaledHeight = props.size.heigth * props.scale;
    const scaledLeft = props.position.x * props.scale;
    const scaledTop = props.position.y * props.scale;
    return (
        <div
            onMouseDown={handleMouseClick}
            id={`slide-element-${props.element.id}`}
            style={{
                position: "absolute",
                cursor: "pointer",
                width: `${scaledWidth}px`,
                height: `${scaledHeight}px`,
                left: `${scaledLeft}px`,
                top: `${scaledTop}px`,
                fontFamily: props.element.type === "text" ? props.element.fontFamily : "",
                color: props.element.type === "text" ? props.element.color : "",
                userSelect: "none",

            }}
        >
            <ImageElement
                element={props.element}
                isActive={isActive}
                handleMouseDown={handleMouseDown}
                scale={props.scale}
                isIcon={props.isIcon}
            />
        </div>
    );
}