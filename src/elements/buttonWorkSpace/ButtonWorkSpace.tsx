import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import {
  addSlide,
  deleteSlide,
  addText,
  addImage,
  deleteText,
  deleteImage,
  changeSlideBackground,
  redo,
  undo,
  updateEditor
} from '../redux/presentationSlice';
import buttonWorkSpace from "./buttonWorkSpace.module.css";
import { emptySlide, defaultTextElement, defaultImageElement } from "../../test_data";
import type { SlideElements, Id, Slide } from "../../custom_types";

type ButtonProps = {
  text: string;
};

type ButtonAction = {
  text: string;
  action: () => void;
}

function ButtonWorkSpace(props: ButtonProps) {
  const dispatch = useDispatch();
  const editor = useSelector((state: RootState) => state.presentation.editor);

  const buttonActions: Array<ButtonAction> = [
    {
      text: "Добавить слайд",
      action: () => {
        const defaultSlide: Slide = {
        ...emptySlide,
        elements: [],
        id: `timestamp-${Date.now()}-${Math.random()}`,
      };
        dispatch(addSlide({slide: defaultSlide}));
      },
    },
    {
      text: "Удалить слайд",
      action: () => {
        if (editor.presentation.slides.length > 0) {
          const lastSlideId = editor.selection.currentSlideId;
          dispatch(deleteSlide(lastSlideId));
        }
      },
    },
    {
      text: "Добавить текст",
      action: () => {
        console.log("Добавить текст");
        const defaultText: SlideElements = {
          ...defaultTextElement,
          id: `${Math.random() * 600}`,
          position: {
            x: Math.random() * 600,
            y: Math.random() * 600
          }
        }
        dispatch(addText({
          slideId: editor.selection.currentSlideId,
          textElement: defaultText
        }));
      },
    },
    {
      text: "Добавить изображение",
      action: () => {
        const defaultImage: SlideElements = {
          ...defaultImageElement,
          id: `${Math.random() * 600}`,
          position: {
            x: Math.random() * 600,
            y: Math.random() * 600
          }
        }
        console.log("Добавить изображение");
        dispatch(addImage({slideId: editor.selection.currentSlideId,imageElement: defaultImage}))
      },
    },
    {
      text: "Удалить текст",
      action: () => {
        console.log("Удалить текст");
        const textElementIds: Array<Id> | undefined = editor.presentation.slides
          .find((slide) => slide.id === editor.selection.currentSlideId)
          ?.elements.filter((element) => element.type === 'text')
          .map((element) => element.id);

        const elementId: Id | undefined = editor.selection.elementIds
          .find((id) => textElementIds?.includes(id));

        if (elementId) {
          dispatch(deleteText({
            slideId: editor.selection.currentSlideId,
            elementId: elementId
          }));
        }
      },
    },
    {
      text: "Удалить изображение",
      action: () => {
        console.log("Удалить изображение");
        const imageElementIds: Array<Id> | undefined = editor.presentation.slides.find((slide) => slide.id === editor.selection.currentSlideId)?.elements.filter((element) => element.type === 'image').map((element) => element.id);

        const elementId: Id | undefined = editor.selection.elementIds
          .find((id) => imageElementIds?.includes(id));

        if (elementId) {
          dispatch(deleteImage({
            slideId: editor.selection.currentSlideId,
            elementId: elementId
          }));
        }
      },
    },
    {
      text: "Изменить фон слайда",
      action() {
        console.log("Изменить фон слайда");
        dispatch(changeSlideBackground({slideId: editor.selection.currentSlideId}))
      },
    },
    {
      text: "Применить действие",
      action() {
        dispatch(redo())
        console.log()
      },
    },

    {
      text: "Отменить действие",
      action() {
        dispatch(undo())
      },
    }

  ];

  const handleClick = () => {
    const buttonAction = buttonActions.find(button => button.text === props.text);
    if (buttonAction) {
      buttonAction.action();
    }
  }

  return (
    <>
      <button className={buttonWorkSpace.button} onClick={handleClick}>
        {props.text}
      </button>
    </>
  );
}

export { ButtonWorkSpace };