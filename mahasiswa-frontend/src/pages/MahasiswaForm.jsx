import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

export default function MahasiswaForm() {
  const { id } = useParams(); // kalau ada id = edit, kalau nggak = create
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    nama: "",
    nim: "",
    jurusan: "",
    email: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      api.get(`/mahasiswas/${id}`).then((res) => {
        setForm({
          nama: res.data.data.nama,
          nim: res.data.data.nim,
          jurusan: res.data.data.jurusan,
          email: res.data.data.email,
        });
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isEdit) {
        await api.put(`/mahasiswas/${id}`, form);
      } else {
        await api.post("/mahasiswas", form);
      }
      navigate("/");
    } catch (err) {
      // ambil pesan error pertama dari validasi Laravel
      const msg =
        err.response?.data?.message ||
        (err.response?.data?.errors && Object.values(err.response.data.errors)[0][0]) ||
        "Terjadi kesalahan";
      setError(msg);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "20px auto" }}>
      <h2>{isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama</label>
          <input name="nama" value={form.nama} onChange={handleChange} />
        </div>
        <div>
          <label>NIM</label>
          <input name="nim" value={form.nim} onChange={handleChange} />
        </div>
        <div>
          <label>Jurusan</label>
          <input name="jurusan" value={form.jurusan} onChange={handleChange} />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </div>

        <button type="submit">{isEdit ? "Update" : "Simpan"}</button>
        <button type="button" onClick={() => navigate("/")}>
          Batal
        </button>
      </form>
    </div>
  );
}
