# A tour of LibreSuiteX

[Back to LibreSuiteX](https://github.com/libresuitex) · [Download the film with sound](media/LibreSuiteX.mp4?raw=1)

![LibreSuiteX, free and open source. Software is better when shared.](media/poster.png)

| Time | In the film |
| --- | --- |
| 0–3s | Four folded pieces form the LibreSuiteX mark. Software is better when shared. |
| 3–6s | A shop opens. Owners can adapt our free software and keep control of their data. |
| 6–10s | Three phone screens show a real booking flow in the LibreBarber demo. |
| 10–14s | Boxes stack up. Stockroom will help owners decide what to reorder. |
| 14–17s | A card meets a terminal. Counter will record sales and print receipts. |
| 17–21s | A pencil signs off on an invoice. Quotely will turn a quote into a bill. |
| 21–26s | The setup steps tick off. Our goal is to make setting up a shop possible without writing code. |

Stockroom, Counter and Quotely are planned. The sound effects simply follow the motion. All information is visible without sound.

## One booking from start to finish

Follow a 10 AM appointment in LibreBarber without installing anything. Select any screenshot to enlarge it or [watch the booking trailer](https://github.com/libresuitex/librebarber/blob/main/docs/trailer.md).

| 1 · Choose a service | 2 · Pick a time | 3 · Check confirmation |
| --- | --- | --- |
| [![Choose a haircut and barber](media/librebarber/choose.webp)](media/librebarber/choose.webp) | [![Pick 10 AM from available times](media/librebarber/time.webp)](media/librebarber/time.webp) | [![Booking confirmed after deposit review](media/librebarber/booked.webp)](media/librebarber/booked.webp) |

In this example, Alex chooses Marco for a ₱120 haircut. Once the shop verifies the simulated ₱50 deposit, the confirmation shows ₱70 due at the shop.

### At the front desk

A reference alone doesn’t confirm a booking. Staff check the amount, time and reference against the simulated GCash record.

[![Staff review Alex’s simulated deposit before confirming the haircut](media/librebarber/review.webp)](media/librebarber/review.webp)

The daily agenda shows each visit’s time, barber, chair and status. The demo uses fictional customers and simulated payments.

[![The daily booking agenda](media/librebarber/agenda.webp)](media/librebarber/agenda.webp)

<details>
<summary><strong>See the owner’s daily report</strong></summary>

The owner can filter by barber and service, review deposits and download a CSV for the day.

[![Daily report filtered to Marco and regular haircuts](media/librebarber/report.webp)](media/librebarber/report.webp)

</details>

### Make it your own

Once the demo is running, open **Owner → Settings → Set up your shop** to change the name, colors and policies. Manage services and prices in **Services**.

[![The owner previews a green theme and a new shop name in the appearance editor](media/librebarber/wizard.webp)](media/librebarber/wizard.webp)

[Try the local demo](https://github.com/libresuitex/librebarber#run-the-demo) · [Read the shop setup guide](https://github.com/libresuitex/librebarber/blob/main/docs/shop-setup.md) · [Share an idea](https://github.com/libresuitex/.github/issues/new?template=feature.yml)
