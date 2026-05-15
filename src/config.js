export const BASE_URL = 'http://localhost:5000/api/v1';

const getToken = () => {
  return localStorage.getItem('token');
};

export default getToken;
