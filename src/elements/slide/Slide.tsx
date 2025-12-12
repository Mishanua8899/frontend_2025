import type { Slide } from "../../custom_types"
import slide from "./slide.module.css"
import ResizableElement from "../resizeElement/resizeElement";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearElementSelection } from "../redux/presentationSlice";
import type { RootState } from "../redux/store";

type SlideProps = {
    slide: Slide,
    scale: number,
    isIcon: boolean,
}

export default function Slide(props: SlideProps) {
    const dispatch = useDispatch();
    const handleSlideClick = useCallback((e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            dispatch(clearElementSelection());
        }
    }, [dispatch]);
    return (
        <div
            style={{
                backgroundColor: props.slide.background.type === "color" ? props.slide.background.value : "",
                backgroundImage: props.slide.background.type === "image" ? `url(${props.slide.background.value})` : "none",
                backgroundPosition: props.slide.background.type === "image" ? "center" : "none",
            }}
            onClick={handleSlideClick}
            className={slide.slide}
            key={props.slide.id}
            id={`slide-${props.slide.id}`}
        >
            {props.slide.elements.map((element) => (
                <ResizableElement
                    size={element.size}
                    position={element.position}
                    key={element.id}
                    element={element}
                    scale={props.scale}
                    isIcon={props.isIcon}
                />
            ))}
        </div>
    )
}

