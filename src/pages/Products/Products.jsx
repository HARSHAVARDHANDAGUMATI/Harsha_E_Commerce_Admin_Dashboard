import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Plus, Search } from 'lucide-react'
import { Alert } from '../../components/feedback/Alert'
import { PageContainer } from '../../components/layout'
import { TableSkeleton } from '../../components/loaders/TableSkeleton'
import { ConfirmModal } from '../../components/modals/ConfirmModal'
import { ProductModal } from '../../components/modals/ProductModal'
import { Button, Card, Input, Select } from '../../components/ui'
import { useDebounce, useFetch } from '../../hooks'
import { getProducts } from '../../services/productService'
import { PRODUCT_CATEGORIES, PRODUCT_STATUS_OPTIONS, validateProduct } from '../../utils'
import { ProductForm } from './ProductForm'
import { ProductTable } from './ProductTable'

const emptyProduct = {
  name: '',
  category: '',
  price: '',
  stock: '',
  sku: '',
  image: '',
}

export function Products() {
  const { data = [], loading, error, setData } = useFetch(getProducts)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [status, setStatus] = useState('all')
  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [productDraft, setProductDraft] = useState(emptyProduct)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deletingProduct, setDeletingProduct] = useState(null)
  const debouncedQuery = useDebounce(query)

  const filteredProducts = useMemo(() => {
    return data.filter((product) => {
      const matchesQuery = [product.name, product.category, product.sku].some((value) =>
        value.toLowerCase().includes(debouncedQuery.toLowerCase()),
      )
      const matchesCategory = category === 'All Categories' || product.category === category
      const matchesStatus = status === 'all' || product.status === status
      return matchesQuery && matchesCategory && matchesStatus
    })
  }, [data, debouncedQuery, category, status])

  const handleDraftChange = (field, value) => {
    setProductDraft((current) => ({ ...current, [field]: value }))
  }

  const handleOpenCreate = () => {
    setEditingProduct(null)
    setProductDraft({ ...emptyProduct })
    setIsProductModalOpen(true)
  }

  const handleOpenEdit = (product) => {
    setEditingProduct(product)
    setProductDraft({ ...product })
    setIsProductModalOpen(true)
  }

  const handleSaveProduct = () => {
    const errorMessage = validateProduct(productDraft)

    if (errorMessage) {
      toast.error(errorMessage)
      return
    }

    if (editingProduct) {
      setData((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...productDraft,
                price: Number(productDraft.price),
                stock: Number(productDraft.stock),
              }
            : product,
        ),
      )
      toast.success('Product updated successfully.')
    } else {
      setData((currentProducts) => [
        {
          ...productDraft,
          id: `PRD-${Math.floor(Math.random() * 900 + 100)}`,
          sales: 0,
          rating: 4.5,
          status: Number(productDraft.stock) > 0 ? 'active' : 'draft',
          createdAt: new Date().toISOString(),
          price: Number(productDraft.price),
          stock: Number(productDraft.stock),
        },
        ...currentProducts,
      ])
      toast.success('Product added successfully.')
    }

    setEditingProduct(null)
    setProductDraft({ ...emptyProduct })
    setIsProductModalOpen(false)
  }

  const handleDeleteProduct = () => {
    setData((currentProducts) => currentProducts.filter((product) => product.id !== deletingProduct.id))
    setDeletingProduct(null)
    toast.success('Product deleted successfully.')
  }

  return (
    <PageContainer
      title="Product Management"
      subtitle="Create, edit, preview, and organize your product catalog."
      actions={
        <Button type="button" onClick={handleOpenCreate}>
          <Plus size={18} />
          Add Product
        </Button>
      }
    >
      <Card className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
        <Input icon={Search} placeholder="Search products, category, or SKU" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select value={category} onChange={(event) => setCategory(event.target.value)}>
          {PRODUCT_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
        <Select value={status} onChange={(event) => setStatus(event.target.value)}>
          {PRODUCT_STATUS_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item === 'all' ? 'All Statuses' : item}
            </option>
          ))}
        </Select>
      </Card>

      {error ? <Alert message={error} /> : null}
      {loading ? <TableSkeleton /> : <ProductTable products={filteredProducts} onEdit={handleOpenEdit} onDelete={setDeletingProduct} />}

      <ProductModal
        isOpen={isProductModalOpen}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        onClose={() => {
          setEditingProduct(null)
          setProductDraft({ ...emptyProduct })
          setIsProductModalOpen(false)
        }}
        onSubmit={handleSaveProduct}
      >
        <ProductForm product={productDraft} onChange={handleDraftChange} />
      </ProductModal>

      <ConfirmModal
        isOpen={Boolean(deletingProduct)}
        title="Delete Product"
        description={`Delete ${deletingProduct?.name}? This action cannot be undone.`}
        onClose={() => setDeletingProduct(null)}
        onConfirm={handleDeleteProduct}
        confirmText="Delete"
      />
    </PageContainer>
  )
}
