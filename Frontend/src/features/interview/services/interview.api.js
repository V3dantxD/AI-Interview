import axios from "axios";

export async function generateInterviewReport(formData) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/interview/",
      formData,
      {
        withCredentials: true,
      },
    );
    // console.log(response.data);

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export const getInterviewReportById = async (interviewId) => {
  try {
    const response = await axios.get(
      `http://localhost:3000/api/interview/report/${interviewId}`,
      {
        withCredentials: true,
      },
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const getAllInterviewReport = async () => {
  try {
    const response = await axios.get("http://localhost:3000/api/interview/", {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const generateResumePdf = async ({ interviewReportId }) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewReportId}`,
    null,
    {
      responseType: "blob",
    },
  );

  return response.data;
};
