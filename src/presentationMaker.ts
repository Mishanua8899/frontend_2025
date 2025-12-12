import type {
  Id,
  Editor,
  Slide,
  SlideElements,
  Background,
  Fonts,
} from "./custom_types";

export function changePresentationTitle(
  editor: Editor,
  newTitle: string,
): Editor {
  console.log("hangePresentationTitle");
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      title: newTitle,
    },
  };
}

export function changePositionOfSlide(
  editor: Editor,
  slideId: Id,
  newId: number,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  const currentIndex: number = slides.findIndex(
    (slide) => slide.id === slideId,
  );
  if (currentIndex === newId) {
    return editor;
  }
  const movedArr: Array<Slide> = slides.splice(currentIndex, 1);
  const movedElem: Slide = movedArr[0];
  slides.splice(newId, 0, movedElem);
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changeText(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newValue: string,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId)
      slide.elements.forEach((element) => {
        if (element.id === elementId && element.type === "text") {
          element.value = newValue;
        }
      });
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changePositionText(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newX: number,
  newY: number,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.elements.forEach((element) => {
        if (element.id === elementId && element.type === "text") {
          element.position = {
            x: newX,
            y: newY,
          };
        }
      });
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changePosition(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newX: number,
  newY: number,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.elements.forEach((element) => {
        if (element.id === elementId) {
          element.position = {
            x: newX,
            y: newY,
          };
        }
      });
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changeSize(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newHeigth: number,
  newWidth: number,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.elements.forEach((element) => {
        if (element.id === elementId) {
          element.size = {
            width: newWidth,
            heigth: newHeigth,
          };
        }
      });
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changeSizeText(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newHeigth: number,
  newWidth: number,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.elements.forEach((element) => {
        if (element.id === elementId && element.type === "text") {
          element.size = {
            width: newWidth,
            heigth: newHeigth,
          };
        }
      });
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changeSlideBackground(
  editor: Editor,
  slideId: Id,
  newBackgroung: Background,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.background = newBackgroung;
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function changeFontFamily(
  editor: Editor,
  slideId: Id,
  elementId: Id,
  newFontFamily: Fonts,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      slide.elements.forEach((element) => {
        if (element.type === "text" && element.id === elementId) {
          element.fontFamily = newFontFamily;
        }
      });
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function AddText(
  editor: Editor,
  slideId: Id,
  textElemnt: SlideElements,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      if (textElemnt.type === "text") {
        slide.elements.push(textElemnt);
      } else {
        throw new Error("That is not text element");
      }
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function AddImage(
  editor: Editor,
  slideId: Id,
  textElemnt: SlideElements,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.forEach((slide) => {
    if (slide.id === slideId) {
      if (textElemnt.type === "image") {
        slide.elements.push(textElemnt);
      } else {
        throw new Error("That is not image element");
      }
    }
  });
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function deleteText(editor: Editor, slideId: Id, elementId: Id): Editor {
  const slides: Array<Slide> = editor.presentation.slides.map((slide) => {
    if (slide.id === slideId) {
      const filteredElements = slide.elements.filter(
        (element) => element.id !== elementId,
      );
      const deletedElement = slide.elements.find(
        (element) => element.id === elementId,
      );
      if (deletedElement) {
        return {
          ...slide,
          elements: filteredElements,
        };
      }
    }
    return slide;
  });

  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function deleteImage(
  editor: Editor,
  slideId: Id,
  elementId: Id,
): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  const newSlides: Array<Slide> = slides.map((slide) => {
    if (slide.id === slideId) {
      const filteredElements = slide.elements.filter(
        (element) => element.id !== elementId,
      );
      const deletedElement = slide.elements.find(
        (element) => element.id === elementId,
      );
      if (deletedElement) {
        if (deletedElement.type !== "image") {
          throw new Error("That is not an image element");
        }
        return {
          ...slide,
          elements: filteredElements,
        };
      }
    }
    return slide;
  });

  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides: newSlides,
    },
  };
}

export function addSlide(editor: Editor, newSlide: Slide): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  slides.push(newSlide);
  return {
    ...editor,
    presentation: {
      ...editor.presentation,
      slides,
    },
  };
}

export function deleteSlide(editor: Editor, slideId: Id): Editor {
  const slides: Array<Slide> = [...editor.presentation.slides];
  const newSlides: Array<Slide> = slides.filter(
    (slide) => slide.id !== slideId,
  );
  let newCurrentSlideId: Id = "";
  if (slides.findIndex((slide) => slide.id === slideId) !== slides.length - 1) {
    newCurrentSlideId =
      editor.presentation.slides[
        slides.findIndex((slide) => slide.id === slideId) + 1
      ].id;
  } else {
    newCurrentSlideId =
      editor.presentation.slides[
        slides.findIndex((slide) => slide.id === slideId) - 1
      ].id;
  }
  return {
    selection: {
      currentSlideId: newCurrentSlideId,
      elementIds: [],
    },
    presentation: {
      ...editor.presentation,
      slides: newSlides,
    },
  };
}
