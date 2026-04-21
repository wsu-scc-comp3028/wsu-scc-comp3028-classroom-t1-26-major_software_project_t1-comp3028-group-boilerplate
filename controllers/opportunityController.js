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
        description: 'Work with data teams to analyse customer trends and build dashboards.'
    },
    {
        id: 2,
        title: 'Graduate Software Engineer',
        type: 'Graduate Role',
        organisation: 'Atlassian',
        location: 'Sydney CBD',
        deadline: '2026-06-15',
        description: 'Join our graduate program and work on real products used by millions.'
    },
    {
        id: 3,
        title: 'Resume Writing Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Parramatta Campus',
        deadline: '2026-05-10',
        description: 'Learn how to write a standout resume for graduate applications.'
    },
    {
        id: 4,
        title: 'Industry Mentoring Program',
        type: 'Mentoring',
        organisation: 'WSU Career Services',
        location: 'Remote',
        deadline: '2026-05-20',
        description: 'Get paired with an industry mentor to guide your career development.'
    },
    {
        id: 5,
        title: 'Tech Careers Networking Night',
        type: 'Event',
        organisation: 'WSU Engineering Society',
        location: 'Parramatta Campus',
        deadline: '2026-05-05',
        description: 'Meet employers and industry professionals at our annual networking event.'
    },
    {
        id: 6,
        title: 'Frontend Developer Internship',
        type: 'Internship',
        organisation: 'Canva',
        location: 'Sydney CBD',
        deadline: '2026-06-01',
        description: 'Build beautiful UI components for Canva\'s design platform.'
    },
    {
        id: 7,
        title: 'Data Science Graduate Program',
        type: 'Graduate Role',
        organisation: 'Telstra',
        location: 'Melbourne',
        deadline: '2026-06-30',
        description: 'Apply machine learning models to solve real business problems at scale.'
    },
    {
        id: 8,
        title: 'LinkedIn Profile Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Online',
        deadline: '2026-05-12',
        description: 'Optimise your LinkedIn profile to attract recruiters and opportunities.'
    },
    {
        id: 9,
        title: 'Cybersecurity Internship',
        type: 'Internship',
        organisation: 'Services Australia',
        location: 'Canberra',
        deadline: '2026-05-25',
        description: 'Assist the security team in monitoring and responding to cyber threats.'
    },
    {
        id: 10,
        title: 'Cloud Engineering Graduate Role',
        type: 'Graduate Role',
        organisation: 'AWS',
        location: 'Sydney CBD',
        deadline: '2026-07-01',
        description: 'Work on AWS infrastructure and cloud solutions for enterprise clients.'
    },
    {
        id: 11,
        title: 'Agile Project Management Workshop',
        type: 'Workshop',
        organisation: 'WSU Career Services',
        location: 'Parramatta Campus',
        deadline: '2026-05-18',
        description: 'Learn Agile and Scrum methodologies used in modern software teams.'
    },
    {
        id: 12,
        title: 'UX Design Mentoring',
        type: 'Mentoring',
        organisation: 'WSU Career Services',
        location: 'Remote',
        deadline: '2026-05-22',
        description: 'Get guidance from a senior UX designer on building your portfolio.'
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
                keyword: ''
            });
        }

        res.render('opportunities/browse', {
            title: 'Browse Opportunities',
            opportunities: paginatedOpportunities,
            currentPage: page,
            totalPages: totalPages,
            noResults: false,
            keyword: ''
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
                keyword: ''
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
                keyword: keyword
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
            keyword: keyword
        });

    } catch (err) {
        next(err);
    }
}