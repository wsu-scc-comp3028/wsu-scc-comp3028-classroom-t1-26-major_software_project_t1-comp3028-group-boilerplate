const mockOpportunities = [
    {
        opp_id: 1,
        opp_title: "Cyber Security Internship",
        opp_type: "internship",
        opp_description: "Learn security operations and threat analysis",
        opp_date: "2026-06-01",
        opp_location: "Sydney",
        opp_spots: 5,
        opp_facilitator: "Jane Smith"
    },
    {
        opp_id: 2,
        opp_title: "Data Science Workshop",
        opp_type: "workshop",
        opp_description: "Hands-on workshop on machine learning",
        opp_date: "2026-05-15",
        opp_location: "Online",
        opp_spots: 50,
        opp_facilitator: "Dr. Alan Turing"
    }
];

export async function discoverPage(req, res) {
    res.render('opportunity/discover', { title: 'Discover Opportunities' });
}

export async function detailsPage(req, res) {
    const id = parseInt(req.params.id);
    const opportunity = mockOpportunities.find(opp => opp.opp_id === id);
    if (!opportunity) {
        return res.status(404).render('error', { message: 'Opportunity not found' });
    }
    res.render('opportunity/details', { title: opportunity.opp_title, opportunity });
}

export async function searchOpportunities(req, res) {
    const { keyword } = req.query;
    let results = [...mockOpportunities];
    if (keyword && keyword.trim()) {
        const searchTerm = keyword.toLowerCase();
        results = results.filter(opp => 
            opp.opp_title.toLowerCase().includes(searchTerm) ||
            opp.opp_description.toLowerCase().includes(searchTerm)
        );
    }
    res.json(results);
}

export async function filterOpportunities(req, res) {
    const { type } = req.query;
    let results = [...mockOpportunities];
    if (type && type !== '') {
        results = results.filter(opp => opp.opp_type === type);
    }
    res.json(results);
}

export async function getOpportunityById(req, res) {
    const id = parseInt(req.params.id);
    const opportunity = mockOpportunities.find(opp => opp.opp_id === id);
    if (!opportunity) {
        return res.status(404).json({ error: 'Opportunity not found' });
    }
    res.json(opportunity);
}
