import { useState } from 'react';
import axios from 'axios';

function FormInput() {
    const [nama, setNama] = useState('');
    const [npm, setNpm] = useState('');
    const [kelas, setKelas] = useState('');
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData();
        formData.append("nama", nama);
        formData.append("npm", npm);
        formData.append("kelas", kelas);

        try {
            await axios.post('/api/create.php', formData);
            window.alert('Data berhasil ditambah.');
            setNama('');
            setNpm('');
            setKelas('');
        } catch (error) {
            console.error('Error:', error);
            setStatus('Gagal mengirim data');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-4 md:p-8 bg-white shadow-xl rounded-lg">
            <h2 className="text-lg md:text-xl font-bold mb-4 md:mb-6">Input Data</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block mb-2 text-sm md:text-base">Nama</label>
                    <input
                        type="text"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        className="w-full p-2 md:p-3 border rounded text-sm md:text-base"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 text-sm md:text-base">NPM</label>
                    <input
                        type="text"
                        value={npm}
                        onChange={(e) => setNpm(e.target.value)}
                        className="w-full p-2 md:p-3 border rounded text-sm md:text-base"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 text-sm md:text-base">Kelas</label>
                    <input
                        type="text"
                        value={kelas}
                        onChange={(e) => setKelas(e.target.value)}
                        className="w-full p-2 md:p-3 border rounded text-sm md:text-base"
                        required
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-indigo-600 text-white p-2 md:p-3 rounded transition-all duration-300 hover:bg-indigo-700 active:scale-95 text-sm md:text-base"
                >
                    {isLoading ? 'Memproses...' : 'Submit'}
                </button>
            </form>
            {status && <p className="mt-4 text-sm text-gray-600">{status}</p>}
        </div>
    );
}

export default FormInput;