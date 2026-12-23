# Mimi Bakery: website design document

## 1. Project overview

**Name:** Mimi Bakery
**Type:** Bakery website with a logistics and supply chain management system
**Tagline:** Freshly baked, carefully tracked.

A bakery prepares, bakes and sells products such as bread, cakes, biscuits, cookies, pastries, buns and puffs. This site lets customers browse and order, and lets the owner manage the flow from raw material to delivery.

**Goals**
1. Show products and offers attractively.
2. Accept orders and show their progress.
3. Demonstrate purchasing, inventory, production, packaging and delivery.
4. Reduce waste and stock-outs.

**Users:** students, families, regular customers, and the owner or staff.

## 2. Business activities and where they appear

| Activity | What it means | Page |
|---|---|---|
| Purchasing | Buy raw materials at reasonable prices | Admin: Suppliers |
| Production | Prepare fresh, quality products | Admin: Production |
| Sales | Sell products and attract customers | Menu, Cart |
| Finance | Track expenses, income and profit | Admin: Finance |
| Employees | Manage workers and responsibilities | Admin: Staff |
| Packaging | Pack safely and attractively | Admin: Orders |
| Marketing | Promote products and offers | Home, Offers |

## 3. Visual design

**Concept:** "From oven to doorstep". Calm, airy and editorial, using colours from local ingredients: banana leaf, ripe banana, jaggery and kokum.

### Colour tokens
| Token | Hex | Use |
|---|---|---|
| `--paper` | #FBFCF9 | Page background |
| `--leaf` | #17402F | Headings, body text, footer |
| `--banana` | #F2B632 | Main buttons (with leaf text) |
| `--jaggery` | #8A4B12 | Prices, secondary accent |
| `--kokum` | #8E2246 | Offers, alerts |
| `--mist` | #EAF1EA | Section and panel backgrounds |

Never use colour alone for status. Always add a text label.

### Typography (Google Fonts)
- Headings: **Young Serif**, weight 400, fallback Georgia, serif.
- Body and interface: **Figtree**, weights 400, 500, 600, fallback system-ui, sans-serif.

| Style | Desktop / mobile | Line height |
|---|---|---|
| Hero | 72 / 42 px | 1.05 |
| H2 | 44 / 30 px | 1.15 |
| H3 | 24 / 20 px | 1.3 |
| Body | 17 / 16 px | 1.65 |
| Small | 14 px | 1.5 |

Use sentence case. Keep paragraphs under 70 characters per line.

### Space and layout
- Spacing scale: 4, 8, 16, 24, 40, 64, 96, 128 px.
- Section padding: 128 px desktop, 64 px mobile.
- 12-column grid, 1200 px maximum width, 24 px gutters.
- Text is left aligned. Leave empty space around the hero and headings.

### Components
- Buttons: pill shape, at least 44 px high, one main button per screen area.
- Product cards: large photo (4:5), name, price, "Add to cart". No heavy shadows.
- Inputs: visible label, 8 px radius, clear error message below.
- Tables: thin row lines, numbers right aligned.

### Signature element: the batch journey
A horizontal line with five stops: **Ingredients → Baking → Packing → On the way → Delivered**. The current stop is filled in banana yellow. It appears on the home page and order tracking, and turns vertical on mobile.

### Motion
Animate only in response to actions: adding to cart, opening menus, order status changes (200 ms). Respect `prefers-reduced-motion`.

## 4. Site map

**Customer:** Home, Menu, Product, Custom cakes, Offers, Cart and checkout, Track order, About and contact.
**Admin:** Dashboard, Inventory, Suppliers, Production, Orders, Delivery, Finance, Staff.

### Home page wireframe
```
[Mimi Bakery]        Menu  Cakes  Offers  Track   [Cart]

Freshly baked,                 [ large photo of
carefully tracked.               banana bun bites ]
[Order now]  [Custom cake]

Ingredients — Baking — Packing — On the way — Delivered

Today's fresh batch     [card] [card] [card] [card]
Weekend special         [wide feature]
Offers                  [combo] [student] [birthday]
Footer: hours, address, WhatsApp
```

## 5. Products

**Core categories:** Bread, Cakes, Biscuits and cookies, Puffs, Pastries, Buns.

