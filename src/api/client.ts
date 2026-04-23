import axios from 'axios';
import {Platform} from 'react-native';

export const apiBaseUrl = Platform.OS === 'android'
  ? 'http://192.168.31.195:8080'
  : 'http://localhost:8080';

export const createApiClient = (token?: string | null) => {
  const client = axios.create({
    baseURL: apiBaseUrl,
  });

  client.interceptors.request.use((config: any) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return client;
};