import SlidePanel from "./components/slidePanel/SlidePanel";
import WorkSpace from "./components/workSpace/WorkSpace";
import SlideSpace from "./components/slideSpace/SlideSpace";
import { initUndoRedo } from "./elements/redux/presentationSlice";
import { useDispatch } from "react-redux";
import { useUndoRedoHotKeys } from "./elements/hooks/UseUndoRedoHotKeys";
import store from "./elements/redux/store";
function App() {
  const dispatch = useDispatch()
  dispatch(initUndoRedo())
  useUndoRedoHotKeys()
  console.log(store.getState().presentation.editor)
  return (

    <>
      <WorkSpace />
      <SlidePanel />
      <SlideSpace />
    </>
  );
}

export default App