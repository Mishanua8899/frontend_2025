import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from "@reduxjs/toolkit";
import { addSlide as addSlideMaker, deleteSlide as deleteSlideMaker, AddText as AddTextMaker, AddImage as AddImageMaker, deleteText as deleteTextMaker, changePresentationTitle as changePresentationTitleMaker, changeSlideBackground as changeSlideBackgroundMaker, changePositionText as changePositionTextMaker, changePosition as changePositionMaker, changeSizeText as changeSizeTextMaker , changeSize as changeSizeMaker} from "../../presentationMaker";
import type { Presentation, SlideElements, Id, Slide, Background, Selection } from "../../custom_types";
import { UndoStack } from '../do_undo/undoRedoAction';

export type Editor = {
  presentation: Presentation,
  selection: Selection;
}

interface PresentationState {
  editor: Editor;
}

const initialState: PresentationState = {
  editor: {
    presentation: {
      id: "1",
      title: "presentation1",
      slides: []
    },
    selection: {
      currentSlideId: '',
      elementIds: []
    }
  },
};

let undoStack: UndoStack;

const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {

    initUndoRedo: (state) => {
      if (!undoStack) {
        undoStack = new UndoStack();
        undoStack.push(state.editor);
      }
    },

    undoRedoPushState(state) {
      undoStack.push(state.editor)
    },

    undo: (state) => {
      if (undoStack.undoAvailable) {

        const previousState = undoStack.undo();
        if (previousState) {
          state.editor = previousState;
        }
        console.log(undoStack.pastArr, undoStack.futureArr)
      }
    },

    redo: (state) => {
      if (undoStack.redoAvailable) {
        const nextState = undoStack.redo();
        if (nextState) {
          state.editor = nextState;
        }
        console.log(undoStack.pastArr, undoStack.futureArr)
      }
    },

    selectElement: (state, action: PayloadAction<Id>) => {
      const elementId = action.payload;
      const currentSlide = state.editor.presentation.slides.find(
        slide => slide.id === state.editor.selection.currentSlideId
      );

      if (currentSlide && currentSlide.elements.some(el => el.id === elementId)) {
        state.editor.selection.elementIds = [elementId];
      }
    },

    clearElementSelection: (state) => {
      state.editor.selection.elementIds = [];
    },

    selectSlide: (state, action: PayloadAction<Id>) => {
      const slideId = action.payload;
      state.editor.selection.currentSlideId = slideId;
      state.editor.selection.elementIds = [];
    },

    changePosition: (state, action: PayloadAction<{
      slideId: Id,
      elementId: Id,
      newX: number,
      newY: number,
    }>) => {
      state.editor = changePositionMaker(state.editor, action.payload.slideId, action.payload.elementId, action.payload.newX, action.payload.newY)
    },

    changeSize: (state, action: PayloadAction<{
      slideId: Id,
      elementId: Id,
      newHeigth: number,
      newWidth: number,
    }>) => {
      state.editor = changeSizeMaker(state.editor, action.payload.slideId, action.payload.elementId, action.payload.newHeigth, action.payload.newWidth)
    },


    addSlide: (state, action: PayloadAction<{ slide: Slide }>) => {
      console.log(undoStack.pastArr, undoStack.futureArr)
      state.editor = addSlideMaker(state.editor, action.payload.slide);
      undoStack.push(state.editor);
    },

    deleteSlide: (state, action: PayloadAction<Id>) => {
      const slideId = action.payload;
      state.editor = deleteSlideMaker(state.editor, slideId);
      undoStack.push(state.editor);
    },

    addText: (state, action: PayloadAction<{ slideId: Id; textElement: SlideElements }>) => {
      const { slideId, textElement } = action.payload;
      state.editor = AddTextMaker(state.editor, slideId, textElement);
      undoStack.push(state.editor);
    },

    addImage: (state, action: PayloadAction<{ slideId: Id; imageElement: SlideElements }>) => {
      const { slideId, imageElement } = action.payload;
      state.editor = AddImageMaker(state.editor, slideId, imageElement);
      undoStack.push(state.editor);
    },

    deleteText: (state, action: PayloadAction<{ slideId: Id; elementId: Id }>) => {
      const { slideId, elementId } = action.payload;
      state.editor = deleteTextMaker(state.editor, slideId, elementId);
      undoStack.push(state.editor);
    },

    deleteImage: (state, action: PayloadAction<{ slideId: Id; elementId: Id }>) => {
      const { slideId, elementId } = action.payload;
      state.editor = deleteTextMaker(state.editor, slideId, elementId);
      undoStack.push(state.editor);
    },

    updateEditor: (state, action: PayloadAction<Editor>) => {
      state.editor = action.payload;
    },

    changePresentationTitle: (state, action: PayloadAction<string>) => {
      const title = action.payload;
      state.editor = changePresentationTitleMaker(state.editor, title);
      undoStack.push(state.editor);
    },

    changeSlideBackground: (state, action: PayloadAction<{ slideId: Id }>) => {
      const defaultBackground: Background = {
        type: 'color',
        value: "#000000"
      };

      state.editor = changeSlideBackgroundMaker(state.editor, action.payload.slideId, defaultBackground);
      undoStack.push(state.editor);
    },
  }
});

export const {
  initUndoRedo,
  undoRedoPushState,
  undo,
  redo,
  addSlide,
  deleteSlide,
  addText,
  addImage,
  deleteText,
  deleteImage,
  updateEditor,
  changePresentationTitle,
  changeSlideBackground,
  selectElement,
  clearElementSelection,
  selectSlide,
  changePosition,
  changeSize
} = presentationSlice.actions;

export default presentationSlice.reducer;