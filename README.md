```
curl -X GET \
  'https://app.usehardal.com/api/websites/cmh4lut1e0008i90xj6hivu5r/engine/get-report?tableName=report_cmh4lut1e0008i90xj6hivu5r_Untitled_Report_1761655904940' \
  -H 'Authorization: Bearer 530f5d792d8ec058eb14c933d748edef0033e9a18e66de70133a242a3a7bd932' \
  -H 'Content-Type: application/json'
```

## Cookie Consent

### Overview
The application includes a GDPR and KVKK compliant cookie consent system. Users can accept or reject analytics tracking.

### Features
- ✅ **6-Month Cookie**: User preference is stored in a cookie for 180 days
- ✅ **Accept/Reject Options**: Users can accept or reject analytics
- ✅ **Automatic Disable**: All Hardal events are disabled when rejected
- ✅ **Modern UI**: Animated, responsive design with Framer Motion
- ✅ **One-Time**: Not shown again for 6 months after a choice is made

### Technical Details

#### Cookie Management
```typescript
// src/lib/cookies.ts
- setConsentCookie(): Creates a 6-month consent cookie
- getConsentCookie(): Reads the current consent status
- hasConsent(): Checks permission for analytics
```

#### Analytics Integration
- **src/main.tsx**: HardalProvider initialized with consent check
- **src/lib/analytics.ts**: Event tracking enabled/disabled based on consent
- **src/components/CookieConsent.tsx**: User interface and preference management

#### Behavior
1. **First Visit**: Banner appears at the bottom after 1 second
2. **Accept**:
   - Cookie is created (180 days)
   - Page reloads
   - All analytics events are activated
3. **Reject**:
   - Cookie is created (180 days)
   - Page reloads
   - No analytics events are sent
4. **After 6 Months**: Cookie expires, banner is shown again

---

## Marketing Events

This project records various marketing events to understand user behavior and optimize conversions.

### 1. Page Events

#### `PAGE_LOAD`
**Location**: `src/App.tsx:34`
**Triggered When**: Page initially loads
**Why Used**:
- Measure page performance
- Analyze user traffic
- Track visit sources
- Detect technical issues

**Recorded Data**:
```typescript
{
  page: string,           // Page URL
  loadTime: number,       // Load time (ms)
  userAgent: string       // Browser info
}
```

#### `TIME_ON_PAGE`
**Location**: `src/App.tsx:61`
**Triggered When**: User leaves the page
**Why Used**:
- Measure user engagement level
- Evaluate content quality
- Analyze bounce rate
- Compare A/B test results

**Recorded Data**:
```typescript
{
  seconds: number,        // Time spent on page
  page: string           // Page URL
}
```

---

### 2. Product View Events

#### `PRODUCT_VIEW`
**Location**: `src/App.tsx:43`
**Triggered When**: Product page loads
**Why Used**:
- Identify most viewed products
- Measure product interest level
- Record first step in funnel analysis
- Collect data for remarketing campaigns

**Recorded Data**:
```typescript
{
  productId: string,      // Product SKU
  productName: string,    // Product name
  category: string,       // Product category
  price: number,          // Price
  currency: string,       // Currency (TRY)
  inStock: boolean        // Stock status
}
```

---

### 3. Product Interaction Events

#### `PRODUCT_IMAGE_CHANGE`
**Location**: `src/components/ProductGallery.tsx:22`
**Triggered When**: User switches to a different product image
**Why Used**:
- Understand which angles get more attention
- Optimize visual content strategy
- Measure user engagement level
- Optimize product photo sequence

**Recorded Data**:
```typescript
{
  productId: string,
  productName: string,
  fromImageIndex: number, // Previous image index
  toImageIndex: number    // New image index
}
```

---

### 4. Selection Events

#### `SIZE_SELECT`
**Location**: `src/components/SizeSelector.tsx:22`
**Triggered When**: User selects a size
**Why Used**:
- Identify most popular sizes
- Provide data for inventory management
- Measure size-out rate
- Track progress in conversion funnel

**Recorded Data**:
```typescript
{
  productId: string,
  productName: string,
  selectedSize: string    // Selected size (S, M, L, XL, XXL)
}
```

#### `COLOR_SELECT`
**Location**: `src/components/ColorSelector.tsx:24`
**Triggered When**: User selects a color
**Why Used**:
- Identify most popular colors
- Plan inventory by color
- Optimize product variant strategy
- Detect users approaching conversion

**Recorded Data**:
```typescript
{
  productId: string,
  productName: string,
  selectedColor: string   // Selected color (hex code)
}
```

#### `QUANTITY_CHANGE`
**Location**: `src/components/ProductActions.tsx:32`
**Triggered When**: User changes product quantity
**Why Used**:
- Understand average order quantity
- Detect bulk purchase behavior
- Optimize minimum order quantities
- See B2B vs B2C behavior differences

**Recorded Data**:
```typescript
{
  productId: string,
  productName: string,
  oldQuantity: number,    // Previous quantity
  newQuantity: number     // New quantity
}
```

---

### 5. Action Events

