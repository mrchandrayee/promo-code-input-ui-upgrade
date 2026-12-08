# Promo Code Input UI Upgrade

Responsive, dependency-free HTML/CSS/JavaScript recreation of the uploaded 13.37-second video.

## UI recreated from the video
- Orange heading: **PROMO CODE INPUT UI UPGRADE**
- Basic Promo Code Input: ticket icon, text field, APPLY button.
- Premium Promo Code Input: orange outlined input, ticket icon, clear (×) control, gradient APPLY button.
- Benefit pills: Secure, Best Offer, Limited Time, 20% OFF.
- Green success message after a valid promo code is applied.
- Small HTML/CSS/JavaScript code preview panels.

## Working behavior
- Enter `SAVE20` in either input and press APPLY to apply a 20% discount.
- Premium input shows a clear button while it contains text.
- Clicking × clears the premium input.
- Empty input shows a helpful prompt.
- Unsupported promo codes show an invalid-code message.
- Premium success feedback appears inside the card.

**Demo validation:** `SAVE20` is the only configured valid demo code. No backend, checkout, or real discount service is connected.

## Run locally
No npm install or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
promo-code-input-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The video shows the interface and a small source-code preview, but the code text is too small to transcribe reliably. This project is a full runnable reconstruction of the visible design and demonstrated behavior, not a byte-for-byte extraction of the original creator's source code.
