export interface Certificate {
  name: string;
  issuer: string;
  year?: string;
  url?: string;
}

// Add your real certificates here. The Certificates section stays hidden while this list is empty.
export const certificates: Certificate[] = [];
