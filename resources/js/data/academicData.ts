export interface Staff {
  id: string;
  name: string;
  title: string;
  gender: string;
  email: string;
  position: string;
  qualification: string;
  specialization: string;
  educationalBackground: string;
  publications: string[];
  img: string;
}

export interface Department {
  slug: string;
  name: string;
  about: string;
  hod: Staff;
  staff: Staff[];
}

export interface Faculty {
  slug: string;
  name: string;
  about: string;
  dean: {
    name: string;
    img: string;
    bio: string;
  };
  departments: Department[];
}

export const academicData: Faculty[] = [
  {
    slug: 'science',
    name: 'Faculty of Science',
    about: 'The Faculty of Science at Gombe State University is dedicated to excellence in teaching, research, and community service in the various fields of science.',
    dean: {
      name: 'Prof. Hajja Gana Hamza',
      img: '/images/Prof. Hajja Gana Hamza, Dean Faculty of Science.jpg',
      bio: 'Prof. Hajja Gana Hamza is a distinguished scholar and the current Dean of the Faculty of Science.'
    },
    departments: [
      {
        slug: 'computer-science',
        name: 'Computer Science',
        about: 'The Department of Computer Science aims to produce graduates who are well-equipped with theoretical and practical knowledge in computing.',
        hod: {
          id: 'hod-cs',
          name: 'Dr. Musa Mohammed',
          title: 'Associate Professor',
          gender: 'Male',
          email: 'musa.m@gsu.edu.ng',
          position: 'Head of Department',
          qualification: 'Ph.D. Computer Science',
          specialization: 'Artificial Intelligence',
          educationalBackground: 'B.Tech (ATBU), M.Sc (UNILAG), Ph.D (UTM Malaysia)',
          publications: ['Advances in AI 2023', 'Machine Learning in Agriculture 2022'],
          img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
        },
        staff: [
          {
            id: 'staff-1',
            name: 'Dr. Aisha Bukar',
            title: 'Senior Lecturer',
            gender: 'Female',
            email: 'aisha.b@gsu.edu.ng',
            position: 'Senior Lecturer',
            qualification: 'Ph.D. Software Engineering',
            specialization: 'Software Engineering',
            educationalBackground: 'B.Sc (GSU), M.Sc (UK), Ph.D (USA)',
            publications: ['Software Quality Metrics 2021'],
            img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
          }
        ]
      }
    ]
  }
];
