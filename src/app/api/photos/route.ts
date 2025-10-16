import { NextRequest, NextResponse } from 'next/server';

const PEXELS_API_KEY = process.env.PEXELS_API_KEY;
const PEXELS_BASE_URL = 'https://api.pexels.com/v1';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const page = searchParams.get('page') || '1';
  const perPage = searchParams.get('per_page') || '20';

  if (!PEXELS_API_KEY) {
    return NextResponse.json(
      { error: 'API key not configured' },
      { status: 500 },
    );
  }

  try {
    let apiUrl: string;

    // If no query or query is 'curated', use curated endpoint
    if (!query || query === 'curated') {
      apiUrl = `${PEXELS_BASE_URL}/curated?page=${page}&per_page=${perPage}`;
    } else {
      apiUrl = `${PEXELS_BASE_URL}/search?query=${encodeURIComponent(
        query,
      )}&page=${page}&per_page=${perPage}`;
    }

    const response = await fetch(apiUrl, {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.status}`);
    }

    const data = await response.json();

    // Transform and filter data to hide original API structure
    const transformedPhotos = data.photos.map(
      (photo: {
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
        alt: string;
      }) => ({
        id: photo.id,
        width: photo.width,
        height: photo.height,
        url: photo.url,
        photographer: photo.photographer,
        photographer_url: photo.photographer_url,
        photographer_id: photo.photographer_id,
        avg_color: photo.avg_color,
        // Transform src object to hide original structure
        src: {
          original: photo.src.original,
          large2x: photo.src.large2x,
          large: photo.src.large,
          medium: photo.src.medium,
          small: photo.src.small,
          portrait: photo.src.portrait,
          landscape: photo.src.landscape,
          tiny: photo.src.tiny,
        },
        liked: false, // Default value
        alt: photo.alt || `Photo by ${photo.photographer}`,
      }),
    );

    // Return transformed data with generic structure
    return NextResponse.json({
      success: true,
      data: transformedPhotos,
      pagination: {
        current_page: parseInt(page),
        per_page: parseInt(perPage),
        total: data.total_results,
        has_more: data.next_page ? true : false,
      },
      meta: {
        source: 'gallery-api',
        version: '1.0',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error fetching photos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch photos' },
      { status: 500 },
    );
  }
}
