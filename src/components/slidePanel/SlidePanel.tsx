import slidePanel from "./slidePanel.module.css";
import SlideIcon from "../../elements/slideIcon/SlideIcon";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../elements/redux/store";
import { updateEditor } from "../../elements/redux/presentationSlice";
import { useSlideDnd } from "../../elements/hooks/useSlideDnd";

function SlidePanel() {
  const dispatch = useDispatch();
  const editor = useSelector((state: RootState) => state.presentation.editor);
  function OnSlideClick(id: string) {
    console.log(`Клик на слайд ID: ${id}`);
   
    const newEditor = {
      ...editor,
      selection: {
        currentSlideId: id,
        elementIds:[],
      }
    }
    dispatch(updateEditor(newEditor))
  }

  const {
    handleDragStart,
    handleDragOver,
    handleDrop,
  } = useSlideDnd(editor, (newEditor) => {
    dispatch(updateEditor(newEditor));
  });


  return (
    <>
      <div className={slidePanel.slidePanel}>
        <h3 className={slidePanel.headline}>Слайды презентации</h3>
        <div className={slidePanel.slideIcons}>
          {editor.presentation.slides.map((slide, index) => (
            <div
              className={slidePanel.slideAndIndex}
              key={slide.id}
              onClick={() => OnSlideClick(slide.id)}
              draggable="true"
              onDragStart={(e) => handleDragStart(e, slide.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, slide.id)}
            >
              <span style={{ color: "black" }}>{index + 1}</span>
              <SlideIcon slide={slide} active={slide.id == editor.selection.currentSlideId}/>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default SlidePanel;
