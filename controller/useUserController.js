import { useState, useEffect } from "react";
import { fetchUsersFromAPI } from "../model/userModel";

export const useUserController = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchUsersFromAPI();
      setUsers(data);
      setLoading(false);
    };

    loadData();

    // Import Bootstrap JS agar interaksi komponen jalan
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return { users, loading };
};
