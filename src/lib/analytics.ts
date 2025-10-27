// Analytics Event Types
export const AnalyticsEventType = {
  // Page Events
  PAGE_VIEW: "page_view",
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

// Analytics Class
class Analytics {
  private sessionId: string;
  private isEnabled: boolean = true;

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }

  private getBaseEventData(): BaseEventData {
    return {
      timestamp: Date.now(),
      sessionId: this.sessionId,
    };
  }

  // Main tracking function
  track(eventType: AnalyticsEventTypeValue, eventData: Record<string, any> = {}) {
    if (!this.isEnabled) return;

    const fullEventData = {
      event: eventType,
      ...this.getBaseEventData(),
      ...eventData,
    };

    // Console log for now (will be replaced with SDK later)
    console.group(`📊 Analytics Event: ${eventType}`);
    console.log("Event Type:", eventType);
    console.log("Event Data:", eventData);
    console.log("Full Payload:", fullEventData);
    console.log("Timestamp:", new Date(fullEventData.timestamp).toISOString());
    console.groupEnd();

    // TODO: Send to analytics SDK
    // this.sendToSDK(fullEventData);
  }

  // Convenience methods for specific events
  trackProductView(data: Omit<ProductViewEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.PRODUCT_VIEW, data);
  }

  trackSizeSelect(data: Omit<SizeSelectEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.SIZE_SELECT, data);
  }

  trackColorSelect(data: Omit<ColorSelectEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.COLOR_SELECT, data);
  }

  trackQuantityChange(data: Omit<QuantityChangeEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.QUANTITY_CHANGE, data);
  }

  trackAddToCart(data: Omit<AddToCartEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.ADD_TO_CART, data);
  }

  trackWishlist(data: Omit<WishlistEventData, keyof BaseEventData>) {
    this.track(
      data.isAdded
        ? AnalyticsEventType.ADD_TO_WISHLIST
        : AnalyticsEventType.REMOVE_FROM_WISHLIST,
      data
    );
  }

  trackImageChange(data: Omit<ImageChangeEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.PRODUCT_IMAGE_CHANGE, data);
  }

  trackTabChange(data: Omit<TabChangeEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.TAB_CHANGE, data);
  }

  trackRelatedProductClick(data: Omit<RelatedProductClickEventData, keyof BaseEventData>) {
    this.track(AnalyticsEventType.RELATED_PRODUCT_CLICK, data);
  }

  // Enable/disable tracking
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  // Get current session ID
  getSessionId(): string {
    return this.sessionId;
  }
}

// Export singleton instance
export const analytics = new Analytics();

// Export convenience functions
export const trackEvent = (eventType: AnalyticsEventTypeValue, eventData?: Record<string, any>) => {
  analytics.track(eventType, eventData);
};

export const trackProductView = (data: Omit<ProductViewEventData, keyof BaseEventData>) => {
  analytics.trackProductView(data);
};

export const trackSizeSelect = (data: Omit<SizeSelectEventData, keyof BaseEventData>) => {
  analytics.trackSizeSelect(data);
};

export const trackColorSelect = (data: Omit<ColorSelectEventData, keyof BaseEventData>) => {
  analytics.trackColorSelect(data);
};

export const trackQuantityChange = (data: Omit<QuantityChangeEventData, keyof BaseEventData>) => {
  analytics.trackQuantityChange(data);
};

export const trackAddToCart = (data: Omit<AddToCartEventData, keyof BaseEventData>) => {
  analytics.trackAddToCart(data);
};

export const trackWishlist = (data: Omit<WishlistEventData, keyof BaseEventData>) => {
  analytics.trackWishlist(data);
};

export const trackImageChange = (data: Omit<ImageChangeEventData, keyof BaseEventData>) => {
  analytics.trackImageChange(data);
};

export const trackTabChange = (data: Omit<TabChangeEventData, keyof BaseEventData>) => {
  analytics.trackTabChange(data);
};

export const trackRelatedProductClick = (
  data: Omit<RelatedProductClickEventData, keyof BaseEventData>
) => {
  analytics.trackRelatedProductClick(data);
};
