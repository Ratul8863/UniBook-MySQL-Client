import { useEffect, useState } from "react";
import { DeptContext } from "./DeptContext";

const DeptProvider = ({ children}) => {
  const [deptData, setDeptData] = useState(null);
  const [faculty, setFaculty] = useState([]);
  const [dept, setDept] = useState("CSE");
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    if (!dept) return;

    setLoading(true);
    fetch(`http://localhost:5000/department/${dept}`)
      .then(res => res.json())
      .then(data => {
        setDeptData(data.department);
        setFaculty(data.faculty);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [dept]); // 🔥 dept change হলেই fetch


  console.log(deptData)
  const dbuserInfo = {
    deptData,
    faculty,
    loading,
    dept,
    setDept,
  };

  return (
    <DeptContext.Provider value={dbuserInfo}>
      {children}
    </DeptContext.Provider>
  );
};

export default DeptProvider;
