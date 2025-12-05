import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

function MahasiswaList() {
  const { logout, user } = useAuth();
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    nim: "",
    nama: "",
    jurusan: "",
    email: "",
  });
  const [editErrors, setEditErrors] = useState({});

  const [newForm, setNewForm] = useState({
    nim: "",
    nama: "",
    jurusan: "",
    email: "",
  });
  const [newErrors, setNewErrors] = useState({});

  const loadData = () => {
    setLoading(true);
    api
      .get("/mahasiswas")
      .then((res) => setMahasiswa(res.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  // ---------- VALIDASI SEDERHANA ----------
  const validate = (form) => {
    const errors = {};
    if (!form.nim?.trim()) errors.nim = "NIM tidak boleh kosong";
    if (!form.nama?.trim()) errors.nama = "Nama tidak boleh kosong";
    if (!form.jurusan?.trim()) errors.jurusan = "Jurusan tidak boleh kosong";
    if (!form.email?.trim()) errors.email = "Email tidak boleh kosong";
    return errors;
  };

  // ---------- EDIT ----------
  const startEdit = (row) => {
    setEditingId(row.id);
    setEditForm({
      nim: row.nim || "",
      nama: row.nama || "",
      jurusan: row.jurusan || "",
      email: row.email || "",
    });
    setEditErrors({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditErrors({});
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async (id) => {
    const errors = validate(editForm);
    if (Object.keys(errors).length > 0) {
      setEditErrors(errors);
      return;
    }

    try {
      const res = await api.put(`/mahasiswas/${id}`, editForm);
      setMahasiswa((prev) =>
        prev.map((m) => (m.id === id ? res.data.data : m))
      );
      setEditingId(null);
      setEditErrors({});
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Gagal menyimpan data. Cek console/network."
      );
      console.error(err);
    }
  };

  // ---------- HAPUS ----------
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus data ini?")) return;
    try {
      await api.delete(`/mahasiswas/${id}`);
      setMahasiswa((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert("Gagal menghapus data");
      console.error(err);
    }
  };

  // ---------- TAMBAH ----------
  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveNew = async () => {
    const errors = validate(newForm);
    if (Object.keys(errors).length > 0) {
      setNewErrors(errors);
      return;
    }

    try {
      const res = await api.post("/mahasiswas", newForm);
      setMahasiswa((prev) => [...prev, res.data.data]);
      setNewForm({
        nim: "",
        nama: "",
        jurusan: "",
        email: "",
      });
      setNewErrors({});
    } catch (err) {
      if (err.response?.data?.errors) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        alert(firstError);
      } else {
        alert("Gagal menambah data. Cek console/network.");
      }
      console.error(err);
    }
  };

  if (loading) {
    return <p className="page-loading">Loading data...</p>;
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
  <div className="user-info">
    <span>Hai, {user?.name}</span>
    <button className="btn btn-outline" onClick={logout}>
      Logout
    </button>
  </div>
  <h1 className="page-title">Tabel Mahasiswa</h1>
</div>


      <div className="card">
        <table className="mhs-table">
          <thead>
            <tr>
              <th>NIM</th>
              <th>Nama</th>
              <th>Jurusan</th>
              <th>Email</th>
              <th style={{ width: 180 }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((row) => {
              const isEdit = editingId === row.id;
              return (
                <tr key={row.id}>
                  {/* NIM */}
                  <td>
                    {isEdit ? (
                      <>
                        <input
                          className="input-cell disabled"
                          name="nim"
                          value={editForm.nim}
                          onChange={handleEditChange}
                        />
                        {editErrors.nim && (
                          <div className="error-text">{editErrors.nim}</div>
                        )}
                      </>
                    ) : (
                      <span className="cell-text">{row.nim}</span>
                    )}
                  </td>

                  {/* Nama */}
                  <td>
                    {isEdit ? (
                      <>
                        <input
                          className="input-cell"
                          name="nama"
                          value={editForm.nama}
                          onChange={handleEditChange}
                        />
                        {editErrors.nama && (
                          <div className="error-text">{editErrors.nama}</div>
                        )}
                      </>
                    ) : (
                      <span className="cell-text">{row.nama}</span>
                    )}
                  </td>

                  {/* Jurusan */}
                  <td>
                    {isEdit ? (
                      <>
                        <input
                          className="input-cell"
                          name="jurusan"
                          value={editForm.jurusan}
                          onChange={handleEditChange}
                        />
                        {editErrors.jurusan && (
                          <div className="error-text">
                            {editErrors.jurusan}
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="cell-text">{row.jurusan}</span>
                    )}
                  </td>

                  {/* Email */}
                  <td>
                    {isEdit ? (
                      <>
                        <input
                          className="input-cell"
                          name="email"
                          value={editForm.email}
                          onChange={handleEditChange}
                        />
                        {editErrors.email && (
                          <div className="error-text">{editErrors.email}</div>
                        )}
                      </>
                    ) : (
                      <span className="cell-text">{row.email}</span>
                    )}
                  </td>

                  {/* Aksi */}
                  <td className="action-cell">
                    {isEdit ? (
                      <>
                        <button
                          className="btn btn-save"
                          onClick={() => saveEdit(row.id)}
                        >
                          Simpan
                        </button>
                        <button
                          className="btn btn-warning"
                          onClick={cancelEdit}
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-edit"
                          onClick={() => startEdit(row)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(row.id)}
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}

            {/* BARIS TAMBAH BARU */}
            <tr>
              <td>
                <input
                  className="input-cell disabled"
                  name="nim"
                  value={newForm.nim}
                  onChange={handleNewChange}
                />
                {newErrors.nim && (
                  <div className="error-text">{newErrors.nim}</div>
                )}
              </td>
              <td>
                <input
                  className="input-cell"
                  name="nama"
                  value={newForm.nama}
                  onChange={handleNewChange}
                />
                {newErrors.nama && (
                  <div className="error-text">{newErrors.nama}</div>
                )}
              </td>
              <td>
                <input
                  className="input-cell"
                  name="jurusan"
                  value={newForm.jurusan}
                  onChange={handleNewChange}
                />
                {newErrors.jurusan && (
                  <div className="error-text">{newErrors.jurusan}</div>
                )}
              </td>
              <td>
                <input
                  className="input-cell"
                  name="email"
                  value={newForm.email}
                  onChange={handleNewChange}
                />
                {newErrors.email && (
                  <div className="error-text">{newErrors.email}</div>
                )}
              </td>
              <td className="action-cell">
                <button className="btn btn-primary" onClick={saveNew}>
                  Tambah
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MahasiswaList;
