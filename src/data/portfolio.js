// Portfolio data - Update this file with your personal information

export const PROFILE = {
    name: 'Manish C. Mishra',
    title: 'Python Developer | Data Science | Web Development',
    tagline: 'MCA Student | Python Web Developer | Data Science Enthusiast',
    avatar: require('../../assets/linkin image.png'),
    location: 'Nagpur, Maharashtra, India',
    email: 'mishramanish2796@gmail.com',
    phone: '+91-8600926373',
    bio: `MCA student with hands-on experience in data science and Python-based web development, currently interning at Cyberathon Technology Pvt. Ltd. Skilled in data preprocessing, machine learning fundamentals, and full-stack development. Passionate about solving real-world problems with code and data.`,
};

export const SOCIAL_LINKS = [
    {
        id: '1',
        name: 'GitHub',
        icon: 'logo-github',
        url: 'https://github.com/manishm-2796',
        color: '#333',
    },
    {
        id: '2',
        name: 'LinkedIn',
        icon: 'logo-linkedin',
        url: 'https://www.linkedin.com/in/manish-mishra-067830334/',
        color: '#0077B5',
    },
    {
        id: '3',
        name: 'X',
        icon: 'logo-x',
        url: 'https://twitter.com/@DevManishX',
        color: '#000000',
    },
    {
        id: '4',
        name: 'Instagram',
        icon: 'logo-instagram',
        url: 'https://instagram.com/maneesh_264',
        color: '#E1306C',
    },
];

export const SKILLS = [
    {
        id: '1',
        category: 'Programming Languages',
        items: [
            { name: 'Python', level: 90 },
            { name: 'Java', level: 75 },
            { name: 'C/C++', level: 70 },
            { name: 'JavaScript', level: 80 },
            { name: 'PHP', level: 75 },
        ],
    },
    {
        id: '2',
        category: 'Data Science & ML',
        items: [
            { name: 'NumPy', level: 85 },
            { name: 'Pandas', level: 85 },
            { name: 'Matplotlib', level: 80 },
            { name: 'Scikit-learn', level: 75 },
            { name: 'OpenCV', level: 70 },
        ],
    },
    {
        id: '3',
        category: 'Web Technologies',
        items: [
            { name: 'HTML/CSS', level: 85 },
            { name: 'JavaScript', level: 80 },
            { name: 'PHP', level: 75 },
            { name: 'SQL Server', level: 80 },
            { name: 'MySQL', level: 85 },
        ],
    },
    {
        id: '4',
        category: 'Tools & Platforms',
        items: [
            { name: 'GitHub', level: 85 },
            { name: 'VS Code', level: 90 },
            { name: 'Jupyter Notebook', level: 80 },
            { name: 'Apache Server', level: 75 },
            { name: 'NetBeans', level: 70 },
        ],
    },
];

export const PROJECTS = [
    {
        id: '1',
        title: 'Online Resort Booking Management System',
        description: 'A full-stack web application that automates resort bookings, user management, and administrative reporting. Implemented user registration, secure login, booking system, admin panel, and automated report generation — reducing manual booking effort.',
        image: null,
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Java', 'MySQL'],
        github: 'https://github.com/manishm-2796/online-resort-booking-management-system',
        demo: null,
        featured: true,
    },
    {
        id: '2',
        title: 'Pollution Control by Identifying Potential Land for Afforestation',
        description: 'A Python-based image processing system that identifies suitable land for afforestation using satellite maps. Applied Mean Shift segmentation on satellite images to detect barren land and map afforestation zones to support environmental pollution control efforts.',
        image: null,
        technologies: ['Python', 'NumPy', 'OpenCV', 'PIL', 'Google Maps API'],
        github: 'https://github.com/manishm-2796/pollution-control-by-afforestation',
        demo: null,
        featured: true,
    },
];

export const EXPERIENCE = [
    {
        id: '1',
        role: 'Web Development in Python',
        company: 'Cyberathon Technology Pvt. Ltd.',
        location: 'Nagpur, Maharashtra, India',
        startDate: 'Dec 2025',
        endDate: 'Present',
        current: true,
        description: [
            'Building and maintaining Python-based web applications using Django and related frameworks',
            'Developing dynamic features including user authentication, data dashboards, and API integrations',
            'Collaborating with the team on full project lifecycle from design to deployment',
        ],
    },
    {
        id: '2',
        role: 'Data Science Intern',
        company: 'IT-Networkz',
        location: 'Remote',
        startDate: 'Aug 2025',
        endDate: 'Sep 2025',
        current: false,
        description: [
            'Performed data preprocessing, cleaning, and visualization on real-world business datasets',
            'Applied Python libraries (NumPy, Pandas, Matplotlib) for exploratory data analysis',
            'Contributed to predictive modeling pipelines and generated analytical reports for stakeholders',
        ],
    },
];

export const EDUCATION = [
    {
        id: '1',
        degree: 'Master of Computer Applications (MCA)',
        school: 'IICC, RTMNU',
        location: 'Nagpur, Maharashtra, India',
        startDate: 'Sep 2024',
        endDate: 'Present',
        gpa: null,
    },
    {
        id: '2',
        degree: 'Bachelor of Computer Applications (BCA)',
        school: 'Indira Gandhi National Open University (IGNOU)',
        location: 'Nagpur, Maharashtra, India',
        startDate: 'Aug 2019',
        endDate: 'Sep 2024',
        gpa: '63.25%',
    },
    {
        id: '3',
        degree: 'Diploma in Event Management (DEVMT)',
        school: 'Indira Gandhi National Open University (IGNOU)',
        location: 'Nagpur, Maharashtra, India',
        startDate: 'Apr 2024',
        endDate: 'May 2026',
        gpa: null,
    },
];

export const CERTIFICATIONS = [
    {
        id: '1',
        name: 'Python for Data Science',
        issuer: 'Great Learning',
        date: 'Jul 2023',
        credentialUrl: 'https://greatlearning.com',
    },
    {
        id: '2',
        name: 'Artificial Intelligence with Machine Learning',
        issuer: 'Skilligence EDTech Pvt. Ltd.',
        date: '2024',
        credentialUrl: null,
    },
];

export default {
    PROFILE,
    SOCIAL_LINKS,
    SKILLS,
    PROJECTS,
    EXPERIENCE,
    EDUCATION,
    CERTIFICATIONS,
};
