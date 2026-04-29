import { Input, Select } from '../../components/ui'
import { PRODUCT_CATEGORIES } from '../../utils'

export function ProductForm({ product, onChange }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Input placeholder="Product name" value={product.name} onChange={(event) => onChange('name', event.target.value)} />
      </div>
      <Select value={product.category} onChange={(event) => onChange('category', event.target.value)}>
        <option value="">Select category</option>
        {PRODUCT_CATEGORIES.filter((category) => category !== 'All Categories').map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </Select>
      <Input type="number" placeholder="Price" value={product.price} onChange={(event) => onChange('price', event.target.value)} />
      <Input type="number" placeholder="Stock" value={product.stock} onChange={(event) => onChange('stock', event.target.value)} />
      <Input placeholder="SKU" value={product.sku} onChange={(event) => onChange('sku', event.target.value)} />
      <div className="sm:col-span-2">
        <Input placeholder="Image URL" value={product.image} onChange={(event) => onChange('image', event.target.value)} />
      </div>
      {product.image ? (
        <div className="sm:col-span-2">
          <img src={product.image} alt={product.name || 'Preview'} className="h-44 w-full rounded-3xl object-cover" />
        </div>
      ) : null}
    </div>
  )
}
