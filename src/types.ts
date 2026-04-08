/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Temple {
  id: string;
  name: string;
  deity: string;
  location: string;
  state: string;
  image: string;
  description: string;
  timings: string;
  entryType: 'Free' | 'Paid' | 'Donation';
  price: number;
  rating: number;
  religion: 'Hindu' | 'Sikh' | 'Jain' | 'Buddhist';
  isPopular?: boolean;
  specialty?: string;
}

export interface Booking {
  id: string;
  templeId: string;
  date: string;
  slot: string;
  visitors: number;
  totalAmount: number;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  qrCode: string;
}
