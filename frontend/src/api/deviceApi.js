import api from '../api';

export const deviceApi = {
  // Get all devices
  getAllDevices: async () => {
    try {
      const token = localStorage.getItem('token');
      console.log('getAllDevices - Token present:', !!token);
      const response = await api.get('/devices');
      return response.data;
    } catch (error) {
      console.error('getAllDevices error:', error.response?.status, error.response?.data || error.message);
      throw error;
    }
  },

  // Get device by ID
  getDeviceById: async (id) => {
    try {
      const response = await api.get(`/devices/${id}`);
      return response.data;
    } catch (error) {
      console.error('getDeviceById error:', error);
      throw error;
    }
  },

  // Get devices by room
  getDevicesByRoom: async (room) => {
    try {
      const response = await api.get(`/devices/room/${room}`);
      return response.data;
    } catch (error) {
      console.error('getDevicesByRoom error:', error);
      throw error;
    }
  },

  // Get devices by type
  getDevicesByType: async (type) => {
    try {
      const response = await api.get(`/devices/type/${type}`);
      return response.data;
    } catch (error) {
      console.error('getDevicesByType error:', error);
      throw error;
    }
  },

  // Create device
  createDevice: async (deviceData) => {
    try {
      const response = await api.post('/devices', deviceData);
      return response.data;
    } catch (error) {
      console.error('createDevice error:', error);
      throw error;
    }
  },

  // Update device
  updateDevice: async (id, deviceData) => {
    try {
      const response = await api.put(`/devices/${id}`, deviceData);
      return response.data;
    } catch (error) {
      console.error('updateDevice error:', error);
      throw error;
    }
  },

  // Update device status
  updateDeviceStatus: async (id, status) => {
    try {
      const response = await api.put(`/devices/${id}/status/${status}`);
      return response.data;
    } catch (error) {
      console.error('updateDeviceStatus error:', error);
      throw error;
    }
  },

  // Delete device
  deleteDevice: async (id) => {
    try {
      await api.delete(`/devices/${id}`);
    } catch (error) {
      console.error('deleteDevice error:', error);
      throw error;
    }
  },
};
