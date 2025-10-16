import axios, { AxiosInstance } from 'axios';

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

export class PexelsAPI {
  private client: AxiosInstance;

  constructor(apiKey: string) {
    this.client = axios.create({
      baseURL: 'https://api.pexels.com/v1',
      headers: {
        Authorization: apiKey,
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
      const response = await this.client.get('/search', {
        params: {
          query: query,
          per_page: perPage,
          page: page,
        },
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Pexels API error: ${error.response?.status || error.message}`,
        );
      }
      throw error;
    }
  }

  async getCuratedPhotos(page = 1, perPage = 15): Promise<PexelsResponse> {
    try {
      const response = await this.client.get('/curated', {
        params: {
          per_page: perPage,
          page: page,
        },
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Pexels API error: ${error.response?.status || error.message}`,
        );
      }
      throw error;
    }
  }
}
