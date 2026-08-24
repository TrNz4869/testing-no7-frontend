import { type Product } from '../types/product';

interface Props {
  products: Product[];
  onViewQR: (code: string) => void;
  onDelete: (product: Product) => void;
}


export function ProductTable({ products, onViewQR, onDelete }: Props) {
  return (
    <div className="border border-gray-400 bg-white">
      <table className="w-full text-center border-collapse">
        <thead>
          <tr className="bg-sky-400 text-black">
            <th className="border border-gray-400 py-2 px-4 w-16">Id</th>
            <th className="border border-gray-400 py-2 px-4">รหัสสินค้า (30 หลัก)</th>
            <th className="border border-gray-400 py-2 px-4 w-20">View</th>
            <th className="border border-gray-400 py-2 px-4 w-24">Delete</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr key={p.id} className="border-b border-gray-400 bg-gray-50">
              <td className="border-r border-gray-400 py-2">{index + 1}</td>
              <td className="border-r border-gray-400 py-2 text-left px-4">{p.code}</td>
              <td className="border-r border-gray-400 py-2">
                <button 
                  onClick={() => onViewQR(p.code)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded shadow-sm text-sm focus:outline-none"
                >
                  QR
                </button>
              </td>
              <td className="py-2">
                <button 
                  onClick={() => onDelete(p)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded shadow-sm text-sm focus:outline-none"
                >
                  ลบ
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={4} className="py-4 text-gray-500">ไม่มีข้อมูล</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
