import axios from "axios";

const API = "http://localhost:5000/api/jobs";

export const createJob = async (jobData) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(API, jobData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getMyJobs = async () => {
  const token = localStorage.getItem("token");
  const response = await axios.get(`${API}/my-jobs`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getAvailableJobs = async () => {
  const token = localStorage.getItem("token");
  const response = await axios.get(`${API}/available`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const updateJob = async (id, jobData) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(`${API}/${id}`, jobData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const deleteJob = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getJobById = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const completeJob = async (jobId) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API}/complete/${jobId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getDashboardStats = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API}/dashboard-stats`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getWorkHistory = async () => {

  const token = localStorage.getItem("token");

  const response = await axios.get(`${API}/work-history`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;

};