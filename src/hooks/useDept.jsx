import { useContext } from "react";
import { DeptContext } from "../Context/DeptContext";

function useDept() {
  const context = useContext(DeptContext);

  if (!context) {
    throw new Error("useDept must be used inside DeptProvider");
  }

  return context;
}

export default useDept;
