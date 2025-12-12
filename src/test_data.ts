import type {
  Editor,
  Slide,
  SlideElements,
  Presentation,
  Selection,
} from "./custom_types";

let minimalPresentation: Presentation = {
  id: "",
  title: "",
  slides: [],
};

const maximumElememts1: Array<SlideElements> = [
  {
    id: "1",
    type: "text",
    value: "TEST",
    position: {
      x: 200,
      y: 200,
    },
    fontSize: 16,
    fontFamily: "Calibri",
    size: {
      heigth: 200,
      width: 200,
    },
    color: `#456409`,
  },
  {
    id: "2",
    type: "image",
    src: "../4.png",
    position: {
      x: 400,
      y: 200,
    },
    size: {
      heigth: 200,
      width: 200,
    },
  },
];

const maximumElememts2: Array<SlideElements> = [
  {
    id: "3",
    type: "text",
    value: "TEST",
    position: {
      x: 90,
      y: 90,
    },
    fontSize: 16,
    fontFamily: "Calibri",
    size: {
      heigth: 200,
      width: 200,
    },
    color: `#349020`,
  },
  {
    id: "4",
    type: "image",
    src: "https://online47.ru/media/photo/72/2025/10/e49ebe2479.jpg",
    position: {
      x: 200,
      y: 200,
    },
    size: {
      heigth: 200,
      width: 200,
    },
  },
];

const maximumElememts3: Array<SlideElements> = [
  {
    id: "5",
    type: "text",
    value: "TEST",
    position: {
      x: 560,
      y: 560,
    },
    fontSize: 16,
    fontFamily: "Calibri",
    size: {
      heigth: 200,
      width: 200,
    },
    color: `#493024`,
  },
  {
    id: "6",
    type: "image",
    src: "https://online47.ru/media/photo/72/2025/10/e49ebe2479.jpg",
    position: {
      x: 200,
      y: 200,
    },
    size: {
      heigth: 200,
      width: 200,
    },
  },
];

export let defaultTextElement: SlideElements = {
  id: "will be changed",
  type: "text",
  value:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  position: {
    x: 100,
    y: 201,
  },
  fontSize: 16,
  fontFamily: "Calibri",
  size: {
    heigth: 200,
    width: 200,
  },
  color: `#ffffff`,
};

export let defaultImageElement: SlideElements = {
  id: "will be changed",
  type: "image",
  src: "https://i.ytimg.com/vi/5W0y7DIZ6Rw/maxresdefault.jpg",
  position: {
    x: 100,
    y: 201,
  },
  size: {
    heigth: 200,
    width: 200,
  },
};

export let emptySlide: Slide = {
  id: `timestamp-${Date.now()}-${Math.random()}`,
  elements: [],
  background: {
    type: "color",
    value: `#ffffff`,
  },
};

const maximumSlides: Array<Slide> = [
  {
    id: "1",
    elements: maximumElememts1,
    background: {
      type: "color",
      value: `#909090`,
    },
  },
  {
    id: "2",
    elements: maximumElememts2,
    background: {
      type: "color",
      value: `#454545`,
    },
  },
  {
    id: "3",
    elements: maximumElememts3,
    background: {
      type: "image",
      value:
        "https://avatars.dzeninfra.ru/get-zen_doc/271828/pub_68e60a16a4f9b26cbec208d7_68e60a21a4f9b26cbec208dd/scale_1200",
    },
  },
];

let maximumSelection: Selection = {
  currentSlideId: "1",
  elementIds: ["1", "2"],
};

let maximumPresentation: Presentation = {
  id: "1",
  title: "presentation1",
  slides: maximumSlides,
};

export let maximumEditor: Editor = {
  presentation: maximumPresentation,
  selection: maximumSelection,
};
