import { ButtonWorkSpace } from "../../elements/buttonWorkSpace/ButtonWorkSpace";
import workSpace from "./workSpace.module.css";
import { changePresentationTitle } from "../../elements/redux/presentationSlice";
import buttons from "../../elements/buttonWorkSpace/buttons";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../elements/redux/store";
 


function WorkSpace() {
 
  const dispatch = useDispatch();
  const editor = useSelector((state: RootState) => state.presentation.editor);
  const handleEditorChange = (inputTitle: string) => {
    dispatch(changePresentationTitle(inputTitle))
  }


  return (
    <>
      <input
        type="text"
        placeholder="Введите новое название презентации"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const inputTitle = e.target.value;
          handleEditorChange(inputTitle)
        }}
      />
      <h2>{editor.presentation.title}</h2>
      <div className={workSpace.workPanel}>
        <div className={workSpace.buttonField}>
          {buttons.map((button) => (
            <ButtonWorkSpace 
              key={button.text} 
              text={button.text} 
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default WorkSpace;