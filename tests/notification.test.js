// Import Node's built-in assert module for simple testing
import assert from 'assert';

// Import the notification service we want to test

import notificationService from '../src/services/notificationService.js';

// Call the function using user ID 101 (Just using basic ID to help identify if its working)

const result = notificationService.getNotificationsByUser(101);

// Check that the result is an array
assert(Array.isArray(result), "Result should be an array");

// Check that the user has at least one notification
assert(result.length > 0, "User should have notifications");

// Print success message if all tests pass 
console.log("All tests passed!");