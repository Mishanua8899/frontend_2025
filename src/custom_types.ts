export type Id = string;
export type Color = `#${string}`;
export type Fonts =
  | "Arial"
  | "Georgia"
  | "Helvetica"
  | "Calibri"
  | "Times New Roman"
  | "BENT WIRE"
  | "Benzin";

export type Editor = {
  presentation: Presentation;
  selection: Selection;
};

export type Background =
  | { type: "color"; value: Color }
  | { type: "image"; value: string };

export type Size = {
  width: number;
  heigth: number;
};

export type Position = {
  x: number;
  y: number;
};

export type SlideElements =
  | {
      id: Id;
      type: "text";
      value: string;
      position: Position;
      fontSize: number;
      fontFamily: Fonts;
      size: Size;
      color: Color;
    }
  | {
      id: Id;
      type: "image";
      src: string;
      size: Size;
      position: Position;
    };

export type Selection = {
  currentSlideId: Id;
  elementIds: Array<Id>;
};

export type Slide = {
  id: Id;
  elements: Array<SlideElements>;
  background: Background;
};

export type Presentation = {
  id: Id;
  title: string;
  slides: Array<Slide>;
};
