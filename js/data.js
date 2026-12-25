
window.MOVANA = {

    // =========================================
    // 1. JADWAL TERAPI
    // Format:
    // [nama, telepon, tanggal, jam, terapis, status]
    // =========================================

    appointments: [
        ['Andi Pratama', '0812-xxxx', '2026-11-20', '10:00', 'Rani', 'Terjadwal'],
        ['Sari Wulandari', '0813-xxxx', '2026-11-18', '11:00', 'Dewi', 'Terjadwal'],
        ['Budi Hartono', '0857-xxxx', '', '', '', 'Belum Dijadwalkan'],
        ['Maya Putri', '0812-xxxx', '2026-11-21', '09:00', 'Dewi', 'Terjadwal'],
        ['Rizky Saputra', '0821-xxxx', '2026-11-21', '13:00', 'Rani', 'Terjadwal'],
        ['Nina Lestari', '0856-xxxx', '2026-11-22', '10:30', 'Rani', 'Terjadwal'],
        ['Dimas Nugroho', '0813-xxxx', '2026-11-22', '14:00', 'Dewi', 'Terjadwal'],
        ['Intan Permata', '0819-xxxx', '2026-11-24', '09:00', 'Rani', 'Terjadwal'],
        ['Fajar Hidayat', '0857-xxxx', '2026-11-24', '11:30', 'Dewi', 'Terjadwal'],
        ['Rina Oktavia', '0822-xxxx', '', '', '', 'Belum Dijadwalkan']
    ],


    // =========================================
    // 2. ANTREAN PASIEN
    // Format:
    // [nama, jam, terapis, ruangan, status pelayanan, kehadiran]
    // =========================================

    queues: [
        ['Andi Pratama', '09:00', 'Rani', 'Ruang Terapi 2', 'Menunggu', 'Belum Check-in'],
        ['Sari Wulandari', '09:30', 'Dewi', 'Ruang Terapi 1', 'Sedang Berlangsung', 'Hadir'],
        ['Budi Hartono', '10:00', 'Rani', 'Ruang Terapi 3', 'Menunggu', 'Belum Check-in'],
        ['Maya Putri', '10:30', 'Dewi', 'Ruang Terapi 2', 'Menunggu', 'Belum Check-in'],
        ['Rizky Saputra', '11:00', 'Rani', 'Ruang Terapi 1', 'Menunggu', 'Belum Check-in'],
        ['Nina Lestari', '11:30', 'Arif', 'Ruang Terapi 3', 'Sedang Berlangsung', 'Hadir'],
        ['Dimas Nugroho', '13:00', 'Rani', 'Ruang Terapi 2', 'Menunggu', 'Belum Check-in'],
        ['Intan Permata', '13:30', 'Dewi', 'Ruang Terapi 1', 'Selesai', 'Hadir'],
        ['Fajar Hidayat', '14:00', 'Rani', 'Ruang Terapi 2', 'Selesai', 'Hadir'],
        ['Rina Oktavia', '14:30', 'Dewi', 'Ruang Terapi 3', 'Menunggu', 'Belum Check-in']
    ],


    // =========================================
    // 3. DATA PASIEN
    // Format:
    // [nama, jenis kelamin, telepon, alamat]
    // =========================================

    patients: [
        ['Andi Pratama', 'Laki-laki', '0812-xxxx', 'Yogyakarta'],
        ['Sari Wulandari', 'Perempuan', '0813-xxxx', 'Sleman'],
        ['Budi Hartono', 'Laki-laki', '0857-xxxx', 'Bantul'],
        ['Maya Putri', 'Perempuan', '0812-xxxx', 'Yogyakarta'],
        ['Rizky Saputra', 'Laki-laki', '0821-xxxx', 'Sleman'],
        ['Nina Lestari', 'Perempuan', '0856-xxxx', 'Bantul']
    ],


    // =========================================
    // 4. PENILAIAN AWAL
    // Format:
    // [nama, keluhan, jadwal, status, hasil, rekomendasi]
    // =========================================

    assessments: [
        [
            'Sari Wulandari',
            'Nyeri punggung bawah',
            '10.30 – 11.00',
            'Sudah Dinilai',
            'Terdapat keluhan nyeri pada area punggung bawah.',
            'Program terapi nyeri punggung bawah.'
        ],
        [
            'Andi Pratama',
            'Cedera lutut',
            '11.00 – 11.30',
            'Sudah Dinilai',
            'Pasien mengalami keterbatasan gerak pada lutut.',
            'Program rehabilitasi lutut.'
        ],
        [
            'Rizky Maulana',
            'Pemulihan pasca operasi',
            '13.00 – 13.30',
            'Sudah Dinilai',
            'Pasien membutuhkan pemulihan pasca operasi.',
            'Program rehabilitasi bertahap.'
        ],
        [
            'Maya Putri',
            'Nyeri leher',
            '13.30 – 14.00',
            'Belum Dinilai',
            '',
            ''
        ],
        [
            'Budi Hartono',
            'Pasca stroke ringan',
            '14.00 – 14.30',
            'Belum Dinilai',
            '',
            ''
        ],
        [
            'Nina Lestari',
            'Cedera pergelangan kaki',
            '14.30 – 15.00',
            'Belum Dinilai',
            '',
            ''
        ],
        [
            'Dimas Nugroho',
            'Nyeri bahu kronis',
            '15.00 – 15.30',
            'Belum Dinilai',
            '',
            ''
        ],
        [
            'Intan Permata',
            'Pemulihan pasca fraktur',
            '15.30 – 16.00',
            'Belum Dinilai',
            '',
            ''
        ]
    ],


    // =========================================
    // 5. PROGRAM DAN CATATAN SESI
    // Format:
    // [nama, program, progres, tanggal terakhir, status, riwayat sesi]
    // =========================================

    sessions: [
        [
            'Sari Wulandari',
            'Terapi Nyeri Punggung Bawah',
            '3 / 10 Sesi',
            '16 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Budi Santoso',
            'Rehabilitasi Pasca Cedera Lutut',
            '6 / 12 Sesi',
            '15 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Rina Kartika',
            'Terapi Pemulihan Bahu',
            '1 / 6 Sesi',
            'Belum ada sesi',
            'Belum Mulai',
            []
        ],
        [
            'Hendra Wijaya',
            'Terapi Kekakuan Leher',
            '4 / 8 Sesi',
            '14 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Dewi Lestari',
            'Pemulihan Pasca Operasi Lutut',
            '8 / 12 Sesi',
            '14 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Andi Pratama',
            'Terapi Nyeri Lutut Kronis',
            '5 / 10 Sesi',
            '13 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Nina Lestari',
            'Cedera Pergelangan Kaki',
            '2 / 8 Sesi',
            '12 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Dimas Nugroho',
            'Skoliosis Ringan',
            '7 / 10 Sesi',
            '12 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Intan Permata',
            'Pemulihan Pasca Fraktur',
            '3 / 6 Sesi',
            '11 Nov 2026',
            'Berlangsung',
            []
        ],
        [
            'Fajar Hidayat',
            'Nyeri Sendi Lutut',
            '4 / 8 Sesi',
            '11 Nov 2026',
            'Berlangsung',
            []
        ]
    ],


    // =========================================
    // 6. DATA PROGRAM TERAPI
    // =========================================

    programs: []

};
