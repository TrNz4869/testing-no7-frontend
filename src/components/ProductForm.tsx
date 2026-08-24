import { useState } from 'react';
import { formatProductCode } from '../utils/format';

interface Props {
  onAdd: (code: string) => Promise<void>;
}

export function ProductForm({ onAdd }: Props) {
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCode(formatProductCode(e.target.value));
    setErrorMsg('');
  };

  const handleAdd = async () => {
    if (code.length < 35) {
      setErrorMsg('กรุณากรอกรหัสสินค้าให้ครบ 30 หลัก');
      return;
    }
    try {
      await onAdd(code);
      setCode('');
      setErrorMsg('');
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.error) {
        setErrorMsg(err.response.data.error);
      } else {
        setErrorMsg('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
      }
    }
  };

  return (
    <div className="flex items-center mb-6 gap-4">
      <label className="text-gray-800 font-medium w-24">รหัสสินค้า</label>
      <div className="flex-1">
        <input
          type="text"
          value={code}
          onChange={handleChange}
          placeholder="xxxxx-xxxxx-xxxxx-xxxxx-xxxxx-xxxxx"
          className="w-full border border-gray-400 p-2 text-gray-700 bg-white placeholder-gray-300 focus:outline-none"
        />
        {errorMsg && <p className="text-red-500 text-sm mt-1">{errorMsg}</p>}
      </div>
      <button 
        onClick={handleAdd}
        className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded shadow-sm focus:outline-none"
      >
        ADD
      </button>
    </div>
  );
}
