type product = {
    name: string;
    price: number;
    description: string;
    stock: number;
    color?: string
}

type productsummary = Pick<product, "name" | "price">;

type productwithoutstock = Omit<product, "stock" | "color">;

type readonlyproduct = Readonly<product>;

type productwithciolor = Required<product>;
