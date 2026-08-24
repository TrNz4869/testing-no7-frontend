interface Props {
  code: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({ code, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-sm shadow-lg w-[450px]">
        <div className="text-gray-800 text-center mb-6 leading-relaxed">
          <p>ต้องการลบข้อมูล รหัสสินค้า</p>
          <p className="font-semibold break-all my-1">{code}</p>
          <p>หรือไม่ ?</p>
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-1 rounded focus:outline-none"
          >
            ตกลง
          </button>
          <button
            onClick={onCancel}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-1 rounded focus:outline-none"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  );
}
