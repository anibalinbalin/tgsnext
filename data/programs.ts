import { ProgramCard } from '@/types';

export const programs: ProgramCard[] = [
  {
    id: 'early-years',
    title: 'Early Years',
    description: 'A joyful, nature-inspired start to learning for ages 3-6.',
    image: {
      src: '/images/Eleazar+Cuadros.(2025)_RosanBosh+-+Previos_32.jpg',
      alt: 'Early Years students learning in nature',
      aspectRatio: '1:1',
    },
  },
  {
    id: 'primary-school',
    title: 'Primary School',
    description: 'Building confidence and curiosity in grades 1-6.',
    image: {
      src: '/images/_(2025)_RosanBosh+-+Previos_13.jpg',
      alt: 'Primary School students engaged in learning',
      aspectRatio: '1:1',
    },
  },
  {
    id: 'secondary-school',
    title: 'Secondary School',
    description: 'Developing critical thinking and independence in grades 7-12.',
    image: {
      src: '/images/_DSC2118.JPG',
      alt: 'Secondary School students collaborating',
      aspectRatio: '1:1',
    },
  },
];
