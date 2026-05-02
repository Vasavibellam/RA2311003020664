const axios = require("axios");

const register = async () => {
  try {

    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/register",
      {
        email: "vb9437@srmist.edu.in",
        name: "Bellam Vasavi Lakshmi",
        mobileNo: "9392491518",
        githubUsername: "vasavibellam",
        rollNo: "RA2311003020664",
        accessCode: "QkbpxH"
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

register();