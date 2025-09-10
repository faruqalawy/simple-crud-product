import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', quantity: '', price: '' , description: ''});
  const [editingId, setEditingId] = useState(null);

  // ambil data produk
  const fetchProducts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // tambah atau update product
  const saveProduct = async (e) => {
    e.preventDefault();

    if (editingId) {
      // update
      const res = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      await res.json();
    } else {
      // tambah
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      await res.json();
    }

    setForm({ name: '', quantity: '', price: '', description: '' });
    setEditingId(null);
    fetchProducts();
  };

  // edit data produk
  const editProduct = (product) => {
    setForm({ name: product.name, quantity: product.quantity, price: product.price, description: product.description });
    setEditingId(product.id);
  };

  // hapus product
  const deleteProduct = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>SIMPLE PRODUCT CRUD</h1>

      <form onSubmit={saveProduct} style={{ marginBottom: 20, marginLeft: 10, marginRight: 10 }}>
        <input
          className="input-table"
          placeholder="Nama"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input-table"
          placeholder="Jumlah"
          type="number"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })}
          style={{ marginLeft: 20}}
        />
        <input
          className="input-table"
          placeholder="Harga"
          type="number"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          style={{ marginLeft: 20}}
        />
        <input
          className="input-table"
          placeholder="Deskripsi"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          style={{ marginLeft: 20}}
        />
        <button style={{ marginLeft: 20}} type="submit">{editingId ? 'Update' : 'Tambah'}</button>
        {editingId && (
          <button style={{ marginLeft: 20}} type="button" onClick={() => {
            setForm({ name: '', quantity: '', price: '', description: '' });
            setEditingId(null);
          }}>
            Batal
          </button>
        )}
      </form>

      <ul>
        {products.map(p => (
          <li key={p.id} style={{marginTop: 10}}>
            {p.name} - {p.quantity} pcs - Rp{p.price} - {p.description}{' '}
            <button onClick={() => editProduct(p)} style={{ marginLeft: 20}}>Edit</button>
            <button onClick={() => deleteProduct(p.id)} style={{ marginLeft: 20}}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
