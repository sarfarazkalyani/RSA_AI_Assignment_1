// Below code is written by me i.e. Sarfaraz kalyani

import { test, expect } from "@playwright/test";

test("Login, create, verify and delete booking of an Event", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("sktester@gmail.com");
  await page.getByLabel("Password").fill("Secret@123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();
  await page.getByRole("link", { name: "Browse Events →" }).click();
  await expect(page).toHaveURL("/events");
  const eventCard = page.getByTestId("event-card").filter({ hasText: "Hollywood Monsoon Night — Los Angeles" });
  await eventCard.getByRole("link", { name: "Book Now" }).click();
  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("button", { name: "+" }).click();
  await expect(page.locator("#ticket-count")).toHaveText("3");
  await page.getByLabel("Full Name").fill("Alex Melon");
  await page.getByLabel("Email").fill("alex.melon@example.com");
  await page.getByLabel("Phone Number").fill("2025550147");
  await page.getByRole("button", { name: "Confirm Booking" }).click();
  await expect(page.getByRole("heading", { name: "Booking Confirmed" })).toBeVisible();
  const bookingReference = await page.locator(".booking-ref").innerText();
  await page.getByRole("button", { name: "View My Bookings" }).click();
  const bookingCard = page.getByTestId("booking-card").filter({ hasText: bookingReference })
  await expect(bookingCard.getByText("confirmed", { exact: true })).toBeVisible();
  await bookingCard.getByRole("button", { name: "View Details" }).click();
  await expect(page.getByRole("main").getByRole("navigation")).toContainText(bookingReference);
  await page.getByRole("button", { name: "Cancel Booking" }).click();
  await expect(page.getByRole("dialog")).toContainText(bookingReference);
  await page.getByRole("dialog").getByRole("button", { name: "Yes, cancel it" }).click();
  await expect(page).toHaveURL("/bookings");
  await expect(bookingCard).toHaveCount(0);
  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL("/login");
});




