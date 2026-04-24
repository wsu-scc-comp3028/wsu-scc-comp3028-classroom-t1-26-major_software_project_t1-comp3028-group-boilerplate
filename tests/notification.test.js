import assert from 'assert';
import notificationService from '../src/services/notificationService.js';

const result = notificationService.getNotificationsByUser(101);

assert(Array.isArray(result), "Result should be an array");
assert(result.length > 0, "User should have notifications");

console.log("All tests passed!");