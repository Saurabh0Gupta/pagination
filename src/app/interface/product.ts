export interface Dimensions {
    width: number;
    height: number;
    depth: number;
  }
  
  export interface Meta {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  }
  
  export interface Review {
    // You can define properties of reviews if needed, e.g.:
    reviewer: string;
    rating: number;
    comment: string;
  }
  
  export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    brand: string;
    category: string;
    thumbnail: string;
    images: string[];
    availabilityStatus: string;
    dimensions: Dimensions;
    meta: Meta;
    minimumOrderQuantity: number;
    rating: number;
    returnPolicy: string;
    reviews: Review[];
    shippingInformation: string;
    sku: string;
    stock: number;
    tags: string[];
    warrantyInformation: string;
    weight: number;
  }