<p align="center"><a href="https://github.com/libresuitex/.github/tree/main/brand"><img src="https://raw.githubusercontent.com/libresuitex/.github/main/brand/libresuitex.png" width="56" alt="LibreSuiteX brand guide"></a></p>
<h1 align="center">LibreSuiteX</h1>
<p align="center"><strong>Free, open source software for small businesses.</strong></p>
<p align="center">We’re building LibreSuiteX in the Philippines for people who run a shop without an IT department. Our first project, <strong>LibreBarber</strong>, helps barbershops manage reservations.</p>
<p align="center"><a href="https://github.com/libresuitex/librebarber#run-the-demo"><strong>Try the LibreBarber demo</strong></a></p>

<p align="center">
  <a href="https://github.com/libresuitex/.github/blob/main/tour.md">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/libresuitex/.github/main/media/poster.png">
      <img width="100%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/LibreSuiteX.webp?v=librebarber" alt="A tour of LibreSuiteX, the LibreBarber booking demo and three planned business tools.">
    </picture>
  </a>
</p>
<p align="center"><a href="https://github.com/libresuitex/.github/raw/refs/heads/main/media/LibreSuiteX.mp4">Download the LibreSuiteX film with sound</a> · <a href="https://github.com/libresuitex/.github/blob/main/tour.md">Read the tour</a></p>

## Our mission

Changing a price on a chalkboard takes seconds. Why should changing it online take a call to a developer?

**Our mission is to put small business owners in charge of the software they use, even if they never write a line of code.**

The test comes after the person who installed the software goes home. Can the owner change Saturday’s hours, add a service in their own language and take a copy of their records?

We publish the code so shops can share the work, too. When a developer fixes a double booking in one shop, every other shop using LibreBarber can get the same fix.

<p align="center"><a href="https://github.com/libresuitex/librebarber"><img width="64" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/icon.svg" alt="LibreBarber striped LB logo"></a></p>
<h2 align="center">LibreBarber</h2>
<p align="center"><strong>Barbershop reservations · Working demo</strong></p>

A barber can be free at 10 AM while every chair is taken. LibreBarber checks both schedules and allows time for cleanup before offering an appointment. The front desk sees online bookings and walk-ins together.

<p align="center">
  <a href="https://github.com/libresuitex/librebarber/blob/main/docs/trailer.md">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/libresuitex/librebarber/main/docs/media/poster.webp">
      <img width="100%" src="https://raw.githubusercontent.com/libresuitex/librebarber/main/docs/media/preview.webp" alt="LibreBarber demo showing a haircut booking, GCash deposit review, confirmation, daily calendar and sales report.">
    </picture>
  </a>
</p>
<p align="center"><a href="https://github.com/libresuitex/librebarber/raw/refs/heads/main/docs/media/trailer.mp4">Download the trailer with sound (28 seconds)</a> · <a href="https://github.com/libresuitex/.github/blob/main/tour.md#one-booking-from-start-to-finish">See each step in pictures</a></p>

### What happens when the price changes?

Try this example from the front desk. The demo uses fictional customers and simulated payments.

| Day | What happens |
| --- | --- |
| Thursday | Alex books a Saturday haircut for **₱120**. The shop verifies a **₱50** GCash deposit. |
| Friday | The owner raises the price of a haircut to **₱150**. |
| Saturday | Alex arrives for the appointment. **How much is left to pay?** |

<details>
<summary><strong>See Alex’s balance and the rule behind it</strong></summary>

<p><strong>₱70.</strong> LibreBarber keeps the price Alex agreed to on Thursday. The ₱50 deposit comes off the original ₱120. Friday’s price applies to new bookings.</p>

<p align="center"><img width="280" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/booked.webp" alt="LibreBarber confirmation with a ₱120 price, ₱50 verified deposit and ₱70 due at the shop."></p>

<p>Another case worth testing is the last free chair. When two people try to reserve it for the same time, only one checkout gets the hold. <a href="https://github.com/libresuitex/librebarber/blob/main/docs/architecture.md#why-two-customers-cannot-take-the-last-chair">See how the booking check works.</a></p>
</details>

