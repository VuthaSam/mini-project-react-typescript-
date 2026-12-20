import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface ProductForm {
  name: string;
  price: string;
  stock: string;
}

interface Product {
  name: string;
  price: number;
  stock: number;
  available: boolean;
  condition: ProductCondition;
}

type ProductCondition = "new" | "used";

function isProductCondition(value: string): value is ProductCondition {
  return value === "new" || value === "used";
}

const emptyForm: ProductForm = {
  name: "",
  price: "",
  stock: "",
};
export default function App() {
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [message, setMessage] = useState<string>("");
  const [available, setAvailable] = useState<boolean>(false);
  const [condition, setCondition] = useState<ProductCondition>("new");
  const [products, setProducts] = useState<Product[]>([]);

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.currentTarget;
    console.log({ name, value });
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (form.name.trim() === "") return setMessage("Product name is required.");
    if (form.price.trim() === "" || price <= 0 || Number.isNaN(price))
      return setMessage("Please enter a valid product price.");
    if (form.stock.trim() === "" || stock < 0 || !Number.isInteger(stock))
      return setMessage("Please enter a valid stock quantity.");
    const newProduct: Product = {
      name: form.name.trim(),
      price,
      stock,
      available,
      condition,
    };
    setProducts((prev) => [...prev, newProduct]);
    setMessage(`Saved ${form.name.trim()} for $${price}`);
    setForm(emptyForm);
    setAvailable(false);
  }

  return (
    <>
      <div className="container mt-5">
        <form onSubmit={handleSubmit}>
          <div className="mt-5">
            <h1>Add Product</h1>
            <h3 className="form-label">Product Name</h3>
            <input
              className="form-control"
              placeholder="Enter product name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="row mt-5">
            <div className="col">
              <h3 className="form-label">Product Price</h3>
              <input
                className="form-control"
                placeholder="Enter product price"
                type="number"
                name="price"
                value={form.price}
                onChange={handleInputChange}
              />
            </div>
            <div className="col">
              <h3 className="form-label">Stock Quantity</h3>
              <input
                className="form-control"
                placeholder="Enter Quantity"
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <select
            value={condition}
            onChange={(event) => {
              const value = event.target.value;
              if (isProductCondition(value)) {
                setCondition(value);
              }
            }}
            className="mt-5 form-control"
          >
            <option value="new">New</option>
            <option value="used">Used</option>
          </select>

          <div className="mt-5 form-field">
            <input
              type="checkbox"
              className="check"
              checked={available}
              onChange={(event) => setAvailable(event.target.checked)}
            />
            <label>Available for Sale</label>
          </div>
          <button type="submit" className="btn theme-primary btn-solid mt-10">
            Submit
          </button>
          {message && <p className="mt-3">{message}</p>}
          {products.length > 0 && (
            <div className="mt-5">
              <h3>Products</h3>
              <ul>
                {products.map((product, index) => (
                  <li key={index}>
                    {product.name} - ${product.price.toFixed(2)} (
                    {product.stock} in stock)
                    {product.available
                      ? " - Available"
                      : " - Not Available"} -{" "}
                    {product.condition === "new" ? "New" : "Used"}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
