const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2Yjk0MzdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjQ3OCwiaWF0IjoxNzc3NzAxNTc4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZGYxOTBlZGQtZTM3OC00N2M0LTgyZDMtNDM2ZGQyMGY5MzRjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYmVsbGFtIHZhc2F2aSBsYWtzaG1pIiwic3ViIjoiZmUxZGU4MTktN2Q5ZS00MGNkLWExYzctZjBhMzdiZGM2N2I5In0sImVtYWlsIjoidmI5NDM3QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoiYmVsbGFtIHZhc2F2aSBsYWtzaG1pIiwicm9sbE5vIjoicmEyMzExMDAzMDIwNjY0IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiZmUxZGU4MTktN2Q5ZS00MGNkLWExYzctZjBhMzdiZGM2N2I5IiwiY2xpZW50U2VjcmV0IjoiTmJaQ3ZOelhSWGFyR0phRSJ9.l-H9jn4K_-9dXksdZ94VvI2xRa71-xiWFb9Lwuh1ho0";
const fetchNotifications = async () => {
  try {

    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    return response.data.notifications;

  } catch (error) {

    process.stdout.write(
      `API ERROR: ${error.message}\n`
    );

    if (error.response) {
      process.stdout.write(
        `STATUS: ${error.response.status}\n`
      );
    }

    throw new Error("Failed to fetch notifications");
  }
};

module.exports = fetchNotifications;