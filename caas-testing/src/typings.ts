export type Product = {
  id: string;
  title: string;
  image: string;   
  range?: string;
  price?: number;
};

export type ProductCollection = {
  products: {
    edges: readonly {
      node: Product;
    }[];
  };
};

export type Products = Product[];