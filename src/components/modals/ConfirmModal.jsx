import { Button, Modal } from '../ui'

export function ConfirmModal({ isOpen, title, description, onClose, onConfirm, confirmText = 'Confirm' }) {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onClose={onClose}
      footer={[
        <Button key="cancel" type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="confirm" type="button" variant="danger" onClick={onConfirm}>
          {confirmText}
        </Button>,
      ]}
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </Modal>
  )
}
