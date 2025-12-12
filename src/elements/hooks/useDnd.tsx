import { useCallback, useRef, useState, useEffect } from "react";
import type { RootState } from "../redux/store";
import type { Id, SlideElements } from "../../custom_types";
import { useDispatch, useSelector } from "react-redux";
import { handleElementMove } from "../redux/updateState";
import { undoRedoPushState } from "../redux/presentationSlice";
import store from "../redux/store";
import { changePosition } from "../redux/presentationSlice";
export function useDnd(element: SlideElements) {
  const dispatch = useDispatch();
  const currentSlideId = useSelector((state: RootState) =>
    state.presentation.editor.selection.currentSlideId
  );
  const [positionDnd, setPositionDnd] = useState({ x: element.position.x, y: element.position.y });
  const startPos = useRef({ x: element.position.x, y: element.position.y });
  const elementRef = useRef<HTMLElement | null>(null);
  const slideElement = useRef<HTMLElement | null>(null);
  const startMousePos = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent, elementId: Id) => {

    e.preventDefault();

    console.log("push")
    slideElement.current = document.getElementById(`slide-${currentSlideId}`);
    const element = document.getElementById(`slide-element-${elementId}`);
    if (!element) return;

    elementRef.current = element;
    isDragging.current = true;
    slideElement.current = document.getElementById(`slide-${currentSlideId}`);
    //const slideRect = slideElement.current?.getBoundingClientRect()
    //const rect = element.getBoundingClientRect();
    //if (slideRect) {
      startPos.current = {
        x: e.clientX/* - rect.left*/,
        y: e.clientY/* - rect.top*/
      };
   // }
    element.style.zIndex = "1000";
    startMousePos.current = { x: e.clientX, y: e.clientY };
    dispatch(undoRedoPushState())
    const onMouseMove = (event: MouseEvent): void => {
      if (!isDragging.current || !elementRef.current) return;
      console.log(isDragging.current)
       const deltaX = event.clientX - startMousePos.current.x;
      const deltaY = event.clientY - startMousePos.current.y;

      // Новая позиция элемента
      const newX = startPos.current.x + deltaX;
      const newY = startPos.current.y + deltaY;

      setPositionDnd({ x: newX, y: newY });
    };

    const onMouseUp = (): void => {
      if (!isDragging.current || !elementRef.current) return;

      isDragging.current = false;
      console.log(isDragging.current)
      if (elementRef.current) {
        elementRef.current.style.zIndex = "1";
      }

      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      setTimeout(() => {
        dispatch(undoRedoPushState());
        console.log('push - конечное состояние сохранено');
      }, 10);
      console.log('up')
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);

    /*const currentSlideId = store.getState().presentation.editor.selection.currentSlideId
    dispatch(changePosition({ slideId: currentSlideId, elementId: element.id, newX: positionDnd.x, newY: positionDnd.y }))*/
  }, [dispatch, currentSlideId, positionDnd]);

  return {
    isDragging,
    onMouseDown,
    setPositionDnd,
    positionDnd
  };
}