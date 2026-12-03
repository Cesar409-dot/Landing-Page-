import { useState } from 'react';
import { cenarios } from '../../models/produtoModel';
import { Button } from '../Button/Button';
import styles from './FavoriteScenario.module.css';

const STORAGE_KEY = 'nuvem-aura:cenario-favorito';

function lerFavorito() {
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    return cenarios.some(cenario => cenario.id === id) ? id : null;
  } catch {
    return null;
  }
}

export function FavoriteScenario({ cenarioSelecionado, onSelecionar }) {
  const [favorito, setFavorito] = useState(lerFavorito);
  const [aviso, setAviso] = useState('');
  const cenario = cenarios.find(item => item.id === favorito);
  const selecionadoFavorito = favorito === cenarioSelecionado;

  function atualizarFavorito(id) {
    setFavorito(id);
    try {
      if (id) localStorage.setItem(STORAGE_KEY, id);
      else localStorage.removeItem(STORAGE_KEY);
      setAviso('');
    } catch {
      setAviso('Não foi possível salvar no navegador. Sua escolha vale apenas nesta visita.');
    }
  }

  return (
    <section className={styles.card} aria-label="Cenário favorito">
      <h3>Seu cenário favorito</h3>
      <p role="status">
        {cenario ? `Favorito: ${cenario.nome}` : 'Nenhum cenário favorito salvo.'}
      </p>
      <div className={styles.actions}>
        <Button
          variant="secondary"
          aria-pressed={selecionadoFavorito}
          onClick={() => atualizarFavorito(selecionadoFavorito ? null : cenarioSelecionado)}
        >
          {selecionadoFavorito ? 'Remover favorito' : 'Favoritar cenário atual'}
        </Button>
        {cenario && !selecionadoFavorito && (
          <>
            <Button onClick={() => onSelecionar(favorito)}>Aplicar favorito</Button>
            <Button variant="secondary" onClick={() => atualizarFavorito(null)}>
              Remover favorito
            </Button>
          </>
        )}
      </div>
      <p className={styles.hint}>Salve uma atmosfera para encontrar de novo neste navegador.</p>
      {aviso && <p role="alert">{aviso}</p>}
    </section>
  );
}
