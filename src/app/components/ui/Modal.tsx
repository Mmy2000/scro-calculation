
export const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
            {title}
          </h2>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="
          flex items-center justify-center
          w-10 h-10 rounded-full
          text-gray-500 hover:text-gray-700
          hover:bg-gray-100
          focus:outline-none focus:ring-2 focus:ring-indigo-500
          transition
        "
          >
            <span className="text-2xl leading-none">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-72px)]">
          {children}
        </div>
      </div>
    </div>
  );
};