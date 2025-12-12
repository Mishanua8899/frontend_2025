import Slide from "../slide/Slide";
import type { Slide as SlideType } from "../../custom_types";
import slideIconStyles from "./slideIcon.module.css"; // Создайте этот файл если нужно

type Props = {
  active: boolean;
  slide: SlideType;
};

function SlideIcon(props: Props) {
  return (
    <div className={slideIconStyles.slideIconContainer}>
      <Slide slide={props.slide} scale={0.1} isIcon={true}/>
      {props.active && (
        <div className={slideIconStyles.activeBorder}></div>
      )}
    </div>
  )
}

export default SlideIcon;