import Modal from "./Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  message,
}: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold text-primary mb-4">
        Booking Confirmed 🎉
      </h2>
      <p>{message}</p>
      <button
        className="mt-4 bg-secondary px-4 py-2 rounded-lg"
        onClick={onClose}
      >
        OK
      </button>
    </Modal>
  );
}