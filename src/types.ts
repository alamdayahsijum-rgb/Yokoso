export interface News {
  id: number;
  title: string;
  content: string;
  date: string;
  image: string;
  category: string;
}

export interface Application {
  id: number;
  type: string;
  name: string;
  nik: string;
  address: string;
  phone: string;
  description: string;
  status: 'diproses' | 'disetujui' | 'selesai';
  created_at: string;
}

export interface Complaint {
  id: number;
  name: string;
  category: string;
  description: string;
  image?: string;
  status: string;
  created_at: string;
}
