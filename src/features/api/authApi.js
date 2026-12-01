import apiClient from '../../services/apiClient';

export const loginVendor = async (credentials) => {
  // credentials = { email, password }
  const response = await apiClient.post('/vendor/signin', credentials);
  return response.data;
};