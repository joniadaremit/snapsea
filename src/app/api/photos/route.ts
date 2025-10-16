import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import https from 'https';

const PEXELS_API_KEY = process.env.NEXT_PUBLIC_PEXELS_API_KEY || '';
const PEXELS_BASE_URL = 'https://api.pexels.com/v1';

// Create HTTPS agent to handle SSL certificate issues
const httpsAgent = new https.Agent({
  rejectUnauthorized: false, // Bypass SSL certificate validation for development
  keepAlive: true,
  timeout: 15000,
});

// Create axios instance for Pexels API
const pexelsClient = axios.create({
  baseURL: PEXELS_BASE_URL,
  headers: {
    Authorization: PEXELS_API_KEY,
    'Content-Type': 'application/json',
    'User-Agent': 'Snapsea/1.0',
  },
  timeout: 15000,
  httpsAgent: httpsAgent,
  validateStatus: (status) => status < 500, // Accept all status codes below 500
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const page = parseInt(searchParams.get('page') || '1');
  const perPage = parseInt(searchParams.get('per_page') || '20');

  try {
    let response;
    const baseParams = {
      per_page: perPage,
      page: page,
    };

    const requestConfig = {
      timeout: 15000,
    };

    if (query && query.trim()) {
      // Search photos
      response = await pexelsClient.get('/search', {
        ...requestConfig,
        params: { ...baseParams, query: query },
      });
    } else {
      // Get curated photos
      response = await pexelsClient.get('/curated', {
        ...requestConfig,
        params: baseParams,
      });
    }

    // Check if response is successful
    if (response.status >= 400) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return NextResponse.json(response.data);
  } catch (error) {
    console.error('API Error Details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      code: axios.isAxiosError(error) ? error.code : 'UNKNOWN',
      status: axios.isAxiosError(error) ? error.response?.status : 'N/A',
    });

    // Return mock data for development if API fails
    if (process.env.NODE_ENV === 'development') {
      return NextResponse.json({
        total_results: 0,
        page: page,
        per_page: perPage,
        photos: [],
        error: 'API temporarily unavailable - using mock data',
      });
    }

    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;
      const message =
        error.response?.data?.error ||
        error.message ||
        'Failed to fetch photos';

      return NextResponse.json({ error: message }, { status });
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
