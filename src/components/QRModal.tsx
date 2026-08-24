import { QRCodeSVG } from 'qrcode.react';

interface Props {
  code: string;
  onClose: () => void;
}

export function QRModal({ code, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-sm shadow-lg flex flex-col items-center relative min-w-[300px]">
        <div className="mb-8 p-4 bg-white">
          <QRCodeSVG value={code} size={200} />
        </div>
        <div className="w-full flex justify-end">
          <button 
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-1 rounded focus:outline-none"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
