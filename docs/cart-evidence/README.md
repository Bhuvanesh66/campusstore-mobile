# Assignments 11–15 verification

Each checkpoint was run in Expo Web at a 390-pixel mobile viewport against the CampusStore development catalogue. The browser sessions used the student's existing product prices. The ₹80 and ₹25 arithmetic case and same-display-name identity case also run as pure tests without adding fixtures to Supabase.

| Milestone | Verified behavior | Evidence |
| --- | --- | --- |
| [A11](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-11) | Starts empty. Adding a notebook twice and switching shelves retains both units. Distinct IDs remain separate even with identical names. | [Empty basket](assignment-11/empty-basket.png), [shared count](assignment-11/shared-count.png), [demo](assignment-11/demo.mp4) |
| [A12](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-12) | Rapid adds reach six. Navigation preserves counts. Decrementing to zero restores ADD. Unknown IDs leave the basket unchanged. | [Six selected](assignment-12/six-selected.png), [ADD restored](assignment-12/add-restored.png), [demo](assignment-12/demo.mp4) |
| [A13](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-13) | Two ₹60 notebooks and ₹30 peanuts produce three units and ₹150.00 across Home and shelves. View Cart navigates correctly. Removing everything hides the bar. | [Summary](assignment-13/three-item-summary.png), [cart route](assignment-13/cart-route.png), [demo](assignment-13/demo.mp4) |
| [A14](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-14) | A six-unit basket spans three rows and totals ₹260.00. Remove affects only the selected row. Cancelling Clear preserves the basket, confirming clears it, and Back restores ADD. | [Cart rows](assignment-14/three-cart-rows.png), [empty cart](assignment-14/empty-cart.png), [demo](assignment-14/demo.mp4) |
| [A15](https://github.com/Bhuvanesh66/campusstore-mobile/tree/assignment-15) | Re-add after clear, reload resets the basket, empty and invalid shelves remain distinct, and a network error can be retried. The narrow catalogue retained its two-column layout in odd and even cases. | [Full basket](assignment-15/three-cart-rows.png), [empty shelf](assignment-15/empty-live-shelf.png), [request error](assignment-15/request-error.png), [full-flow demo](assignment-15/demo.mp4) |

Run `npm run lint`, `npx tsc --noEmit`, and `node --test tests/cart.test.mjs` with Node 22.18 or newer. The browser flow uses the publishable key configured locally in `.env`.

The final checkpoint makes nonexistent cart actions true no-ops, formats displayed prices consistently, reserves the native iOS tab inset for the Home summary, and verifies decimal totals in integer paise. Cart actions stay in React state and issue no data writes.
