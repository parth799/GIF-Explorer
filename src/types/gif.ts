export interface GifImage {
  url: string;
  width: string;
  height: string;
}

export interface GifImages {
  original: GifImage;
  fixed_height: GifImage;
  fixed_width: GifImage;
  downsized: GifImage;
  preview_gif: GifImage;
}

export interface Gif {
  id: string;
  title: string;
  slug: string;
  url: string;
  images: GifImages;
  username: string;
}

export interface GiphyResponse {
  data: Gif[];
  pagination: {
    total_count: number;
    count: number;
    offset: number;
  };
  meta: {
    status: number;
    msg: string;
  };
}