<p align="center">
  <img width="27%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/journal-chair.webp" alt="A barber at work in front of a mirror">
  <img width="41%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/booking.png" alt="The LibreBarber booking sequence on three phones">
  <img width="27%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/taper-detail.webp" alt="A barber using clippers to finish a taper">
</p>

[Try the demo locally](https://github.com/libresuitex/librebarber#run-the-demo) · [Explore the source](https://github.com/libresuitex/librebarber)

## What an owner can change today

Both pages below run on the same code. We changed the shop name, colors, welcome message and key booking labels in Settings. Select either screenshot to compare the English and Filipino booking pages.

<p align="center">
  <a href="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/home.png"><img width="48%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/home.png" alt="LibreBarber with English booking labels and blue branding"></a>
  <a href="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/north.webp"><img width="48%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/north.webp" alt="North Studio demo with Filipino booking labels and a pine green theme"></a>
</p>

Owners can also set prices, adjust hours and export customer contacts and service details. [Explore the shop settings](https://github.com/libresuitex/librebarber/blob/main/docs/shop-setup.md)

**What still needs work** · The demo requires Node.js and two terminal commands. A live shop needs hosting and a database. We’re planning a guided installer so owners can get started on their own.

## Coming soon

We’re planning three more free systems. Each starts with a question someone has to answer during a shift.

<p align="center">
  <img width="30%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/stockroom.png" alt="Stockroom concept with a delivery of boxes">
  <img width="30%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/counter.png" alt="Counter concept with a payment terminal">
  <img width="30%" src="https://raw.githubusercontent.com/libresuitex/.github/main/media/quotely.png" alt="Quotely concept with a quote and pencil">
</p>

### Stockroom · Inventory

Twelve boxes arrive. One is damaged. How do you record twelve received and eleven ready to sell?

Stockroom will track deliveries, damaged goods and what needs reordering.

### Counter · Point of sale

The sales total is ₱4,800. How much should actually be in the cash drawer?

Counter will print receipts and separate cash sales from digital payments at closing time.

### Quotely · Quotes and invoices

You quote for three repairs. The customer approves two. Why type the whole thing again?

Quotely will let you invoice just the approved work and keep the original quote for reference.

<details>
<summary><strong>What about desktop, Android and iOS?</strong></summary>

<p>For LibreBarber, we’re exploring a desktop calendar for the front desk and mobile apps for customers who want to rebook or accept a waitlist opening. These are early concepts. We haven’t announced release dates.</p>

<img src="https://raw.githubusercontent.com/libresuitex/.github/main/media/librebarber/roadmap.webp" width="100%" alt="Concept art for LibreBarber on desktop, Android and iOS.">
<p><a href="https://github.com/libresuitex/librebarber/blob/main/ROADMAP.md">Read the LibreBarber roadmap</a></p>
</details>

## What free means here

You can run LibreBarber in your business without paying a license fee. Under the [MIT license](https://github.com/libresuitex/librebarber/blob/main/LICENSE), you can change the code and share copies with the original copyright and license notice. You choose where to host it and who maintains it. Hosting and support can cost money.

## Help us choose what to build

**Tell us about the last time you wrote something down twice.** What would go wrong if you skipped the second step?

Here’s one example.

> I copy appointments from Messenger into a notebook because the next shift can’t see my phone.

A sentence like that is enough. Please leave out customer details.

If you’re testing the demo, tell us the first place you had to guess. A clearer instruction there could help every shop that tries it next.

[Describe a task](https://github.com/libresuitex/.github/issues/new?template=feature.yml) · [Test the demo](https://github.com/libresuitex/librebarber#run-the-demo) · [Contribute code or documentation](https://github.com/libresuitex/.github/blob/main/CONTRIBUTING.md)

<p align="center"><img src="https://raw.githubusercontent.com/libresuitex/.github/main/brand/libresuitex.png" width="40" alt=""></p>
<h3 align="center">Software is better when shared.</h3>
<p align="center">Built in the Philippines 🇵🇭 · <a href="https://github.com/libresuitex/librebarber/blob/main/docs/image-credits.md">Photo credits</a> · <a href="https://github.com/libresuitex/.github/blob/main/SECURITY.md">Report a security issue privately</a></p>
