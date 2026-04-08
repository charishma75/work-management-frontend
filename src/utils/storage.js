import api from './api';

export async function getJobs() {
  try {
    const res = await api.get('/jobs');
    return res.data;
  } catch (e) {
    return [];
  }
}

export async function saveJob(job) {
  if (job.id) {
    const res = await api.put(`/jobs/${job.id}`, job);
    return res.data;
  } else {
    const res = await api.post('/jobs', job);
    return res.data;
  }
}

export async function updateJob(id, updates) {
  const res = await api.put(`/jobs/${id}`, updates);
  return res.data;
}

export async function setJobStatus(id, status) {
  return await updateJob(id, { status });
}

export async function getApplications() {
  const res = await api.get('/applications');
  return res.data;
}

export async function saveApplication(app) {
  const res = await api.post(`/applications`, app);
  return res.data;
}

export async function getApplicationsByStudent(studentEmail) {
  // New API just uses /my based on JWT
  const res = await api.get('/applications/my');
  return res.data;
}

export async function updateApplicationStatus(applicationId, status) {
  await api.put(`/applications/${applicationId}/status`, { status });
}

// Work hours
export async function getWorkHours() {
  const res = await api.get('/workhours');
  return res.data;
}

export async function saveWorkHours(entry) {
  const res = await api.post('/workhours', entry);
  return res.data;
}

export async function updateWorkHoursStatus(entryId, status) {
  await api.put(`/workhours/${entryId}/status`, { status });
}

export async function getWorkHoursByStudent(studentEmail) {
  const res = await api.get('/workhours/my');
  return res.data;
}

// Feedback
export async function getFeedback() {
  const res = await api.get('/feedback');
  return res.data;
}

export async function saveFeedback(fb) {
  const res = await api.post('/feedback', fb);
  return res.data;
}

export async function getFeedbackByStudent(studentEmail) {
  const res = await api.get('/feedback/my');
  return res.data;
}
