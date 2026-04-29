import { Button, Modal } from '../ui'

export function ProductModal({ isOpen, title, onClose, children, onSubmit }) {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onClose={onClose}
      footer={[
        <Button key="cancel" type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="save" type="button" onClick={onSubmit}>
          Save Product
        </Button>,
      ]}
    >
      {children}
    </Modal>
  )
}
