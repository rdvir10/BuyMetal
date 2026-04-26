# BuyMetal

A demo storefront for cut-to-size industrial materials. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Highlights

- **Cut-to-size calculator** with live price-by-dimension and real material density for weight estimation.
- **9-bucket material catalog**: Aluminum, Stainless Steel, Carbon/Alloy/Tool Steel, Engineering Plastics, Gratings, Copper/Bronze/Brass, Copper-Nickel Tube, Nickel Alloys, Magnesium.
- **Dense e-commerce UI**: dark slate header with a search bar and department dropdown, secondary nav strip, multi-section homepage, product cards with star ratings, prices, and yellow primary CTAs.
- **Drops & Remnants page** for production cut-offs, priced by the pound.
- **Buy Box** product page (left image, middle specs, right cut-to-size + add-to-cart / buy-now).
- **Cart and checkout** persist via `localStorage` — no backend required for demo use.
- **SVG material thumbnails** generated per metal/shape (no bitmap assets).

## Stack

- Next.js 16 (App Router) with React 19
- TypeScript (strict)
- Tailwind CSS 3
- Cart state via React Context + `localStorage`
- All product visuals are inline SVG, scaled per shape and tinted per material

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Project structure

```
src/
  app/               Next.js App Router pages
    page.tsx         Homepage (categorised rows, deals, recs)
    shop/            Catalog with filters by category / material / shape
    product/[slug]/  Product detail with cut-to-size buy box
    drops/           Drops & remnants
    cart/            Cart
    checkout/        Mock checkout + success
  components/
    Header.tsx           Two-tier dark header with search + dept dropdown
    Footer.tsx           Multi-column dark footer
    ProductCard.tsx      Dense product card with rating + price + CTA
    MetalThumbnail.tsx   SVG renderer for shape × material
    CutCalculator.tsx    Cut-to-size + qty + cert + Add/Buy buttons
    StarRating.tsx       5-star rating with review count
    AddDropButton.tsx    Inline add-to-cart for drops/remnants
  lib/
    types.ts             Product, CartItem, Material types
    catalog.ts           CATEGORIES (9 buckets) + METALS + SHAPES
    products.ts          Product and Drop fixtures
    pricing.ts           Money formatting, weight, line totals, shipping
    ratings.ts           Deterministic pseudo-ratings from product id
    cart.tsx             Cart context provider (localStorage-backed)
```

## Scope

This is an MVP demo storefront. There is no real payment processing, user
account, persistent database, admin panel, or fulfillment integration. The
checkout form is a mock: nothing is charged and no order ships. Prices and
stock counts are illustrative.

## License

MIT.
