// tests/unit/opportunityController.test.js
// Unit tests for REQ-01 and REQ-02

import { jest } from '@jest/globals';
import { browse, search, filter, detail } from '../../controllers/opportunityController.js';

// Helper to create a mock request object
function mockRequest(query = {}) {
    return { query };
}

function mockResponse() {
    const res = {};
    res.render = jest.fn();
    res.redirect = jest.fn();
    res.status = jest.fn().mockReturnValue(res); // ← returns res so .render chains correctly
    return res;
}

// Helper to create a mock next function
function mockNext() {
    return jest.fn();
}

// ─── REQ-01: Browse Opportunities ────────────────────────────────────────────

describe('REQ-01: Browse Opportunities', () => {

    test('AC1: should render the browse view with opportunities', async () => {
        const req = mockRequest({ page: '1' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        expect(res.render).toHaveBeenCalled();
        expect(res.render.mock.calls[0][0]).toBe('opportunities/browse');
    });

    test('AC1: should pass opportunities with required fields to the view', async () => {
        const req = mockRequest({ page: '1' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        const opportunities = renderData.opportunities;

        expect(opportunities.length).toBeGreaterThan(0);

        opportunities.forEach(opportunity => {
            expect(opportunity).toHaveProperty('title');
            expect(opportunity).toHaveProperty('type');
            expect(opportunity).toHaveProperty('organisation');
            expect(opportunity).toHaveProperty('deadline');
            expect(opportunity).toHaveProperty('description');
        });
    });

    test('AC2: should show maximum 10 opportunities per page', async () => {
        const req = mockRequest({ page: '1' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeLessThanOrEqual(10);
    });

    test('AC2: should pass correct pagination data to the view', async () => {
        const req = mockRequest({ page: '1' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData).toHaveProperty('currentPage');
        expect(renderData).toHaveProperty('totalPages');
        expect(renderData.currentPage).toBe(1);
    });

    test('AC2: should show remaining opportunities on page 2', async () => {
        const req = mockRequest({ page: '2' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.currentPage).toBe(2);
        expect(renderData.opportunities.length).toBeGreaterThan(0);
    });

    test('AC2: should default to page 1 when no page query is provided', async () => {
        const req = mockRequest({});
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.currentPage).toBe(1);
    });

    test('AC3: should set noResults to false when opportunities exist', async () => {
        const req = mockRequest({ page: '1' });
        const res = mockResponse();
        const next = mockNext();

        await browse(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.noResults).toBe(false);
    });

});

// ─── REQ-02: Search Opportunities ────────────────────────────────────────────

describe('REQ-02: Search Opportunities', () => {

    // AC1 - Keyword matches results
    test('AC1: should return results matching the keyword in title', async () => {
        const req = mockRequest({ keyword: 'internship' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeGreaterThan(0);
        expect(renderData.noResults).toBe(false);
    });

    // AC1 - Keyword matches organisation name
    test('AC1: should return results matching the keyword in organisation', async () => {
        const req = mockRequest({ keyword: 'Canva' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeGreaterThan(0);
        expect(renderData.noResults).toBe(false);
    });

    // AC1 - Keyword matches description
    test('AC1: should return results matching the keyword in description', async () => {
        const req = mockRequest({ keyword: 'machine learning' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeGreaterThan(0);
        expect(renderData.noResults).toBe(false);
    });

    // AC1 - Keyword is passed back to view
    test('AC1: should pass the keyword back to the view', async () => {
        const req = mockRequest({ keyword: 'internship' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.keyword).toBe('internship');
    });

    // AC2 - No results for unmatched keyword
    test('AC2: should set noResults to true when no opportunities match', async () => {
        const req = mockRequest({ keyword: 'xyznonexistentkeyword123' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.noResults).toBe(true);
        expect(renderData.opportunities.length).toBe(0);
    });

    // AC2 - Unmatched keyword is passed back to view
    test('AC2: should pass unmatched keyword back to the view', async () => {
        const req = mockRequest({ keyword: 'xyznonexistentkeyword123' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.keyword).toBe('xyznonexistentkeyword123');
    });

    // AC3 - Empty keyword shows all opportunities
    test('AC3: should show all opportunities when keyword is empty', async () => {
        const req = mockRequest({ keyword: '' });
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.noResults).toBe(false);
        expect(renderData.opportunities.length).toBeGreaterThan(0);
    });

    // AC3 - Empty keyword clears search
    test('AC3: should set keyword to empty string when no keyword provided', async () => {
        const req = mockRequest({});
        const res = mockResponse();
        const next = mockNext();

        await search(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.keyword).toBe('');
    });

});

// ─── REQ-03: Filter Opportunities ────────────────────────────────────────────

describe('REQ-03: Filter Opportunities', () => {

    // AC1 - Filter by type
    test('AC1: should return only opportunities matching the selected type', async () => {
        const req = mockRequest({ type: 'Internship' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        renderData.opportunities.forEach(o => {
            expect(o.type).toBe('Internship');
        });
    });

    test('AC1: should return only Workshop opportunities when type is Workshop', async () => {
        const req = mockRequest({ type: 'Workshop' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeGreaterThan(0);
        renderData.opportunities.forEach(o => {
            expect(o.type).toBe('Workshop');
        });
    });

    // AC2 - Filter by location
    test('AC2: should return only opportunities matching the selected location', async () => {
        const req = mockRequest({ location: 'Remote' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.opportunities.length).toBeGreaterThan(0);
        renderData.opportunities.forEach(o => {
            expect(o.location.toLowerCase()).toContain('remote');
        });
    });

    // AC3 - Filter by deadline this-month
    test('AC3: should return opportunities closing this month', async () => {
        const req = mockRequest({ deadline: 'this-month' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        // Should render successfully regardless of how many results
        expect(res.render).toHaveBeenCalled();
        expect(renderData).toHaveProperty('noResults');
    });

    // AC3 - Filter by deadline this-week
    test('AC3: should return opportunities closing this week', async () => {
        const req = mockRequest({ deadline: 'this-week' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(res.render).toHaveBeenCalled();
        expect(renderData).toHaveProperty('noResults');
    });

    // AC4 - Multiple filters combined
    test('AC4: should apply multiple filters together', async () => {
        const req = mockRequest({ type: 'Internship', location: 'Sydney CBD' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        renderData.opportunities.forEach(o => {
            expect(o.type).toBe('Internship');
            expect(o.location.toLowerCase()).toContain('sydney');
        });
    });

    // AC4 - Filters with no matching results
    test('AC4: should set noResults to true when no opportunities match combined filters', async () => {
        const req = mockRequest({ type: 'Event', location: 'Melbourne' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.noResults).toBe(true);
    });

    // Filters are preserved in view data
    test('should pass active filters back to the view', async () => {
        const req = mockRequest({ type: 'Internship', location: 'Sydney CBD' });
        const res = mockResponse();
        const next = mockNext();

        await filter(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.filters.type).toBe('Internship');
        expect(renderData.filters.location).toBe('Sydney CBD');
    });

});

// ─── REQ-04: View Opportunity Details ────────────────────────────────────────

describe('REQ-04: View Opportunity Details', () => {

    // AC1 - Detail page renders correctly
    test('AC1: should render the detail view for a valid opportunity', async () => {
        const req = { params: { id: '1' }, query: {} };
        const res = mockResponse();
        const next = mockNext();

        await detail(req, res, next);

        expect(res.render).toHaveBeenCalled();
        expect(res.render.mock.calls[0][0]).toBe('opportunities/detail');
    });

    // AC1 - All required fields passed to view
    test('AC1: should pass opportunity with all required fields to the view', async () => {
        const req = { params: { id: '1' }, query: {} };
        const res = mockResponse();
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        const opportunity = renderData.opportunity;

        expect(opportunity).toHaveProperty('title');
        expect(opportunity).toHaveProperty('type');
        expect(opportunity).toHaveProperty('organisation');
        expect(opportunity).toHaveProperty('location');
        expect(opportunity).toHaveProperty('description');
        expect(opportunity).toHaveProperty('deadline');
        expect(opportunity).toHaveProperty('skills');
        expect(opportunity).toHaveProperty('applicationInstructions');
    });

    // AC2 - Student skills passed to view for highlighting
    test('AC2: should pass studentSkills to the view for skill matching', async () => {
        const req = { params: { id: '1' }, query: {} };
        const res = mockResponse();
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData).toHaveProperty('studentSkills');
        expect(Array.isArray(renderData.studentSkills)).toBe(true);
    });

    // AC2 - Matching skills are present in student skills
    test('AC2: should include skills that match student profile', async () => {
        const req = { params: { id: '1' } , query: {}};
        const res = mockResponse();
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        const studentSkills = renderData.studentSkills;
        const opportunitySkills = renderData.opportunity.skills;

        // At least one skill should match for opportunity 1
        const hasMatch = opportunitySkills.some(skill =>
            studentSkills.includes(skill)
        );
        expect(hasMatch).toBe(true);
    });

    // AC3 - 404 for non-existent opportunity
    test('AC3: should set notFound to true for a non-existent opportunity ID', async () => {
        const req = { params: { id: '999' } , query: {}};
        const res = mockResponse();
        res.status = jest.fn().mockReturnValue(res);
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.notFound).toBe(true);
        expect(renderData.opportunity).toBeNull();
    });

    // AC3 - 404 status code returned
    test('AC3: should return 404 status for a non-existent opportunity', async () => {
        const req = { params: { id: '999' } , query: {}};
        const res = mockResponse();
        res.status = jest.fn().mockReturnValue(res);
        const next = mockNext();

        await detail(req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
    });

    // AC3 - Invalid ID handled gracefully
    test('AC3: should handle non-numeric ID gracefully', async () => {
        const req = { params: { id: 'abc' } , query: {}};
        const res = mockResponse();
        res.status = jest.fn().mockReturnValue(res);
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.notFound).toBe(true);
    });

    // notFound is false for valid opportunity
    test('should set notFound to false for a valid opportunity', async () => {
        const req = { params: { id: '2' } , query: {}};
        const res = mockResponse();
        const next = mockNext();

        await detail(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData.notFound).toBe(false);
    });

});