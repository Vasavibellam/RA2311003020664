const axios = require("axios");

const getToken = async () => {
  try {

    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/auth",
      {
        email: "vb9437@srmist.edu.in",
        name: "bellam vasavi lakshmi",
        rollNo: "ra2311003020664",
        accessCode: "QkbpxH",
        clientID: "fe1de819-7d9e-40cd-a1c7-f0a37bdc67b9",
        clientSecret: "NbZCvNzXRXarGJaE"
      }
    );

    console.log(response.data);

  } catch (error) {

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
};

getToken();