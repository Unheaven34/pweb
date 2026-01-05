import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Table() {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ nama: '', npm: '', kelas: '' });

  const fetchData = () => {
    axios.get('/api/read.php')
      .then(res => {
        const result = res.data?.data || [];
        setData(result);
      })
      .catch(err => setData([]));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      try {
        await axios.delete(`/api/delete.php/${id}`);
        alert('Data berhasil dihapus.');
        fetchData();
      } catch (error) {
        alert('Gagal menghapus data.');
      }
    }
  };

  const handleEdit = (row) => {
    setEditing(row.id);
    setEditForm({ nama: row.nama, npm: row.npm, kelas: row.kelas });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/update.php/${editing}`, editForm);
      alert('Data berhasil diupdate.');
      setEditing(null);
      fetchData();
    } catch (error) {
      alert('Gagal mengupdate data.');
    }
  };

  const handleCancel = () => {
    setEditing(null);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 bg-white shadow-xl rounded-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-800">Data Mahasiswa</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden text-sm md:text-base">
          <thead className="bg-gradient-to-r bg-indigo-600 text-white">
            <tr>
              <th className="hidden md:table-cell py-2 px-2 md:py-3 md:px-4 text-left font-semibold">ID</th>
              <th className="py-2 px-2 md:py-3 md:px-4 text-left font-semibold">Nama</th>
              <th className="py-2 px-2 md:py-3 md:px-4 text-left font-semibold">NPM</th>
              <th className="py-2 px-2 md:py-3 md:px-4 text-left font-semibold">Kelas</th>
              <th className="py-2 px-2 md:py-3 md:px-4 text-center font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={row.id} className="hover:bg-indigo-50 transition-colors duration-200">
                <td className="hidden md:table-cell py-2 px-2 md:py-3 md:px-4">{row.id}</td>
                <td className="py-2 px-2 md:py-3 md:px-4">
                  {editing === row.id ? (
                    <input
                      type="text"
                      value={editForm.nama}
                      onChange={(e) => setEditForm({ ...editForm, nama: e.target.value })}
                      className="w-full p-1 md:p-2 border rounded text-sm md:text-base"
                    />
                  ) : (
                    row.nama
                  )}
                </td>
                <td className="py-2 px-2 md:py-3 md:px-4">
                  {editing === row.id ? (
                    <input
                      type="text"
                      value={editForm.npm}
                      onChange={(e) => setEditForm({ ...editForm, npm: e.target.value })}
                      className="w-full p-1 md:p-2 border rounded text-sm md:text-base"
                    />
                  ) : (
                    row.npm
                  )}
                </td>
                <td className="py-2 px-2 md:py-3 md:px-4">
                  {editing === row.id ? (
                    <input
                      type="text"
                      value={editForm.kelas}
                      onChange={(e) => setEditForm({ ...editForm, kelas: e.target.value })}
                      className="w-full p-1 md:p-2 border rounded text-sm md:text-base"
                    />
                  ) : (
                    row.kelas
                  )}
                </td>
                <td className="py-2 px-2 md:py-3 md:px-4 text-center">
                  {editing === row.id ? (
                    <div className="flex flex-col gap-1 md:flex-row md:gap-2 justify-center">
                      <button
                        onClick={handleUpdate}
                        className="bg-green-500 text-white px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm hover:bg-green-600"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 text-white px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm hover:bg-gray-600"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1 md:flex-row md:gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(row)}
                        className="bg-indigo-500 text-white px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm hover:bg-indigo-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="bg-red-500 text-white px-2 py-1 md:px-3 md:py-1 rounded text-xs md:text-sm hover:bg-red-600"
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}