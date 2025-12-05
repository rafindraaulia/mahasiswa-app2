<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mahasiswa;
use Illuminate\Http\Request;

class MahasiswaController extends Controller
{
    // GET /api/mahasiswas
    public function index()
    {
        $data = Mahasiswa::all();

        return response()->json([
            'message' => 'List data mahasiswa',
            'data'    => $data,
        ]);
    }

    // POST /api/mahasiswas
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama'    => 'required|string|max:255',
            'nim'     => 'required|string|max:20|unique:mahasiswas,nim',
            'jurusan' => 'required|string|max:100',
            'email'   => 'required|email|unique:mahasiswas,email',
        ]);

        $mahasiswa = Mahasiswa::create($validated);

        return response()->json([
            'message' => 'Data mahasiswa berhasil ditambahkan',
            'data'    => $mahasiswa,
        ], 201);
    }

    // GET /api/mahasiswas/{mahasiswa}
    public function show(Mahasiswa $mahasiswa)
    {
        return response()->json([
            'message' => 'Detail data mahasiswa',
            'data'    => $mahasiswa,
        ]);
    }

    // PUT/PATCH /api/mahasiswas/{mahasiswa}
    public function update(Request $request, Mahasiswa $mahasiswa)
    {
        $validated = $request->validate([
            'nama'    => 'sometimes|required|string|max:255',
            'nim'     => 'sometimes|required|string|max:20|unique:mahasiswas,nim,' . $mahasiswa->id,
            'jurusan' => 'sometimes|required|string|max:100',
            'email'   => 'sometimes|required|email|unique:mahasiswas,email,' . $mahasiswa->id,
        ]);

        $mahasiswa->update($validated);

        return response()->json([
            'message' => 'Data mahasiswa berhasil diupdate',
            'data'    => $mahasiswa,
        ]);
    }

    // DELETE /api/mahasiswas/{mahasiswa}
    public function destroy(Mahasiswa $mahasiswa)
    {
        $mahasiswa->delete();

        return response()->json([
            'message' => 'Data mahasiswa berhasil dihapus',
        ]);
    }
}
