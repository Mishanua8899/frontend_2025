import type { Id } from "../../custom_types"
import type { Editor } from "../redux/presentationSlice";
import type { Dispatch } from "@reduxjs/toolkit"
import { updateEditor } from "../redux/presentationSlice";

function handleClickOnElement(e:React.MouseEvent, editor: Editor, id: Id, dispatch: Dispatch) {
    e.preventDefault();
    const newEditor = {
        ...editor,
        selection: {
            ...editor.selection,
            elementIds: [id]
        }
    }
    dispatch(updateEditor(newEditor))
}

function handleElementResize(editor: Editor, elementId: Id, newX: number, newY: number, newWidth: number, newHeight: number, dispatch: Dispatch) {
    const newEditor = {
        ...editor,
        presentation: {
            ...editor.presentation,
            slides: editor.presentation.slides.map((slide) => {
                if (slide.id === editor.selection.currentSlideId) {
                    return {
                        ...slide,
                        elements: slide.elements.map((element) => {
                            if (element.id === elementId) {
                                console.log('Updating element:', elementId);
                                return {
                                    ...element,
                                    size: { heigth: newHeight, width: newWidth },
                                    position: { x: newX, y: newY },
                                };
                            }
                            return element;
                        }),
                    };
                }
                return slide;
            }),
        },
    };
    dispatch(updateEditor(newEditor))
}

const handleElementMove = (editor: Editor, elementId: Id, newX: number, newY: number, dispatch: Dispatch) => {
    const currentSlideId = editor.selection.currentSlideId;

    const newEditor = {
      ...editor,
      presentation: {
        ...editor.presentation,
        slides: editor.presentation.slides.map((slide) => {
          if (slide.id === currentSlideId) {
            return {
              ...slide,
              elements: slide.elements.map((element) => {
                if (element.id === elementId) {
                  return {
                    ...element,
                    position: { x: newX, y: newY },
                  };
                }
                return element;
              }),
            };
          }
          return slide;
        }),
      },
    };
    dispatch(updateEditor(newEditor));
  };

export {handleClickOnElement, handleElementResize, handleElementMove}



