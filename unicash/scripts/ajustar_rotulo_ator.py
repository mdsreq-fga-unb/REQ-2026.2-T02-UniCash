"""Ajusta a pintura do rótulo do ator no SVG do diagrama de casos de uso.

O PlantUML desenha as associações depois do grupo do ator. Como o rótulo
"Usuário" fica abaixo da figura, as linhas para os casos de uso inferiores
atravessam o texto. Este script move o grupo do ator para o fim do SVG e
insere uma máscara branca atrás do rótulo, preservando o restante do arquivo.

Uso, a partir da pasta unicash/:

    java -jar plantuml.jar -tsvg -charset UTF-8 docs/assets/diagramas/casos-de-uso.puml
    python scripts/ajustar_rotulo_ator.py

O script é idempotente: se o ajuste já estiver presente, não altera o arquivo.
A máscara é calculada a partir da posição, do tamanho da fonte e do
comprimento do texto do próprio SVG, sem coordenadas absolutas fixas.

Testes, a partir de unicash/:

    python -m unittest discover -s scripts/tests -v
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ARQUIVO = (
    Path(__file__).resolve().parent.parent
    / "docs"
    / "assets"
    / "diagramas"
    / "casos-de-uso.svg"
)

GRUPO_ATOR = re.compile(
    r'<g class="entity" data-qualified-name="U".*?</g>',
    re.S,
)
TEXTO_ATOR = re.compile(
    r'<text x="(?P<x>[\d.]+)" y="(?P<y>[\d.]+)"'
    r'(?P<atributos>[^>]*)>Usuário</text>',
)
FONTE = re.compile(r'font-size="(?P<fonte>[\d.]+)"')
COMPRIMENTO = re.compile(r'textLength="(?P<comprimento>[\d.]+)"')
AJUSTE = 'data-ajuste="rotulo-ator"'


def ajustar_svg(svg: str) -> str | None:
    """Devolve o SVG ajustado ou None se a máscara já estiver presente."""
    if AJUSTE in svg:
        return None

    grupo = GRUPO_ATOR.search(svg)
    if grupo is None:
        raise ValueError("grupo do ator não encontrado no SVG")

    texto = TEXTO_ATOR.search(grupo.group(0))
    if texto is None:
        raise ValueError("rótulo do ator não encontrado no SVG")

    x = float(texto.group("x"))
    y = float(texto.group("y"))
    atributos = texto.group("atributos")

    encontrada = FONTE.search(atributos)
    fonte = float(encontrada.group("fonte")) if encontrada else 13.0

    encontrado = COMPRIMENTO.search(atributos)
    comprimento = (
        float(encontrado.group("comprimento"))
        if encontrado
        else len("Usuário") * fonte * 0.55
    )

    margem_x = max(3.0, fonte * 0.3)
    margem_base = max(4.0, fonte * 0.4)
    raio = max(1.0, fonte * 0.15)
    mascara = (
        f'<rect {AJUSTE} x="{x - margem_x:.3f}" y="{y - fonte:.3f}" '
        f'width="{comprimento + 2 * margem_x:.3f}" '
        f'height="{fonte + margem_base:.3f}" rx="{raio:.3f}" fill="#FFFFFF"/>'
    )

    novo_grupo = grupo.group(0).replace(
        texto.group(0),
        mascara + texto.group(0),
        1,
    )
    svg = svg.replace(grupo.group(0), "", 1)
    return svg.replace("</svg>", novo_grupo + "\n</svg>", 1)


def ajustar(arquivo: Path) -> bool:
    """Aplica a máscara ao arquivo. Retorna False se o ajuste já existia."""
    svg = arquivo.read_text(encoding="utf-8")
    novo = ajustar_svg(svg)
    if novo is None:
        return False
    arquivo.write_text(novo, encoding="utf-8")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "arquivo",
        nargs="?",
        type=Path,
        default=ARQUIVO,
        help="SVG a ajustar (padrão: docs/assets/diagramas/casos-de-uso.svg)",
    )
    args = parser.parse_args()

    try:
        ajustado = ajustar(args.arquivo)
    except (OSError, ValueError) as exc:
        print(f"Erro: {exc}", file=sys.stderr)
        return 1

    if ajustado:
        print(f"Rótulo do ator ajustado em {args.arquivo}")
    else:
        print(f"O ajuste já existe em {args.arquivo}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
