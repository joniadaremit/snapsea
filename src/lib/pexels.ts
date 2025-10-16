import axios, { AxiosInstance } from 'axios';
import { getApiUrl } from './api-config';

export interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  photographer_id: number;
  avg_color: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
  liked: boolean;
  alt: string;
}

export interface PexelsResponse {
  total_results: number;
  page: number;
  per_page: number;
  photos: PexelsPhoto[];
  next_page?: string;
}

export interface GalleryApiResponse {
  success: boolean;
  data: PexelsPhoto[];
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    has_more: boolean;
  };
  meta: {
    source: string;
    version: string;
    timestamp: string;
  };
}

export class PexelsAPI {
  private client: AxiosInstance;

  constructor() {
    // Use internal API route with dynamic base URL
    this.client = axios.create({
      baseURL: getApiUrl(''),
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000, // 10 seconds timeout
    });
  }

  async searchPhotos(
    query: string,
    page = 1,
    perPage = 15,
  ): Promise<PexelsResponse> {
    try {
      const response = await this.client.get('/photos', {
        params: {
          query: query,
          per_page: perPage,
          page: page,
        },
      });

      const apiResponse: GalleryApiResponse = response.data;

      // Transform back to expected format
      return {
        photos: apiResponse.data,
        total_results: apiResponse.pagination.total,
        page: apiResponse.pagination.current_page,
        per_page: apiResponse.pagination.per_page,
        next_page: apiResponse.pagination.has_more ? 'available' : undefined,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `API error: ${error.response?.status || error.message}`,
        );
      }
      throw error;
    }
  }

  async getCuratedPhotos(page = 1, perPage = 15): Promise<PexelsResponse> {
    try {
      const response = await this.client.get('/photos', {
        params: {
          query: 'curated', // Use a default query for curated
          per_page: perPage,
          page: page,
        },
      });

      const apiResponse: GalleryApiResponse = response.data;

      // Transform back to expected format
      return {
        photos: apiResponse.data,
        total_results: apiResponse.pagination.total,
        page: apiResponse.pagination.current_page,
        per_page: apiResponse.pagination.per_page,
        next_page: apiResponse.pagination.has_more ? 'available' : undefined,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `API error: ${error.response?.status || error.message}`,
        );
      }
      throw error;
    }
  }
}
