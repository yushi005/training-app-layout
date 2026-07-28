export type ModuleId = 'BNS' | 'BNSS' | 'BSA';

export type PdfDoc = {
  id: string;
  title: string;
  subtitle: string;
  pages: number;
  sizeKb: number;
  url: string;
};

export type LawModule = {
  id: ModuleId;
  title: string;
  shortDescription: string;
  longDescription: string;
  year: number;
  docs: PdfDoc[];
};

export const modules: LawModule[] = [
  {
    id: 'BNS',
    title: 'Bharatiya Nyaya Sanhita',
    shortDescription: 'New penal code replacing IPC, 1860',
    longDescription: 'Substantive criminal law',
    year: 2023,
    docs: [
      {
        id: 'bns-full',
        title: 'Bharatiya Nyaya Sanhita, 2023 — Full Act',
        subtitle: 'Official gazette copy',
        pages: 128,
        sizeKb: 1600,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf',
      },
      {
        id: 'bns-overview',
        title: 'BNS Overview & Section Mapping',
        subtitle: 'Quick reference for cadets',
        pages: 96,
        sizeKb: 980,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf',
      },
      {
        id: 'bns-offences-body',
        title: 'Offences Against Body — Study Notes',
        subtitle: 'Chapter VI focussed reading',
        pages: 32,
        sizeKb: 420,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20062/1/a2023-45.pdf',
      },
    ],
  },
  {
    id: 'BNSS',
    title: 'Bharatiya Nagarik Suraksha Sanhita',
    shortDescription: 'New procedural code replacing CrPC, 1973',
    longDescription: 'Procedural criminal law',
    year: 2023,
    docs: [
      {
        id: 'bnss-full',
        title: 'Bharatiya Nagarik Suraksha Sanhita, 2023 — Full Act',
        subtitle: 'Official gazette copy',
        pages: 210,
        sizeKb: 2400,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20063/1/a2023-46.pdf',
      },
      {
        id: 'bnss-overview',
        title: 'BNSS Overview & Section Mapping',
        subtitle: 'Quick reference for cadets',
        pages: 110,
        sizeKb: 1150,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20063/1/a2023-46.pdf',
      },
      {
        id: 'bnss-arrest',
        title: 'Arrest, Search & Seizure — Study Notes',
        subtitle: 'Chapters V–VIII focussed reading',
        pages: 44,
        sizeKb: 560,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20063/1/a2023-46.pdf',
      },
    ],
  },
  {
    id: 'BSA',
    title: 'Bharatiya Sakshya Adhiniyam',
    shortDescription: 'New evidence act replacing Indian Evidence Act, 1872',
    longDescription: 'Law of evidence',
    year: 2023,
    docs: [
      {
        id: 'bsa-full',
        title: 'Bharatiya Sakshya Adhiniyam, 2023 — Full Act',
        subtitle: 'Official gazette copy',
        pages: 72,
        sizeKb: 890,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20064/1/a2023-47.pdf',
      },
      {
        id: 'bsa-overview',
        title: 'BSA Overview & Section Mapping',
        subtitle: 'Quick reference for cadets',
        pages: 58,
        sizeKb: 640,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20064/1/a2023-47.pdf',
      },
      {
        id: 'bsa-electronic',
        title: 'Electronic & Digital Evidence — Study Notes',
        subtitle: 'Sections 61–65 focussed reading',
        pages: 28,
        sizeKb: 360,
        url: 'https://www.indiacode.nic.in/bitstream/123456789/20064/1/a2023-47.pdf',
      },
    ],
  },
];

export function getModule(id: ModuleId): LawModule | undefined {
  return modules.find((m) => m.id === id);
}

export function formatSize(kb: number): string {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}

export const totalManuals = modules.reduce((n, m) => n + m.docs.length, 0);
