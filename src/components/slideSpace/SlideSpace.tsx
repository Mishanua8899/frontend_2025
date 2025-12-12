import { useSelector } from "react-redux";
import Slide from "../../elements/slide/Slide";
import slideSpace from "./slideSpace.module.css";
import type { RootState } from "../../elements/redux/store";

function SlideSpace() {
  const slides = useSelector((state:RootState) => state.presentation.editor.presentation.slides)
  const currentSlideId = useSelector((state:RootState) => state.presentation.editor.selection.currentSlideId)
  return (
    <>
      <div className={slideSpace.slideSpace}>

        {slides.map(
          (slide) =>
            slide.id === currentSlideId && (
              <Slide key={slide.id} slide={slide} scale={1} isIcon={false}/>
            ),
        )}
      </div>
    </>
  );
}

export default SlideSpace;