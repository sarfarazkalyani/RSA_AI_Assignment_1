const { test, expect } = require('@playwright/test');

test('books three tickets and cancels the booking', async ({ page }) => {
  const email = process.env.EVENTHUB_EMAIL;
  const password = process.env.EVENTHUB_PASSWORD;

  if (!email || !password) {
    throw new Error('Set EVENTHUB_EMAIL and EVENTHUB_PASSWORD to run this test.');
  }

  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();

  await page.getByRole('link', { name: 'Browse Events →' }).click();
  await expect(page).toHaveURL(/\/events$/);

  const eventCard = page.getByRole('article').filter({ hasText: 'ConcertFeaturedHollywood' });
  await eventCard.getByTestId('book-now-btn').click();
  await expect(page.getByRole('heading', { name: 'Book Tickets' })).toBeVisible();

  const increaseTickets = page.getByRole('button', { name: '+' });
  await increaseTickets.click();
  await increaseTickets.click();
  await expect(page.getByText('$2,500 × 3 tickets', { exact: true })).toBeVisible();

  await page.getByRole('textbox', { name: 'Full Name*' }).fill('Alon Musk');
  await page.getByTestId('customer-email').fill('alon.musk@space.com');
  await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9854785236');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();

  await expect(page.getByRole('heading', { name: /Booking Confirmed/ })).toBeVisible();
  const bookingReferenceLocator = page.getByText(/^H-[A-Z0-9]{6}$/);
  await expect(bookingReferenceLocator).toBeVisible();
  const bookingReference = await bookingReferenceLocator.innerText();

  await page.getByRole('button', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(/\/bookings$/);
  await expect(page.getByText(bookingReference, { exact: true })).toBeVisible();
  await expect(page.getByText('confirmed', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'View Details' }).click();
  await expect(page).toHaveURL(/\/bookings\/\d+$/);
  const bookingBreadcrumb = page
    .getByRole('navigation')
    .filter({ hasText: bookingReference })
    .getByText(bookingReference, { exact: true });
  await expect(bookingBreadcrumb).toBeVisible();

  await page.getByRole('button', { name: 'Cancel Booking' }).click();
  const cancelDialog = page.getByRole('dialog');
  await expect(cancelDialog).toContainText(
    `Cancelling ${bookingReference} will release 3 seat(s) back to the event.`,
  );
  await page.getByTestId('confirm-dialog-yes').click();

  await expect(page).toHaveURL(/\/bookings$/);
  await expect(page.getByText(bookingReference, { exact: true })).toHaveCount(0);

  await page.getByTestId('logout-btn').click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
});