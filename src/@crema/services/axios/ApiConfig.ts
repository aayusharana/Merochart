import axios from 'axios';

const apiConfig = axios.create({
<<<<<<< HEAD
  // headers: {
  //   'Content-Type': 'application/json',
  //   'Access-Control-Allow-Origin': '*',
  // },
=======
  headers: {
    'Content-Type': 'application/json',
    // 'Access-Control-Allow-Origin': '*',
  },
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
});
export default apiConfig;
