import axios from 'axios';

const API = axios.create({
  baseURL: 'https://boda-backend-wuea.onrender.com/api/admin',
  headers: { 'Content-Type': 'application/json' },
});

// Dashboard stats
export const getStats = () => API.get('/stats');

// Drivers
export const getDrivers = () => API.get('/all-drivers');
export const getPendingDrivers = () => API.get('/pending-drivers');
export const approveDriver = (id) => API.put(`/approve-driver/${id}`);
export const rejectDriver = (id, reason) => API.put(`/reject-driver/${id}`, { reason });
export const blockDriver = (id) => API.put(`/block-user/${id}`, { is_blocked: true });

// Customers (Riders)
export const getCustomers = () => API.get('/all-riders');
export const blockCustomer = (id) => API.put(`/block-user/${id}`, { is_blocked: true });

// Rides
export const getRides = () => API.get('/all-rides');
export const getRideDetails = (id) => API.get(`/rides/${id}`);

// Earnings
export const getEarnings = () => API.get('/stats');
export const getTransactions = () => API.get('/transactions');

// Support
export const getSupportTickets = () => API.get('/support');
export const replyToTicket = (id, message) => API.post(`/support/${id}/reply`, { message });

export default API;