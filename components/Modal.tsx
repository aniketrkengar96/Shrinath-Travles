interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-[90%] md:w-[400px] relative">
        <button
          className="absolute top-2 right-2"
          onClick={onClose}
        >
          ✖
        </button>
        {children}
      </div>
    </div>
  );
}