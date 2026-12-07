# GreenBasket — Next.js grocery storefront

A responsive grocery shopping storefront inspired by the broad layout patterns in the supplied Zepto reference pages, with an original GreenBasket identity, fresh botanical palette, and custom UI.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included
- Responsive desktop and mobile layouts
- Search across the demo product catalogue
- Category navigation and filters
- Add-to-cart quantity controls and slide-in cart drawer
- Saved/favourite product toggle
- Demo checkout interaction
- Product data and styling in `app/page.tsx` and `app/globals.css`

## Customise
- Replace the sample product array in `app/page.tsx` with your API/database data.
- Connect the checkout handler to your payment/order API.
- Update delivery location and timing from your own location service.
- Replace emoji product art with your own product images in the product data model.

This is a frontend starter: authentication, inventory, payments, delivery-slot logic and order persistence are not connected.
