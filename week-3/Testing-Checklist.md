# Testing Checklist

| Test case | Expected result | Actual result | Pass/Fail |
|---|---|---|---|
| Register with valid details | Account is created | | |
| Register with invalid/missing details | Validation error is shown | | |
| Login with correct credentials | Login succeeds and token is issued | | |
| Login with incorrect credentials | Safe error response | | |
| Access protected API without token | Request is rejected | | |
| Access protected API with valid token | Request is allowed | | |
| Create a record | Record is saved | | |
| Read records | Correct records are returned | | |
| Update a record | Record is updated | | |
| Delete a record | Record is deleted | | |
| Access another user's private data | Access is denied | | |

Add more test cases for your project's specific features. Do not mark a test as passed until you have actually run it.
