# CommerCN block use cases

The scenarios below are based on the official registry source and matching CommerCN documentation for each block. They describe where the UI can fit; they do not imply that the block supplies a production cart, checkout, payment, inventory, or review backend. Exact source files and manifests are listed in [`CATALOG.md`](CATALOG.md), and the shared prerequisites are documented in [`DEPENDENCIES.md`](DEPENDENCIES.md).

## Carts

### Shopping Cart 01 — `cart-01`

**Purpose and placement:** A compact single-item cart card showing a product image, category, name, quantity controls, and line price. Place it as a cart-page row, mini-cart, or cart-drawer item.

**Portfolio/demo use:** Demonstrate a cart-line interaction in an ecommerce UI case study; changing the quantity updates the displayed line price, with a minimum of one.

**Source limits:** The Apple AirPods sample is hard-coded. Quantity is local React state only, the trash button has no handler, and the component does not implement cart persistence, totals, checkout, payment, inventory, or backend behavior. Its sample image is remote Unsplash content.

Sources: [registry](https://www.commercn.com/r/cart-01.json) · [official docs](https://www.commercn.com/docs/carts/cart-item-01)

### Shopping Cart 02 — `cart-02`

**Purpose and placement:** A second cart-item design showing a product, variant text, quantity controls, and line price. Use it in a cart page or side drawer where each item needs a slightly different visual treatment.

**Portfolio/demo use:** Show a compact product-row alternative in a store UI demo. The local quantity state can illustrate a visible quantity/price interaction.

**Source limits:** The Mojo Soft Drink sample and variant values are hard-coded. The X affordance is not wired to remove the item, and the source does not render functional color/size selectors. Quantity is not persisted or synchronized with a store cart; checkout and payment logic are absent.

Sources: [registry](https://www.commercn.com/r/cart-02.json) · [official docs](https://www.commercn.com/docs/carts/cart-item-02)

## Checkout

### Checkout Form 01 — `checkout-01`

**Purpose and placement:** A shipping-information form with home-delivery and in-store-pickup choices beside a static order summary. Place it on a store checkout route before the payment step.

**Portfolio/demo use:** Present a checkout-flow prototype or case study, using the delivery/pickup selection to demonstrate a visible shipping-price state change.

**Source limits:** The products, address states, shipping options, prices, and tax are sample values. The form has no submit handler and the “Continue to Payment” button is not connected to a payment flow. The source calculates the total from subtotal plus shipping but does not include the separately displayed $12 tax. Replace the values and implement validation, pricing, taxes, fulfillment, and payment in the host commerce application.

Sources: [registry](https://www.commercn.com/r/checkout-01.json) · [official docs](https://www.commercn.com/docs/checkouts/checkout-01)

## Orders

### Order Summary 01 — `order-01`

**Purpose and placement:** A presentational order-details card showing order number, status, dates, line items, payment label, and total. Use it on an order-confirmation or customer order-details page after the application supplies real order data.

**Portfolio/demo use:** Build an ecommerce account-page mockup or case study showing a purchase summary and delivery-status treatment.

**Source limits:** Order number, status, dates, products, payment method, and total are static sample data. The “Download Invoice” button has no download handler. Product images are external Unsplash URLs. The block does not perform order management, authentication, checkout, or payment processing.

Sources: [registry](https://www.commercn.com/r/order-01.json) · [official docs](https://www.commercn.com/docs/orders/order-01)

## Product detail

### Product Detail 01 — `product-detail-01`

**Purpose and placement:** A product-page presentation for apparel, with an image gallery, description, price, size choices, quantity controls, and an Add to Cart affordance. Place it on a product-detail route.

**Portfolio/demo use:** Demonstrate an apparel storefront product page, including local gallery, size, and quantity interactions without connecting a live store backend.

**Source limits:** The shirt data, prices, sizes, stock message, and Unsplash images are fixed sample content. Gallery, size, and quantity changes use local component state; the Add to Cart button has no handler. The source does not provide live product or inventory data, cart persistence, or checkout behavior.

Sources: [registry](https://www.commercn.com/r/product-detail-01.json) · [official docs](https://www.commercn.com/docs/product-details/product-details-01)

## Product cards

### Product Card 01 — `product-card-01`

**Purpose and placement:** A compact product-listing card with image, name, description, price, favorite affordance, and Add to Cart button. Use it in a category grid or featured-products section.

**Portfolio/demo use:** Show a product-grid card pattern in a storefront portfolio or design-system demo.

**Source limits:** The sample denim-jacket data is hard-coded. The favorite and Add to Cart controls have no handlers in the supplied source; no product-data contract, wishlist, cart, or backend behavior is provided. The image URL is external.

Sources: [registry](https://www.commercn.com/r/product-card-01.json) · [official docs](https://www.commercn.com/docs/products/product-card-01)

### Product Card 02 — `product-card-02`

**Purpose and placement:** A product card for a featured item with image, category, price, Buy Now button, and favorite toggle. Use it in a fashion store grid or featured-product panel.

**Portfolio/demo use:** Demonstrate a product card with a locally toggled heart state in an ecommerce UI portfolio.

**Source limits:** Product data is hard-coded. The heart toggle changes only component-local state, and Buy Now has no action handler; there is no account-linked wishlist, cart, checkout, payment, or order behavior. The sample image is remote.

Sources: [registry](https://www.commercn.com/r/product-card-02.json) · [official docs](https://www.commercn.com/docs/products/product-card-02)

### Product Card 03 — `product-card-03`

**Purpose and placement:** A product card with size/variant choices, variant-specific prices, bookmark control, and Add to Cart affordance. It fits a packaged-goods or beverage product grid.

**Portfolio/demo use:** Use it in a UI demo to show local variant-price switching and bookmark-state feedback.

**Source limits:** The Mojo Soft Drink, its two sizes/prices, and the external image are hard-coded. Variant and bookmark states are local; Add to Cart has no handler. It is not a connected cart, checkout, or payment flow.

Sources: [registry](https://www.commercn.com/r/product-card-03.json) · [official docs](https://www.commercn.com/docs/products/product-card-03)

## Promotional banners

### Promo Banner 01 — `promo-banner-01`

**Purpose and placement:** A dismissible first-order offer bar with a “Shop Now” link. Place it above store navigation or near the top of a campaign landing page.

**Portfolio/demo use:** Demonstrate a promotional announcement with a call-to-action and dismiss interaction.

**Source limits:** The offer copy, code, link, colors, and visibility settings are local constants. Dismissal is not persisted, and the block does not validate or redeem discounts or connect to cart/checkout logic.

Sources: [registry](https://www.commercn.com/r/promo-banner-01.json) · [official docs](https://www.commercn.com/docs/promo-banners/promo-banner-01)

### Promo Banner 02 — `promo-banner-02`

**Purpose and placement:** A seasonal “New Collection” announcement that links to a summer collection. Place it at the top of a storefront or collection page.

**Portfolio/demo use:** Show a responsive campaign banner with a CTA and dismiss affordance in a storefront prototype.

**Source limits:** The message and `/collections/summer` route are hard-coded. Dismissal uses local state and is not persisted. The source does not provide a CMS or live campaign data; the host must supply the intended route.

Sources: [registry](https://www.commercn.com/r/promo-banner-02.json) · [official docs](https://www.commercn.com/docs/promo-banners/promo-banner-02)

### Promo Banner 03 — `promo-banner-03`

**Purpose and placement:** A dismissible flash-sale announcement with a free-shipping message and “Shop Now” link. Place it above a storefront page or sale landing page.

**Portfolio/demo use:** Showcase a campaign bar with iconography, a CTA, and local dismissal in an ecommerce UI demo.

**Source limits:** Despite the Timer icon and “Flash Sale Ends Today” text, the source contains no countdown logic. Copy, free-shipping threshold, and `/sale` link are static; dismissal is only component-local state. The block does not validate a promotion or supply cart, checkout, or payment behavior.

Sources: [registry](https://www.commercn.com/r/promo-banner-03.json) · [official docs](https://www.commercn.com/docs/promo-banners/promo-banner-03)

## Reviews

### Review 01 — `review-01`

**Purpose and placement:** A single customer quote card with reviewer name, handle, and avatar. Place it near product purchase information or in a product page’s social-proof section.

**Portfolio/demo use:** Add it to a storefront UI case study to demonstrate a testimonial/review presentation pattern.

**Source limits:** The reviewer, quote, and externally hosted avatar are fixed sample content. The block renders one card; it does not provide review submission, moderation, filtering, pagination, ratings data, or a live review service.

Sources: [registry](https://www.commercn.com/r/review-01.json) · [official docs](https://www.commercn.com/docs/reviews/review-01)
