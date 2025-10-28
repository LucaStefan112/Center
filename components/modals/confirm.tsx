import {
  Button,
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalBody,
} from "@heroui/react";

import IconManager from "@/utils/icons";

interface ConfirmDeleteProcessStepModalProps {
  isOpen: boolean;
  header: string;
  message: string;
  cancelText?: string;
  confirmText?: string;
  isDeletion?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({
  header,
  message,
  isOpen,
  cancelText,
  confirmText,
  isDeletion,
  onClose,
  onConfirm,
}: ConfirmDeleteProcessStepModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent>
        <ModalHeader>
          <h2 className="text-xl font-semibold">{header}</h2>
        </ModalHeader>
        <ModalBody>
          <p>{message}</p>
        </ModalBody>
        <ModalFooter className="flex justify-center items-center">
          <Button variant="bordered" onPress={onClose}>
            <IconManager.Close /> {cancelText || "Cancel"}
          </Button>
          <Button
            className={`${isDeletion ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"} text-white`}
            color={isDeletion ? "danger" : "success"}
            variant="bordered"
            onPress={onConfirm}
          >
            {isDeletion ? <IconManager.Delete /> : <IconManager.Check />}
            {confirmText || (isDeletion ? "Delete" : "Confirm")}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
