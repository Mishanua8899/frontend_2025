import type { SlideElements } from "../../custom_types"
import textElem from "./SlideElem.module.css"

type ImageProps = {
    element: SlideElements,
    isActive: boolean,
    isIcon: boolean
    scale: number,
    handleMouseDown: (e: React.MouseEvent, corner: "nw" | "ne" | "sw" | "se") => void
}

function ImageElement(props: ImageProps) {
        return (
        <>
            {props.isActive && !props.isIcon && (
                <>
                    <div 
                        onMouseDown={(e: React.MouseEvent) => props.handleMouseDown(e, 'sw')} 
                        className={textElem.DraggableLeftBottom}
                        style={{
                            position: 'absolute',
                            top: `${props.element.size.heigth}px`,
                            left: '-10px',
                            width: '10px',
                            height: '10px',
                            backgroundColor: 'blue',
                            cursor: 'sw-resize'
                        }}
                    ></div>
                    <div 
                        onMouseDown={(e: React.MouseEvent) => props.handleMouseDown(e, "nw")} 
                        className={textElem.DraggableLeftTop}
                        style={{
                            position: 'absolute',
                            top: `-10px`,
                            left: `-10px`,
                            width: '10px',
                            height: '10px',
                            backgroundColor: 'blue',
                            cursor: 'nw-resize'
                        }}
                    ></div>
                    <div 
                        onMouseDown={(e: React.MouseEvent) => props.handleMouseDown(e, "ne")} 
                        className={textElem.DraggableRigthTop}
                        style={{
                            position: 'absolute',
                            top: `-10px`,
                            left: `${props.element.size.width}px`,
                            width: '10px',
                            height: '10px',
                            backgroundColor: 'blue',
                            cursor: 'ne-resize'
                        }}
                    ></div>
                    <div 
                        onMouseDown={(e: React.MouseEvent) => props.handleMouseDown(e, "se")} 
                        className={textElem.DraggableRigthBottom}
                        style={{
                            position: 'absolute',
                            top: `${props.element.size.heigth}px`,
                            left: `${props.element.size.width}px`,
                            width: '10px',
                            height: '10px',
                            backgroundColor: 'blue',
                            cursor: 'se-resize'
                        }}
                    ></div>
                </>
            )}
            
            {props.element.type === 'image' &&
                <img
                    src={props.element.src}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        border: props.isActive ? "2px solid #007bff" : "none",
                        boxSizing: "border-box",
                    }}
                    alt=""
                />
            }
            {
                props.element.type === 'text' &&
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        border: props.isActive ? "2px solid #007bff" : "none",
                        padding: "4px",
                        boxSizing: "border-box",
                        fontFamily: props.element.fontFamily,
                        fontSize: `${props.element.fontSize * props.scale}px`,
                        color: props.element.color,
                    }}
                >
                    {props.element.value}
                </div>
            }
        </>
    )
}

export default ImageElement;