#### `ADD_TO_CART`
**Location**: `src/components/ProductActions.tsx:44`
**Triggered When**: User clicks "Add to Cart" button
**Why Used**:
- **Most critical conversion metric** - shows purchase intent
- Calculate cart abandonment rate
- Track which products are added to cart
- Trigger remarketing campaigns
- Forecast revenue

**Recorded Data**:
```typescript
{
  productId: string,
  productName: string,
  size: string | null,    // Selected size
  color: string | null,   // Selected color
  quantity: number,       // Quantity
  price: number,          // Unit price
  currency: string        // Currency
}
```

---

### 6. Navigation Events

#### `TAB_CHANGE`
**Location**: `src/components/ProductTabs.tsx:20`
**Triggered When**: User switches tabs (Description, Features, Reviews)
**Why Used**:
- Understand which information gets more attention
- Optimize content strategy
- Arrange tab order based on user behavior
- Measure engagement level

**Recorded Data**:
```typescript
{
  fromTab: string,        // Previous tab
  toTab: string          // New tab
}
```

#### `RELATED_PRODUCT_CLICK`
**Location**: `src/components/RelatedProducts.tsx:17`
**Triggered When**: User clicks a product from "Related Products" section
**Why Used**:
- Measure cross-sell and up-sell effectiveness
- Improve product recommendation algorithm
- Understand user browsing behavior
- Increase products viewed per session

**Recorded Data**:
```typescript
{
  clickedProductId: string,      // Clicked product
  clickedProductName: string,
  currentProductId: string,      // Current product
  position: number               // Recommendation order (0-based)
}
```

---

### 7. Defined But Not Yet Implemented Events

The following events are defined in `src/types/analytics.ts` but not yet implemented:

#### `ADD_TO_WISHLIST` / `REMOVE_FROM_WISHLIST`
**Planned Usage**: Adding/removing from favorites
**Why Needed**:
- Measure user interest long-term
- Calculate wishlist-to-purchase conversion rate
- Collect data for email remarketing

#### `PRODUCT_IMAGE_CLICK`
**Planned Usage**: Click to zoom product image
**Why Needed**:
- Understand importance of visual quality
- Identify need for zoom feature

#### `PRODUCT_ZOOM`
**Planned Usage**: Using image zoom feature
**Why Needed**:
- Measure detailed inspection needs
- Get feedback on product photo quality

#### `REVIEW_VIEW`
**Planned Usage**: Viewing reviews tab
**Why Needed**:
- Measure social proof impact on conversion
- Understand value of reviews section

#### `REVIEW_HELPFUL_CLICK`
**Planned Usage**: Clicking "Was this review helpful?" button
**Why Needed**:
- Measure review quality
- Highlight most valuable reviews

---

## Event Usage Strategy

### Conversion Funnel
Events form a conversion funnel:
```
PAGE_LOAD
    ↓
PRODUCT_VIEW
    ↓
SIZE_SELECT / COLOR_SELECT
    ↓
QUANTITY_CHANGE
    ↓
ADD_TO_CART (🎯 Primary Goal)
```

### Engagement Metrics
Events measuring user interest:
- `TIME_ON_PAGE`: Page quality
- `PRODUCT_IMAGE_CHANGE`: Visual interest
- `TAB_CHANGE`: Content interest
- `RELATED_PRODUCT_CLICK`: Discovery behavior

### Business Intelligence
Critical events for business decisions:
- `SIZE_SELECT`: Inventory planning
- `COLOR_SELECT`: Product variant strategy
- `QUANTITY_CHANGE`: Pricing strategy
- `ADD_TO_CART`: Revenue forecasting

---

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

### Environment Variables
Create a `.env` file:
```env
VITE_HARDAL_WEBSITE_ID=cmh4lut1e0008i90xj6hivu5r
VITE_HARDAL_HOST_URL=https://cmh4lut1e0008i90xj6hivu5r-signal.usehardal.com
```

---

## 🚀 Development

### Project Structure
```
src/
├── components/          # React components
│   ├── ui/             # Shadcn UI components
│   ├── CookieConsent.tsx
│   ├── ProductGallery.tsx
│   ├── ProductActions.tsx
│   └── ...
├── lib/                # Utility functions
│   ├── analytics.ts    # Analytics hook
│   ├── cookies.ts      # Cookie management
│   └── utils.ts
├── types/              # TypeScript types
│   ├── analytics.ts    # Event types
│   └── product.ts
├── constants/          # Constants
│   └── mockData.ts
└── App.tsx            # Main application
```

### Adding New Events

1. **Define event type** (`src/types/analytics.ts`):
```typescript
export const AnalyticsEventType = {
  MY_NEW_EVENT: "my_new_event",
} as const;
```

2. **Use the event**:
```typescript
import { useAnalytics, AnalyticsEventType } from "@/lib/analytics";

const MyComponent = () => {
  const { track } = useAnalytics();

  const handleAction = () => {
    track(AnalyticsEventType.MY_NEW_EVENT, {
      customData: "value"
    });
  };
};
```

---

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Hardal SDK** - Analytics and tracking
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI components
- **Vite** - Build tool

---