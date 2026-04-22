// controllers/opportunityController.js
import Fuse from 'fuse.js';

// Hardcoded opportunity data - will be replaced with Sequelize DB calls later
const opportunities = [
    {
        id: 1,
        title: 'Summer Data Analyst Internship',
        type: 'Internship',
        organisation: 'Commonwealth Bank',
        location: 'Sydney CBD',
        deadline: '2026-05-30',
        description: 'Work with data teams to analyse customer trends and build dashboards.',
        skills: ['Data Analysis', 'Python', 'SQL', 'Excel'],
        applicationInstructions: 'Apply via the Commonwealth Bank careers portal at commbank.com.au/careers'
    },
    {
        id: 2,
        title: 'Graduate Software Engineer',
        type: 'Graduate Role',
        organisation: 'Atlassian',
        location: 'Sydney CBD',
        deadline: '2026-06-15',
        description: 'Join our graduate program and work on real products used by millions.',
        skills: ['JavaScript', 'React', 'Node.js', 'Git'],
        applicationInstructions: 'Apply via careers.atlassian.com with your resume and cover letter.'
    },
    {
        id: 3,
        title: 'Resume Writing Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Parramatta Campus',
        deadline: '2026-05-10',
        description: 'Learn how to write a standout resume for graduate applications.',
        skills: [],
        applicationInstructions: 'Register via the WSU CareerHub portal. Free for all students.'
    },
    {
        id: 4,
        title: 'Industry Mentoring Program',
        type: 'Mentoring',
        organisation: 'WSU Career Services',
        location: 'Remote',
        deadline: '2026-05-20',
        description: 'Get paired with an industry mentor to guide your career development.',
        skills: ['Communication', 'Networking'],
        applicationInstructions: 'Submit your expression of interest via WSU CareerHub.'
    },
    {
        id: 5,
        title: 'Tech Careers Networking Night',
        type: 'Event',
        organisation: 'WSU Engineering Society',
        location: 'Parramatta Campus',
        deadline: '2026-05-05',
        description: 'Meet employers and industry professionals at our annual networking event.',
        skills: [],
        applicationInstructions: 'Register via Eventbrite. Free for WSU students.'
    },
    {
        id: 6,
        title: 'Frontend Developer Internship',
        type: 'Internship',
        organisation: 'Canva',
        location: 'Sydney CBD',
        deadline: '2026-06-01',
        description: 'Build beautiful UI components for Canva\'s design platform.',
        skills: ['JavaScript', 'React', 'CSS', 'HTML'],
        applicationInstructions: 'Apply via canva.com/careers with your portfolio link.'
    },
    {
        id: 7,
        title: 'Data Science Graduate Program',
        type: 'Graduate Role',
        organisation: 'Telstra',
        location: 'Melbourne',
        deadline: '2026-06-30',
        description: 'Apply machine learning models to solve real business problems at scale.',
        skills: ['Python', 'Machine Learning', 'SQL', 'Data Analysis'],
        applicationInstructions: 'Apply via careers.telstra.com. Include your academic transcript.'
    },
    {
        id: 8,
        title: 'LinkedIn Profile Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Online',
        deadline: '2026-05-12',
        description: 'Optimise your LinkedIn profile to attract recruiters and opportunities.',
        skills: [],
        applicationInstructions: 'Register via WSU CareerHub. Zoom link sent on registration.'
    
    },
    {
        id: 9,
        title: 'Cybersecurity Internship',
        type: 'Internship',
        organisation: 'Services Australia',
        location: 'Canberra',
        deadline: '2026-05-25',
        description: 'Assist the security team in monitoring and responding to cyber threats.',
        skills: ['Cybersecurity', 'Networking', 'Linux', 'Python'],
        applicationInstructions: 'Apply via APSJobs portal. Australian citizenship required.'
    },
    {
        id: 10,
        title: 'Cloud Engineering Graduate Role',
        type: 'Graduate Role',
        organisation: 'AWS',
        location: 'Sydney CBD',
        deadline: '2026-07-01',
        description: 'Work on AWS infrastructure and cloud solutions for enterprise clients.',
        skills: ['Cloud Computing', 'Python', 'Linux', 'Networking'],
        applicationInstructions: 'Apply via amazon.jobs with your resume and GitHub profile.'
    },
    {
        id: 11,
        title: 'Agile Project Management Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Parramatta Campus',
        deadline: '2026-05-18',
        description: 'Learn Agile and Scrum methodologies used in modern software teams.',
        skills: [],
        applicationInstructions: 'Register via WSU CareerHub. Free for all students.'
    },
    {
        id: 12,
        title: 'UX Design Mentoring',
        type: 'Mentoring',
        organisation: 'WSU Career Services',
        location: 'Remote',
        deadline: '2026-05-22',
        description: 'Get guidance from a senior UX designer on building your portfolio.',
        skills: ['UI Design', 'Figma', 'User Research'],
        applicationInstructions: 'Submit your expression of interest via WSU CareerHub.'
    }
];

// How many opportunities to show per page
const PAGE_SIZE = 10;

// Fuse.js configuration for fuzzy search
const fuseOptions = {
    keys: ['title', 'description', 'organisation'],
    threshold: 0.4  // 0 = exact match, 1 = match anything
};

/**
 * Renders the browse opportunities page with pagination.
 * Shows PAGE_SIZE opportunities per page.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 */
