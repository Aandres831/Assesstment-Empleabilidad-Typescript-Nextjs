'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './dashboard.module.css';
import { Card } from '../components/Card';
import { getCharacters } from '@/services/api';
import {
  Character,
  getCharacterStats,
  filterCharacters,
  formatCharacterInfo
} from '@/utils/characters';

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const results = await getCharacters();
      setCharacters(results);
    } catch (err: any) {
      setError(err.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => getCharacterStats(characters), [characters]);

  useEffect(() => {
    setFilteredCharacters(filterCharacters(characters, search, statusFilter));
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(() => filteredCharacters.length, [filteredCharacters]);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>Cargando personajes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard de Personajes</h1>

      {/* Estadísticas */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h6>Total</h6>
          <p className={styles.statValue}>{stats.total}</p>
        </div>
        <div className={styles.statCard}>
          <h6>Alive</h6>
          <p className={`${styles.statValue} ${styles.alive}`}>{stats.alive}</p>
        </div>
        <div className={styles.statCard}>
          <h6>Dead</h6>
          <p className={`${styles.statValue} ${styles.dead}`}>{stats.dead}</p>
        </div>
        <div className={styles.statCard}>
          <h6>Unknown</h6>
          <p className={`${styles.statValue} ${styles.unknown}`}>{stats.unknown}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className={styles.filters}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            className={styles.styledInput}
            placeholder="Buscar por nombre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          className={styles.styledSelect}
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="all">Todos los estados</option>
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>

        <span className={styles.visibleCount}>
          Resultados: {totalCharacters}
        </span>
      </div>

      {/* Lista de Personajes usando componente Card */}
      <div className={styles.charactersGrid}>
        {filteredCharacters.map(character => (
          <Card
            key={character.id}
            title={character.name}
            description={formatCharacterInfo(character.species, character.status)}
            imageUrl={character.image}
            onClick={() => console.log('Selected:', character.name)}
          />
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <div className={styles.noResults}>
          No se encontraron personajes que coincidan con la búsqueda.
        </div>
      )}
    </div>
  );
}
