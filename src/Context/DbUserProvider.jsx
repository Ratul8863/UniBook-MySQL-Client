import { useContext, useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../hooks/useAuth"; // তোমার existing hook
import { DbUserContext } from "./DbUserContext";

export const DbUserProvider = ({ children }) => {
  const { user, loading } = useAuth(); // firebase user
  const [dbUser, setDbUser] = useState(null);
  const [dbLoading, setDbLoading] = useState(true);

  useEffect(() => {
    if (loading) return;

    if (!user?.email) {
      setDbUser(null);
      setDbLoading(false);
      return;
    }

    const fetchDbUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/users/${user.email}`
        );

        if (res.data.exists) {
          setDbUser(res.data.user);
        } else {
          setDbUser(null);
        }
      } catch (error) {
        console.error("❌ DB user fetch failed", error);
        setDbUser(null);
      } finally {
        setDbLoading(false);
      }
    };

    fetchDbUser();
  }, [user, loading]);

const deptInfo = {
    dbUser,
    setDbUser,
    dbLoading,
  };



  return (
    <DbUserContext.Provider value={deptInfo}>
      {children}
    </DbUserContext.Provider>
  );
};

/* ================= CUSTOM HOOK ================= */
