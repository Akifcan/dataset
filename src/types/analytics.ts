// Analytics Event Types
export const AnalyticsEventType = {
  // Page Events
  PAGE_VIEW: "page_view",
  PAGE_LOAD: "page_load",
  TIME_ON_PAGE: "time_on_page",
  PRODUCT_VIEW: "product_view",

  // Product Interaction Events
  PRODUCT_IMAGE_CLICK: "product_image_click",
  PRODUCT_IMAGE_CHANGE: "product_image_change",
  PRODUCT_ZOOM: "product_zoom",

  // Selection Events
  SIZE_SELECT: "size_select",
  COLOR_SELECT: "color_select",
  QUANTITY_CHANGE: "quantity_change",

  // Action Events
  ADD_TO_CART: "add_to_cart",
  ADD_TO_WISHLIST: "add_to_wishlist",
  REMOVE_FROM_WISHLIST: "remove_from_wishlist",

  // Navigation Events
  TAB_CHANGE: "tab_change",
  RELATED_PRODUCT_CLICK: "related_product_click",

  // Review Events
  REVIEW_VIEW: "review_view",
  REVIEW_HELPFUL_CLICK: "review_helpful_click",
} as const;

export type AnalyticsEventTypeValue = (typeof AnalyticsEventType)[keyof typeof AnalyticsEventType];

// Event Data Interfaces
export interface BaseEventData {
  timestamp: number;
  sessionId?: string;
  userId?: string;
}

export interface ProductViewEventData extends BaseEventData {
  productId: string;
  productName: string;
  category: string;
  price: number;
  currency: string;
  inStock: boolean;
}

export interface SizeSelectEventData extends BaseEventData {
  productId: string;
  productName: string;
  selectedSize: string;
}

export interface ColorSelectEventData extends BaseEventData {
  productId: string;
  productName: string;
  selectedColor: string;
}

export interface QuantityChangeEventData extends BaseEventData {
  productId: string;
  productName: string;
  oldQuantity: number;
  newQuantity: number;
}

export interface AddToCartEventData extends BaseEventData {
  productId: string;
  productName: string;
  size: string | null;
  color: string | null;
  quantity: number;
  price: number;
  currency: string;
}

export interface WishlistEventData extends BaseEventData {
  productId: string;
  productName: string;
  isAdded: boolean;
}

export interface ImageChangeEventData extends BaseEventData {
  productId: string;
  productName: string;
  fromImageIndex: number;
  toImageIndex: number;
}

export interface TabChangeEventData extends BaseEventData {
  fromTab: string;
  toTab: string;
}

export interface RelatedProductClickEventData extends BaseEventData {
  clickedProductId: string;
  clickedProductName: string;
  currentProductId: string;
  position: number;
}

export interface PageLoadEventData extends BaseEventData {
  page: string;
  loadTime?: number;
  userAgent?: string;
}

export interface TimeOnPageEventData extends BaseEventData {
  seconds: number;
  page: string;
}
