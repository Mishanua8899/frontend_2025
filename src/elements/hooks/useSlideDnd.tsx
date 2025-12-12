import type { Editor, Id } from "../../custom_types";
import { useState } from "react";

export function useSlideDnd(
  editor: Editor,
  onEditorChange: (newEditor: Editor) => void,
) {
  const [draggedSlideId, setDraggedSlideId] = useState<Id | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, slideId: Id) => {
    setDraggedSlideId(slideId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetSlideId: Id,
  ) => {
    e.preventDefault();

    if (!draggedSlideId || draggedSlideId === targetSlideId) {
      return;
    }

    const slides = [...editor.presentation.slides];
    const draggedIndex = slides.findIndex(
      (slide) => slide.id === draggedSlideId,
    );
    const targetIndex = slides.findIndex((slide) => slide.id === targetSlideId);

    if (draggedIndex === -1 || targetIndex === -1) {
      return;
    }

    const [movedSlide] = slides.splice(draggedIndex, 1);
    slides.splice(targetIndex, 0, movedSlide);

    const newEditor: Editor = {
      ...editor,
      presentation: {
        ...editor.presentation,
        slides: slides,
      },
    };

    onEditorChange(newEditor);
    setDraggedSlideId(null);
  };

  return {
    handleDragStart,
    handleDragOver,
    handleDrop,
  };
}
