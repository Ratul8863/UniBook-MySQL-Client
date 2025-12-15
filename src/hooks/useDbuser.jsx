import { use } from "react";
import { DbUserContext } from "../Context/DbUserContext";

export const useDbUser = () => {
    const dbuserInfo = use(DbUserContext)
  return dbuserInfo;
};