export async function browse(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1;
        const startIndex = (page - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        const paginatedOpportunities = opportunities.slice(startIndex, endIndex);
        const totalPages = Math.ceil(opportunities.length / PAGE_SIZE);

        if (opportunities.length === 0) {
            return res.render('opportunities/browse', {
                title: 'Browse Opportunities',
                opportunities: [],
                currentPage: 1,
                totalPages: 1,
                noResults: true,
                keyword: '',
                filters: { type: '', location: '', deadline: '' }
            });
        }

        res.render('opportunities/browse', {
            title: 'Browse Opportunities',
            opportunities: paginatedOpportunities,
            currentPage: page,
            totalPages: totalPages,
            noResults: false,
            keyword: '',
            filters: { type: '', location: '', deadline: '' }
        });

    } catch (err) {
        next(err);
    }
}

/**
 * Searches opportunities by keyword using Fuse.js fuzzy search.
 * Searches across title, description and organisation fields.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 */
export async function search(req, res, next) {
    try {
        const keyword = req.query.keyword || '';

        // AC3 - If keyword is empty, show all opportunities
        if (keyword.trim() === '') {
            const page = 1;
            const paginatedOpportunities = opportunities.slice(0, PAGE_SIZE);
            const totalPages = Math.ceil(opportunities.length / PAGE_SIZE);

            return res.render('opportunities/browse', {
                title: 'Browse Opportunities',
                opportunities: paginatedOpportunities,
                currentPage: page,
                totalPages: totalPages,
                noResults: false,
                keyword: '',
                filters: { type: '', location: '', deadline: '' }
            });
        }

        // AC1 - Use Fuse.js to search by keyword
        const fuse = new Fuse(opportunities, fuseOptions);
        const results = fuse.search(keyword).map(result => result.item);

        // AC2 - No results found
        if (results.length === 0) {
            return res.render('opportunities/browse', {
                title: 'Browse Opportunities',
                opportunities: [],
                currentPage: 1,
                totalPages: 1,
                noResults: true,
                keyword: keyword,
                filters: { type: '', location: '', deadline: '' }
            });
        }

        // Paginate search results
        const page = parseInt(req.query.page) || 1;
        const startIndex = (page - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        const paginatedResults = results.slice(startIndex, endIndex);
        const totalPages = Math.ceil(results.length / PAGE_SIZE);

        res.render('opportunities/browse', {
            title: 'Browse Opportunities',
            opportunities: paginatedResults,
            currentPage: page,
            totalPages: totalPages,
            noResults: false,
            keyword: keyword,
            filters: { type: '', location: '', deadline: '' }
        });

    } catch (err) {
        next(err);
    }
}
/**
 * Filters opportunities by type, location and deadline.
 * Multiple filters can be applied at the same time.
 * Filter selections are preserved in the URL query string.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 */
export async function filter(req, res, next) {
    try {
        const { type, location, deadline, page } = req.query;

        let filtered = [...opportunities];

        // AC1 - Filter by type
        if (type && type.trim() !== '') {
            filtered = filtered.filter(o => o.type === type);
        }

        // AC2 - Filter by location
        if (location && location.trim() !== '') {
            filtered = filtered.filter(o =>
                o.location.toLowerCase().includes(location.toLowerCase())
            );
        }

        // AC3 - Filter by deadline
        if (deadline && deadline.trim() !== '') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (deadline === 'this-week') {
                const endOfWeek = new Date(today);
                endOfWeek.setDate(today.getDate() + 7);
                filtered = filtered.filter(o => {
                    const d = new Date(o.deadline);
                    return d >= today && d <= endOfWeek;
                });
            } else if (deadline === 'this-month') {
                const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
                filtered = filtered.filter(o => {
                    const d = new Date(o.deadline);
                    return d >= today && d <= endOfMonth;
                });
            }
        }

        // Paginate filtered results
        const currentPage = parseInt(page) || 1;
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        const paginatedResults = filtered.slice(startIndex, endIndex);
        const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;

        // No results after filtering
        if (filtered.length === 0) {
            return res.render('opportunities/browse', {
                title: 'Browse Opportunities',
                opportunities: [],
                currentPage: 1,
                totalPages: 1,
                noResults: true,
                keyword: '',
                filters: { type: type || '', location: location || '', deadline: deadline || '' }
            });
        }

        res.render('opportunities/browse', {
            title: 'Browse Opportunities',
            opportunities: paginatedResults,
            currentPage: currentPage,
            totalPages: totalPages,
            noResults: false,
            keyword: '',
            filters: { type: type || '', location: location || '', deadline: deadline || '' }
        });

    } catch (err) {
        next(err);
    }
}
/**
 * Renders the full detail page for a single opportunity.
 * Highlights skills that match the student's profile.
 * Returns 404 if the opportunity does not exist.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 */
export async function detail(req, res, next) {
    try {
        const id = parseInt(req.params.id);

        // Find the opportunity by ID
        const opportunity = opportunities.find(o => o.id === id);

        // AC3 - Opportunity not found
        if (!opportunity) {
            return res.status(404).render('opportunities/detail', {
                title: 'Opportunity Not Found',
                opportunity: null,
                studentSkills: [],
                notFound: true
            });
        }

        // Hardcoded student skills for now
        // Will be replaced with real student profile data later
        const studentSkills = ['JavaScript', 'Data Analysis', 'Python'];

        res.render('opportunities/detail', {
            title: opportunity.title,
            opportunity: opportunity,
            studentSkills: studentSkills,
            notFound: false
        });

    } catch (err) {
        next(err);
    }
}