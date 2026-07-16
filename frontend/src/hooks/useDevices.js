import { create } from 'zustand';
import { deviceApi } from '../api/deviceApi';

const useDevices = create((set, get) => ({
  devices: [],
  loading: false,
  error: null,
  selectedDevice: null,

  // Fetch all devices
  fetchDevices: async () => {
    set({ loading: true, error: null });
    try {
      const data = await deviceApi.getAllDevices();
      set({ devices: data, loading: false });
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch devices',
        loading: false,
      });
    }
  },

  // Fetch device by ID
  fetchDeviceById: async (id) => {
    set({ loading: true, error: null });
    try {
      const data = await deviceApi.getDeviceById(id);
      set({ selectedDevice: data, loading: false });
      return data;
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch device',
        loading: false,
      });
    }
  },

  // Fetch devices by room
  fetchDevicesByRoom: async (room) => {
    set({ loading: true, error: null });
    try {
      const data = await deviceApi.getDevicesByRoom(room);
      set({ devices: data, loading: false });
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch devices by room',
        loading: false,
      });
    }
  },

  // Fetch devices by type
  fetchDevicesByType: async (type) => {
    set({ loading: true, error: null });
    try {
      const data = await deviceApi.getDevicesByType(type);
      set({ devices: data, loading: false });
    } catch (error) {
      set({
        error: error.message || 'Failed to fetch devices by type',
        loading: false,
      });
    }
  },

  // Create device
  createDevice: async (deviceData) => {
    set({ loading: true, error: null });
    try {
      const newDevice = await deviceApi.createDevice(deviceData);
      set((state) => ({
        devices: [...state.devices, newDevice],
        loading: false,
      }));
      return newDevice;
    } catch (error) {
      set({
        error: error.message || 'Failed to create device',
        loading: false,
      });
      throw error;
    }
  },

  // Update device
  updateDevice: async (id, deviceData) => {
    set({ loading: true, error: null });
    try {
      const updatedDevice = await deviceApi.updateDevice(id, deviceData);
      set((state) => ({
        devices: state.devices.map((d) => (d.id === id ? updatedDevice : d)),
        selectedDevice:
          state.selectedDevice?.id === id ? updatedDevice : state.selectedDevice,
        loading: false,
      }));
      return updatedDevice;
    } catch (error) {
      set({
        error: error.message || 'Failed to update device',
        loading: false,
      });
      throw error;
    }
  },

  // Update device status
  updateDeviceStatus: async (id, status) => {
    set({ loading: true, error: null });
    try {
      const updatedDevice = await deviceApi.updateDeviceStatus(id, status);
      set((state) => ({
        devices: state.devices.map((d) => (d.id === id ? updatedDevice : d)),
        selectedDevice:
          state.selectedDevice?.id === id ? updatedDevice : state.selectedDevice,
        loading: false,
      }));
      return updatedDevice;
    } catch (error) {
      set({
        error: error.message || 'Failed to update device status',
        loading: false,
      });
      throw error;
    }
  },

  // Delete device
  deleteDevice: async (id) => {
    set({ loading: true, error: null });
    try {
      await deviceApi.deleteDevice(id);
      set((state) => ({
        devices: state.devices.filter((d) => d.id !== id),
        selectedDevice:
          state.selectedDevice?.id === id ? null : state.selectedDevice,
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.message || 'Failed to delete device',
        loading: false,
      });
      throw error;
    }
  },

  // Set selected device
  setSelectedDevice: (device) => set({ selectedDevice: device }),

  // Clear error
  clearError: () => set({ error: null }),

  // Clear all state
  reset: () =>
    set({
      devices: [],
      loading: false,
      error: null,
      selectedDevice: null,
    }),
}));

export default useDevices;