| New idea | Description |
|---|---|
| Mini dessert cups | Chocolate, vanilla, strawberry or Oreo; affordable for students |
| Cheese stuffed buns | Cheese with vegetables, corn or paneer |
| Mini bento cakes | Small cakes with cute designs and personal messages |
| Chocolate-filled croissants | Chocolate, hazelnut or cream |
| Fusion puffs | Paneer tikka, schezwan, pizza, spicy corn |
| Brownie sundae | Warm brownie, ice cream, chocolate sauce, toppings |
| Mini donuts | Different toppings and flavours |

**Signature range**
- Mangalore bun bites: mini banana buns
- Spicy chicken rolls: chicken and cheese filling
- Coconut cookies: coconut and jaggery
- Mango dessert cups: seasonal mango and cream

Mark veg and non-veg items clearly and list allergens (wheat, milk, egg, nuts).

## 6. Offers and marketing

1. Combos: tea + bun, coffee + brownie, puff + juice
2. Student offers on affordable snacks
3. Birthday package: cake, candles, decorations
4. Buy 3 get 1 loyalty offer
5. Weekend special: one new product every weekend
6. Customised photo and theme cakes with messages
7. WhatsApp orders using a `https://wa.me/<number>?text=<order>` link

## 7. Logistics and supply chain

### Flow
Supplier → Purchase order → Goods received → Inventory → Production → Quality check → Packaging → Dispatch → Customer → Feedback

### Modules
| Module | Features |
|---|---|
| Suppliers | Contact, items, price, lead time, rating |
| Purchasing | Create purchase orders; status: ordered, received |
| Inventory | Stock level, batch number, expiry date, low-stock alert |
| Production | Daily plan from orders and past sales |
| Packaging | Box and bag stock, packing checklist |
| Delivery | Zones, time slots, rider, order status |
| Waste | Unsold and expired items with reason |
| Finance | Income, expenses, profit |

### Rules
- **FEFO:** use the batch that expires first.
- **Reorder point** = average daily use × lead time in days + safety stock. Example: 10 kg flour × 2 days + 5 kg = **25 kg**.
- **Demand forecast** = average sales of the same weekday over the last 4 weeks.
- Receiving a purchase order adds stock. Completing a production batch deducts ingredients by recipe.

### Dashboard measures
Orders today, low-stock items, items expiring within 3 days, on-time delivery %, waste %, daily profit.

## 8. Data model

```ts
Product   { id, name, category, price, isVeg, allergens[], image, recipe[] }
Ingredient{ id, name, unit, dailyUse, leadTimeDays, safetyStock }
Batch     { id, ingredientId, quantity, expiryDate }
Supplier  { id, name, phone, ingredientIds[], leadTimeDays, rating }
PurchaseOrder { id, supplierId, items[], status, date }
Order     { id, items[], total, type: "pickup"|"delivery", status, slot }
Expense   { id, category, amount, date }
Staff     { id, name, role, shift }
```

Order status: `received → baking → packed → out_for_delivery → delivered`. Pickup orders use `ready` in place of `out_for_delivery`.

## 9. Technical plan

- React, TypeScript, Vite
- Tailwind CSS with the tokens above
- React Router, Recharts for dashboard charts
- First version: sample data in JSON, saved in `localStorage`
- No online payment in the first version: use cash or UPI on delivery
- The admin area is a demo only. Real use needs a backend and secure login.

```
src/
  components/  pages/  admin/  data/  lib/  styles/
```

`lib/` holds reorder point, FEFO, forecast and profit calculations.

## 10. Quality checklist

- Works from 360 px mobile to desktop
- Text contrast meets WCAG AA, with visible keyboard focus
- Every image has alt text
- Helpful empty states, such as "Your cart is empty. Browse the menu."
- Prices shown in ₹; sample data labelled as sample

## 11. GitHub Copilot build prompts

Place this file in the project root, then run these in Copilot Chat one at a time. Test after each step.

1. `Read design.md. Set up React, TypeScript, Vite, Tailwind and React Router with the colour, font and spacing tokens and the folder structure. Do not build pages yet.`
2. `Using design.md sections 3 and 5, create the sample data and reusable Button, Header, Footer, ProductCard and BatchJourney components.`
3. `Build the Home, Menu, Product and Offers pages from sections 4 to 6.`
4. `Build the cart, checkout, custom cake form, WhatsApp order link and order tracking.`
5. `Build the inventory, supplier, purchasing and production admin pages using the rules in section 7.`
6. `Build the delivery, finance, staff and dashboard pages.`
7. `Check the whole site against section 10 and fix any problems.`
