import project1Main from '../assets/Images/Project_1/main.jpeg';
import project1Image1 from '../assets/Images/Project_1/1.jpeg';
import project1Image2 from '../assets/Images/Project_1/2.jpeg';
import project1Image3 from '../assets/Images/Project_1/3.jpeg';

import project2Main from '../assets/Images/Project_2/main.jpeg';
import project2Image1 from '../assets/Images/Project_2/1.jpeg';
import project2Image2 from '../assets/Images/Project_2/2.jpeg';
import project2Image3 from '../assets/Images/Project_2/3.jpeg';

import project3Main from '../assets/Images/Project_3/main.jpeg';
import project3Image1 from '../assets/Images/Project_3/1.jpeg';
import project3Image2 from '../assets/Images/Project_3/2.jpeg';
import project3Image3 from '../assets/Images/Project_3/3.jpeg';

import project4Main from '../assets/Images/Project_4/main.jpeg';
import project4Image1 from '../assets/Images/Project_4/1.jpeg';
import project4Image2 from '../assets/Images/Project_4/2.jpeg';
import project4Image3 from '../assets/Images/Project_4/3.jpeg';

import project5Main from '../assets/Images/Project_5/main.jpeg';
import project5Image1 from '../assets/Images/Project_5/1.jpeg';
import project5Image2 from '../assets/Images/Project_5/2.jpeg';
import project5Image3 from '../assets/Images/Project_5/3.jpeg';

export const projects = [
  {
    id: 1,
    title: 'Modern Family Residence',
    category: 'New Construction',
    client: 'Private Client',
    location: 'Matara, Sri Lanka',
    completion: '2025',
    status: 'Completed',
    services: [
      'New building construction',
      'Masonry and structural work',
      'Exterior finishing',
      'Interior finishing',
      'Final construction works',
    ],
    description: [
      'A modern residential construction project designed to provide a comfortable and practical family living environment. The project focused on creating spacious living areas, functional bedrooms, natural lighting, and a contemporary exterior appearance.',
      'SandaLiya Construction focused on delivering durable construction work while maintaining attention to finishing quality and the requirements of the homeowner.',
    ],

    images: [project1Main, project1Image1, project1Image2, project1Image3],
    sdescription: 'Quality construction built around modern living.',
    featured: true,
    label: 'Featured Project — 01',
    home: true,
  },

  {
    id: 2,
    title: 'Commercial Building Development',
    category: 'New Construction',
    client: 'Southern Business Solutions (Pvt) Ltd',
    location: 'Matara, Sri Lanka',
    completion: '2024',
    status: 'Completed',
    services: [
      'Commercial building construction',
      'Structural work',
      'Interior finishing',
      'Electrical and finishing coordination',
      'Exterior finishing',
    ],
    description: [
      'A modern commercial building developed to provide a functional and professional environment for business operations. The project included carefully planned working spaces, customer areas, and supporting facilities.',
      'The construction focused on creating a durable and practical commercial space while maintaining a clean and contemporary appearance.',
    ],
    images: [project2Main, project2Image1, project2Image2, project2Image3],
    label: 'Project — 02',
    featured: false,
    home: true,
  },

  {
    id: 3,
    title: 'Contemporary Interior Transformation',
    category: 'Interior Design',
    client: 'Private Client',
    location: 'Matara, Sri Lanka',
    completion: '2025',
    status: 'Completed',
    services: [
      'Space planning',
      'Wall and ceiling finishing',
      'Flooring',
      'Decorative finishing',
      'Interior improvements',
    ],
    description: [
      'An interior design and improvement project focused on creating a modern, comfortable, and functional living environment.',
      'The project introduced a contemporary interior style while considering the practical needs of the occupants. Materials, finishes, lighting, and furniture arrangements were selected to create a balanced and welcoming atmosphere.Services Provided',
    ],
    images: [project3Main, project3Image1, project3Image2, project3Image3],
    label: 'Project — 03',
    home: true,
  },

  {
    id: 4,
    title: 'Private Residence Swimming Pool',
    category: 'Swimming Pool Construction',
    client: 'Private Client',
    location: 'Kamburupitiya, Sri Lanka',
    completion: '2025',
    status: 'Completed',
    services: [
      'Swimming pool construction',
      'Pool area development',
      'Surface finishing',
      'Surrounding area improvements',
      'Final finishing',
    ],
    description: [
      'A private swimming pool project developed to enhance the outdoor area of a residential property.',
      'The project focused on creating a relaxing outdoor environment that complements the surrounding property while providing a practical and visually appealing recreational space.',
    ],
    images: [project4Main, project4Image1, project4Image2, project4Image3],
    home: false,
  },

  {
    id: 5,
    title: 'Heritage Property Restoration',
    category: 'Restoration',
    client: 'Private Client',
    location: 'Galle, Sri Lanka',
    completion: '2023',
    status: 'Completed',
    services: [
      'Restoration work',
      'Wall and surface renovation',
      'Exterior improvements',
      'Interior finishing',
      'Painting and finishing',
    ],
    description: [
      'A restoration project focused on improving an existing property while maintaining its original character and architectural appeal.',
      'The project included renovation and finishing work designed to improve the condition, appearance, and usability of the property while respecting its existing character.',
    ],
    images: [project5Main, project5Image1, project5Image2, project5Image3],
    home: false,
  },
  {
    id: 6,
    title: 'Modern Villa Development',
    category: 'New Construction',
    client: 'Private Client',
    location: 'Mirissa, Sri Lanka',
    completion: 'Currently Under Construction',
    status: 'Ongoing',
    services: [],
    description: [
      'A modern residential villa project currently under construction in the southern region of Sri Lanka.',
      'The project is being developed with a focus on contemporary architectural design, comfortable living spaces, and a strong connection between indoor and outdoor areas.',
      'This project is currently under construction. Project details and final photographs will be updated upon completion.',
    ],
    images: [],
    home: false,
  },

  {
    id: 7,
    title: 'Modern Residential Renovation',
    category: 'Reconstruction',
    client: 'Private Client',
    location: 'Dikwella, Sri Lanka',
    completion: 'Currently Under Construction',
    status: 'Ongoing',
    services: [],
    description: [
      'A residential renovation and reconstruction project currently being carried out to improve the functionality and appearance of an existing family property.',
      'The project is currently underway. Further project information and completed photographs will be added after the construction work is completed.',
      'This project is currently under construction. Project details and final photographs will be updated upon completion.',
    ],
    images: [],
    home: false,
  },
];
