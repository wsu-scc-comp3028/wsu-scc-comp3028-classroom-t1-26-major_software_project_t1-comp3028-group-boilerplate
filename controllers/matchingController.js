const opportunities = [
    {
        id: 1,
        title: 'Software Developer Internship',
        type: 'Internship',
        skills: ['JavaScript', 'Node.js'],
        description: 'A student internship focused on web development.'
    },
    {
        id: 2,
        title: 'Cybersecurity Workshop',
        type: 'Workshop',
        skills: ['Security', 'Networking'],
        description: 'A workshop for students interested in cybersecurity.'
    },
    {
        id: 3,
        title: 'Graduate IT Support Role',
        type: 'Graduate Role',
        skills: ['Communication', 'Troubleshooting'],
        description: 'A graduate role helping users solve IT issues.'
    }
];

export const getOpportunities = (req, res) => {
    const search = req.query.search || '';
    const type = req.query.type || '';

    let filteredOpportunities = opportunities;

    if (search) {
        filteredOpportunities = filteredOpportunities.filter(opportunity =>
            opportunity.title.toLowerCase().includes(search.toLowerCase()) ||
            opportunity.description.toLowerCase().includes(search.toLowerCase()) ||
            opportunity.skills.join(' ').toLowerCase().includes(search.toLowerCase())
        );
    }

    if (type) {
        filteredOpportunities = filteredOpportunities.filter(opportunity =>
            opportunity.type === type
        );
    }

    res.render('opportunities', {
        opportunities: filteredOpportunities,
        search,
        type
    });
};