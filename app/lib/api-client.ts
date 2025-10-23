import type { components } from '../types/api';

type Drug = components['schemas']['Drug'];
type ApiError = components['schemas']['Error'];

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  async getDrug(id: string): Promise<Drug> {
    const response = await fetch(`${this.baseUrl}/api/drugs/${id}`);
    
    if (!response.ok) {
      const error: ApiError = await response.json();
      throw new Error(error.error);
    }
    
    return response.json();
  }
}

export const apiClient = new ApiClient();