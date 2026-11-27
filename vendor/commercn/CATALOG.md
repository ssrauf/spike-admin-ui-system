# CommerCN block catalog

Each requested registry block is retained in its own directory. The raw manifest records the official registry response; the extracted TSX file preserves that response’s single `files[].content` at its original `src/components/commercn/...` path. See [Attribution](ATTRIBUTION.md), [Dependencies](DEPENDENCIES.md), and [Use cases](USE_CASES.md).

## Carts

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Shopping Cart 01 (`cart-01`) | `ShoppingCartOne` | [`cart-01.tsx`](registry/block/carts/cart-01/files/src/components/commercn/carts/cart-01.tsx) | [`registry.json`](registry/block/carts/cart-01/registry.json) |
| Shopping Cart 02 (`cart-02`) | `ShoppingCartTwo` | [`cart-02.tsx`](registry/block/carts/cart-02/files/src/components/commercn/carts/cart-02.tsx) | [`registry.json`](registry/block/carts/cart-02/registry.json) |

## Checkout

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Checkout Form 01 (`checkout-01`) | `CheckoutOne` | [`checkout-01.tsx`](registry/block/checkouts/checkout-01/files/src/components/commercn/checkouts/checkout-01.tsx) | [`registry.json`](registry/block/checkouts/checkout-01/registry.json) |

## Orders

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Order Summary 01 (`order-01`) | `OrderOne` | [`order-01.tsx`](registry/block/orders/order-01/files/src/components/commercn/orders/order-01.tsx) | [`registry.json`](registry/block/orders/order-01/registry.json) |

## Product details

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Product Detail 01 (`product-detail-01`) | `ProductDetailOne` | [`product-detail-01.tsx`](registry/block/product-details/product-detail-01/files/src/components/commercn/product-details/product-detail-01.tsx) | [`registry.json`](registry/block/product-details/product-detail-01/registry.json) |

## Product cards

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Product Card 01 (`product-card-01`) | `ProductCardOne` | [`product-card-01.tsx`](registry/block/product-cards/product-card-01/files/src/components/commercn/product-cards/product-card-01.tsx) | [`registry.json`](registry/block/product-cards/product-card-01/registry.json) |
| Product Card 02 (`product-card-02`) | `ProductCardTwo` | [`product-card-02.tsx`](registry/block/product-cards/product-card-02/files/src/components/commercn/product-cards/product-card-02.tsx) | [`registry.json`](registry/block/product-cards/product-card-02/registry.json) |
| Product Card 03 (`product-card-03`) | `ProductCardThree` | [`product-card-03.tsx`](registry/block/product-cards/product-card-03/files/src/components/commercn/product-cards/product-card-03.tsx) | [`registry.json`](registry/block/product-cards/product-card-03/registry.json) |

## Promo banners

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Promo Banner 01 (`promo-banner-01`) | `PromoBannerOne` | [`promo-banner-01.tsx`](registry/block/promo-banners/promo-banner-01/files/src/components/commercn/promo-banners/promo-banner-01.tsx) | [`registry.json`](registry/block/promo-banners/promo-banner-01/registry.json) |
| Promo Banner 02 (`promo-banner-02`) | `PromoBannerTwo` | [`promo-banner-02.tsx`](registry/block/promo-banners/promo-banner-02/files/src/components/commercn/promo-banners/promo-banner-02.tsx) | [`registry.json`](registry/block/promo-banners/promo-banner-02/registry.json) |
| Promo Banner 03 (`promo-banner-03`) | `PromoBannerThree` | [`promo-banner-03.tsx`](registry/block/promo-banners/promo-banner-03/files/src/components/commercn/promo-banners/promo-banner-03.tsx) | [`registry.json`](registry/block/promo-banners/promo-banner-03/registry.json) |

## Reviews

| Block | Export | Exact source file | Raw registry manifest |
|---|---|---|---|
| Review 01 (`review-01`) | `ReviewOne` | [`review-01.tsx`](registry/block/reviews/review-01/files/src/components/commercn/reviews/review-01.tsx) | [`registry.json`](registry/block/reviews/review-01/registry.json) |

There are 12 `registry:block` entries, one TSX source file per item. All 12 manifests declare empty `registryDependencies` and npm `dependencies`; the direct source imports and required base primitives are listed in [`DEPENDENCIES.md`](DEPENDENCIES.md).
