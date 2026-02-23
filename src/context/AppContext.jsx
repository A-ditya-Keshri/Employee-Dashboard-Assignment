import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);

  // No longer need this useEffect for user since we do it in state init
  useEffect(() => {
    // Keep it empty or remove if not needed for anything else
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('https://backend.jotish.in/backend_dev/gettabledata.php', {
        username,
        password
      });

      // If we get TABLE_DATA, the credentials are valid
      if (response.data && response.data.TABLE_DATA) {
        const userData = { username, password }; // Store password to use in subsequent fetch calls
        setUser(userData);
        sessionStorage.setItem('user', JSON.stringify(userData));
        return true;
      } else {
        setError('Invalid username or password');
        return false;
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please check your credentials.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };

  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    console.log('Fetching employees...');
    try {
      const response = await axios.post('https://backend.jotish.in/backend_dev/gettabledata.php', {
        username: user?.username || 'test',
        password: user?.password || '123456'
      });

      console.log('API Response received:', response.data);

      let rawData = null;
      if (response.data && response.data.TABLE_DATA) {
        rawData = response.data.TABLE_DATA.data || response.data.TABLE_DATA;
      }

      if (Array.isArray(rawData)) {
        // Map the array of arrays to objects
        const mappedData = rawData.map((item, index) => {
          // Structure: [Name, Position, Office, Extn, Start Date, Salary]
          return {
            id: String(index + 1),
            employee_name: item[0] || 'Unknown',
            employee_designation: item[1] || 'Staff',
            employee_city: item[2] || 'Global',
            employee_extension: item[3] || 'N/A',
            employee_join_date: item[4] || 'N/A',
            employee_salary: item[5] || '$0',
            raw: item
          };
        });
        setEmployees(mappedData);
        console.log(`Loaded ${mappedData.length} employees`);
      } else {
        console.error('Unexpected data format:', response.data);
        setError('Unexpected API response format. Check console for details.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to connect to API';
      setError(`API Error: ${msg}`);
      console.error('Full API Error:', err);

      if (err.message === 'Network Error') {
        setError('API Error: Network Error (Possible CORS issue). Check browser console.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      employees, fetchEmployees, loading, error,
      capturedImage, setCapturedImage
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
