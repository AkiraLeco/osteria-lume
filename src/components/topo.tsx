"use client";

// Menu do topo. No celular, abre pelo botão de três linhas.

import { useState } from "react";

type Props = { marca: string; links: [string, string][]; acao: [string, string]; rotulo?: string; children?: React.ReactNode };

export function Topo({ marca, links, acao, rotulo = "Menu", children }: Props) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);
  return (
    <div className="cima" onKeyDown={(e) => e.key === "Escape" && fechar()}>
      <div className="cima-dentro">
        <a className="cima-marca" href="#inicio" onClick={fechar}>
          {marca}
        </a>
        <nav className="cima-links" id="menu-topo" data-aberto={aberto} aria-label={rotulo}>
          {links.map(([nome, destino]) => (
            <a key={destino} href={destino} onClick={fechar}>
              {nome}
            </a>
          ))}
          <a className="cima-acao" href={acao[1]} onClick={fechar}>
            {acao[0]}
          </a>
        </nav>
        {children}
        <button type="button" className="cima-abre" aria-label={rotulo} aria-expanded={aberto} aria-controls="menu-topo" onClick={() => setAberto(!aberto)}>
          <span>
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>
    </div>
  );
}
