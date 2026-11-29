// Census figures for Camaligan's 13 barangays.
// 2024: PSA, 2024 Census of Population, Region V Statistical Table, Table 2
// (Camarines Sur), as of July 1, 2024. 2020: PSA 2020 census via PhilAtlas.
// Keep in sync with content/government/about-camaligan/barangays.md.

export interface BarangayStats {
  name: string;
  /** 10-digit PSGC code, matches the boundary file */
  psgc: string;
  pop2024: number;
  households2024: number;
  pop2020: number;
}

export const MUNICIPALITY = {
  population2024: 25218,
  households2024: 5895,
  population2020: 25036,
  barangays: 13,
  /** PhilAtlas, from the PSA */
  landAreaKm2: 4.68,
};

export const BARANGAYS: BarangayStats[] = [
  {
    name: 'Dugcal',
    psgc: '0501709001',
    pop2024: 4581,
    households2024: 1061,
    pop2020: 4842,
  },
  {
    name: 'Marupit',
    psgc: '0501709002',
    pop2024: 5443,
    households2024: 1257,
    pop2020: 5037,
  },
  {
    name: 'San Francisco',
    psgc: '0501709003',
    pop2024: 897,
    households2024: 198,
    pop2020: 874,
  },
  {
    name: 'San Jose-San Pablo',
    psgc: '0501709011',
    pop2024: 600,
    households2024: 132,
    pop2020: 671,
  },
  {
    name: 'San Juan-San Ramon',
    psgc: '0501709005',
    pop2024: 933,
    households2024: 213,
    pop2020: 1067,
  },
  {
    name: 'San Lucas',
    psgc: '0501709007',
    pop2024: 477,
    households2024: 118,
    pop2020: 496,
  },
  {
    name: 'San Marcos',
    psgc: '0501709008',
    pop2024: 1282,
    households2024: 300,
    pop2020: 1495,
  },
  {
    name: 'San Mateo',
    psgc: '0501709009',
    pop2024: 624,
    households2024: 138,
    pop2020: 1596,
  },
  {
    name: 'San Roque',
    psgc: '0501709013',
    pop2024: 3439,
    households2024: 763,
    pop2020: 3098,
  },
  {
    name: 'Santo Domingo',
    psgc: '0501709014',
    pop2024: 505,
    households2024: 126,
    pop2020: 506,
  },
  {
    name: 'Santo Tomas',
    psgc: '0501709015',
    pop2024: 1808,
    households2024: 515,
    pop2020: 707,
  },
  {
    name: 'Sua',
    psgc: '0501709016',
    pop2024: 2546,
    households2024: 582,
    pop2020: 2419,
  },
  {
    name: 'Tarosanan',
    psgc: '0501709017',
    pop2024: 2083,
    households2024: 492,
    pop2020: 2228,
  },
];
