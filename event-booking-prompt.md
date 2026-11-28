kindly use playwrightMCPServer to carry out each step one at a time as mentioned below in the live browser and record the locators as you discover. Use the manual steps as your guide and leave my existing AIAssignment1.spec.js unopened.

# Manual test steps to Book, verify, and cancel three event tickets
1. Use playwrightMCPServer to open https://eventhub.rahulshettyacademy.com/login. Identify and record the locators for the Email and Password fields, then pause while I enter my test credentials in the browser. Wait until I reply “continue.” Then use Playwright MCP to locate and click Sign In.
   Expected result — The Browse Events link is visible.
2. Click Browse Events.
   Expected result — The Events page opens at /events.
3. Find Hollywood Monsoon Night — Los Angeles and click Book Now for that event.
   Expected result — The booking form opens.
4. Click the plus button twice.
   Expected result — The ticket count shows 3.
5. Enter the attendee’s full name as "Alon Musk", email as "alon.musk@space.com" and phone number as "9854785236" as test data. Click Confirm Booking.
   Expected result — The Booking Confirmed heading appears.
6. Note the booking reference, then click View My Bookings.
   Expected result — The booking card with that reference shows the status confirmed.
7. Click View Details on that booking card.
   Expected result — The same booking reference appears in the page navigation.
8. Click Cancel Booking.
   Expected result — The confirmation dialog shows the same booking reference.
9. In the dialog, click Yes, cancel it.
   Expected result — The app returns to My Bookings at /bookings, and the booking card with the reference from step 6 is gone.
10. Click Logout.
    Expected result — The app returns to the login page at /login.

Kindly generate the Playwright JavaScript test in tests/codebyAgent.spec.js after complettion of the live walkthrough, using only the locators you discovered through MCP.
