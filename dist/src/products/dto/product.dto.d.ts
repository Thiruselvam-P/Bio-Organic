export declare class CreateProductDto {
    productName: string;
    category: string;
    description: string;
    price: number;
    availability?: boolean;
    imageUrl?: string;
}
export declare class UpdateProductDto {
    productName?: string;
    category?: string;
    description?: string;
    price?: number;
    availability?: boolean;
    imageUrl?: string;
}
