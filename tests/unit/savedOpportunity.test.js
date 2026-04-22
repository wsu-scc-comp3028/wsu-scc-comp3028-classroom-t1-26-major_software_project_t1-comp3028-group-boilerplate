// tests/unit/savedOpportunity.test.js
// Unit tests for REQ-05: Save and Unsave Opportunity

import { jest } from '@jest/globals';
import {
    saveOpportunity,
    unsaveOpportunity,
    savedList
} from '../../controllers/opportunityController.js';

// Helper to create mock request
function mockRequest(params = {}, query = {}) {
    return { params, query };
}

// Helper to create mock response
function mockResponse() {
    const res = {};
    res.render = jest.fn();
    res.redirect = jest.fn();
    res.status = jest.fn().mockReturnValue(res);
    return res;
}

// Helper to create mock next
function mockNext() {
    return jest.fn();
}

// ─── REQ-05: Save and Unsave Opportunity ─────────────────────────────────────

describe('REQ-05: Save and Unsave Opportunity', () => {

    // AC1 - Save an opportunity
    test('AC1: should redirect after saving an opportunity', async () => {
        const req = mockRequest({ id: '2' });
        const res = mockResponse();
        const next = mockNext();

        await saveOpportunity(req, res, next);

        expect(res.redirect).toHaveBeenCalled();
        expect(res.redirect.mock.calls[0][0]).toContain('message=saved');
    });

    // AC1 - Save redirects to detail page
    test('AC1: should redirect to the opportunity detail page after saving', async () => {
        const req = mockRequest({ id: '3' });
        const res = mockResponse();
        const next = mockNext();

        await saveOpportunity(req, res, next);

        expect(res.redirect.mock.calls[0][0]).toContain('/opportunities/3');
    });

    // AC2 - Unsave an opportunity
    test('AC2: should redirect after unsaving an opportunity', async () => {
        const req = mockRequest({ id: '3' });
        const res = mockResponse();
        const next = mockNext();

        await unsaveOpportunity(req, res, next);

        expect(res.redirect).toHaveBeenCalled();
        expect(res.redirect.mock.calls[0][0]).toContain('message=unsaved');
    });

    // AC2 - Unsave redirects to detail page
    test('AC2: should redirect to the opportunity detail page after unsaving', async () => {
        const req = mockRequest({ id: '3' });
        const res = mockResponse();
        const next = mockNext();

        await unsaveOpportunity(req, res, next);

        expect(res.redirect.mock.calls[0][0]).toContain('/opportunities/3');
    });

    // AC3 - Saved list renders correctly
    test('AC3: should render the saved opportunities view', async () => {
        const req = mockRequest();
        const res = mockResponse();
        const next = mockNext();

        await savedList(req, res, next);

        expect(res.render).toHaveBeenCalled();
        expect(res.render.mock.calls[0][0]).toBe('opportunities/saved');
    });

    // AC3 - Saved list passes opportunities array to view
    test('AC3: should pass opportunities array to the saved view', async () => {
        const req = mockRequest();
        const res = mockResponse();
        const next = mockNext();

        await savedList(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData).toHaveProperty('opportunities');
        expect(Array.isArray(renderData.opportunities)).toBe(true);
    });

    // AC3 - Saved list passes noResults flag
    test('AC3: should pass noResults flag to the saved view', async () => {
        const req = mockRequest();
        const res = mockResponse();
        const next = mockNext();

        await savedList(req, res, next);

        const renderData = res.render.mock.calls[0][1];
        expect(renderData).toHaveProperty('noResults');
    });

    // AC4 - Saving same opportunity twice returns already-saved message
    test('AC4: should redirect with already-saved message when saving duplicate', async () => {
        // First save
        const req1 = mockRequest({ id: '4' });
        const res1 = mockResponse();
        await saveOpportunity(req1, res1, mockNext());

        // Second save - same opportunity
        const req2 = mockRequest({ id: '4' });
        const res2 = mockResponse();
        await saveOpportunity(req2, res2, mockNext());

        expect(res2.redirect.mock.calls[0][0]).toContain('message=already-saved');
    });

    // Save non-existent opportunity returns 404
    test('should return 404 when saving a non-existent opportunity', async () => {
        const req = mockRequest({ id: '999' });
        const res = mockResponse();
        const next = mockNext();

        await saveOpportunity(req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
    });

});