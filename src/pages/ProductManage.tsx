import { useState, useEffect } from 'react';
import { type Product } from '../types/product';
import { getProducts, addProduct, deleteProduct } from '../api/product';
import { ProductForm } from '../components/ProductForm';
import { ProductTable } from '../components/ProductTable';
import { QRModal } from '../components/QRModal';
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal';


export function ProductManage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [qrModalCode, setQrModalCode] = useState<string | null>(null);
  const [deleteModalItem, setDeleteModalItem] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const handleAdd = async (code: string) => {
    await addProduct(code);
    fetchProducts();
  };

  const handleDelete = async () => {
    if (!deleteModalItem) return;
    try {
      await deleteProduct(deleteModalItem.id);
      setDeleteModalItem(null);
      fetchProducts();
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center py-10 font-sans">
      <div className="w-full max-w-5xl bg-white shadow-md rounded-md overflow-hidden border border-gray-400">
        
        {/* Header */}
        <div className="bg-green-600 text-black text-center py-2 font-semibold border-b border-gray-400">
          IT 07-1
        </div>

        <div className="p-8 bg-gray-200">
          <ProductForm onAdd={handleAdd} />
          <ProductTable 
            products={products} 
            onViewQR={setQrModalCode} 
            onDelete={setDeleteModalItem} 
          />
        </div>
      </div>

      {qrModalCode && (
        <QRModal code={qrModalCode} onClose={() => setQrModalCode(null)} />
      )}

      {deleteModalItem && (
        <ConfirmDeleteModal 
          code={deleteModalItem.code} 
          onConfirm={handleDelete} 
          onCancel={() => setDeleteModalItem(null)} 
        />
      )}
    </div>
  );
}
