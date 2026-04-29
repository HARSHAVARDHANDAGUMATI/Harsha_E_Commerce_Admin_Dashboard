export function isEmail(value) {
  return /\S+@\S+\.\S+/.test(value)
}

export function validateProduct(product) {
  if (!product.name?.trim()) {
    return 'Product name is required.'
  }
  if (!product.category?.trim()) {
    return 'Category is required.'
  }
  if (Number(product.price) <= 0) {
    return 'Price must be greater than 0.'
  }
  if (Number(product.stock) < 0) {
    return 'Stock cannot be negative.'
  }

  return ''
}

export function validatePasswordChange(values) {
  if (!values.currentPassword || !values.newPassword || !values.confirmPassword) {
    return 'All password fields are required.'
  }
  if (values.newPassword.length < 8) {
    return 'New password must be at least 8 characters.'
  }
  if (values.newPassword !== values.confirmPassword) {
    return 'Passwords do not match.'
  }

  return ''
}
