"""Testes do ajuste de pintura do rótulo do ator no SVG de casos de uso."""

from __future__ import annotations

import hashlib
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import ajustar_rotulo_ator as ajuste  # noqa: E402


def criar_svg(com_ator: bool = True, com_rotulo: bool = True) -> str:
    """SVG mínimo com 16 UCs, 16 associações e o grupo do ator."""
    ator = ""
    if com_ator:
        rotulo = (
            '<text x="22.792" y="566.694" fill="#000" font-size="13" '
            'textLength="44.795" font-family="Arial">Usuário</text>'
            if com_rotulo
            else ""
        )
        ator = (
            '<g class="entity" data-qualified-name="U" id="ent0001">'
            '<ellipse cx="45.19" cy="503" rx="8" ry="8" fill="#FFF"/>'
            '<path d="M45.19,511 L45.19,538"/>'
            f"{rotulo}</g>"
        )

    entidades = "".join(
        f'<g class="entity" data-qualified-name="Sistema UniCash.UC{i:02d}" '
        f'id="ent{i + 1:04d}"><ellipse cx="200" cy="{i * 30}" rx="70" ry="20"/>'
        f"<text>UC{i:02d}</text></g>"
        for i in range(1, 17)
    )
    associacoes = "".join(
        f'<g class="link" data-entity-1="ent0001" data-entity-2="ent{i + 1:04d}" '
        f'data-link-type="association"><path d="M0,0 L1,1"/></g>'
        for i in range(1, 17)
    )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="347" height="1263">'
        f"{ator}{associacoes}{entidades}</svg>"
    )


class TestAjusteSvg(unittest.TestCase):
    def test_svg_valido_apos_processamento(self) -> None:
        novo = ajuste.ajustar_svg(criar_svg())
        self.assertIsNotNone(novo)
        ET.fromstring(novo)

    def test_preserva_16_entidades_e_16_associacoes(self) -> None:
        novo = ajuste.ajustar_svg(criar_svg())
        self.assertIsNotNone(novo)
        self.assertEqual(novo.count('data-qualified-name="Sistema UniCash.UC'), 16)
        self.assertEqual(novo.count('data-link-type="association"'), 16)
        self.assertIn(">Usuário</text>", novo)

    def test_mascara_unica(self) -> None:
        novo = ajuste.ajustar_svg(criar_svg())
        self.assertIsNotNone(novo)
        self.assertEqual(novo.count('data-ajuste="rotulo-ator"'), 1)

    def test_idempotencia_e_ausencia_de_duplicacao(self) -> None:
        with tempfile.TemporaryDirectory() as pasta:
            arquivo = Path(pasta) / "casos.svg"
            arquivo.write_text(criar_svg(), encoding="utf-8")

            self.assertTrue(ajuste.ajustar(arquivo))
            primeiro = arquivo.read_bytes()
            self.assertEqual(primeiro.count(b'data-ajuste="rotulo-ator"'), 1)

            self.assertFalse(ajuste.ajustar(arquivo))
            self.assertEqual(arquivo.read_bytes(), primeiro)
            self.assertEqual(primeiro.count(b'data-ajuste="rotulo-ator"'), 1)

    def test_grupo_do_ator_ausente(self) -> None:
        with self.assertRaises(ValueError):
            ajuste.ajustar_svg(criar_svg(com_ator=False))

    def test_rotulo_do_ator_ausente(self) -> None:
        with self.assertRaises(ValueError):
            ajuste.ajustar_svg(criar_svg(com_rotulo=False))

    def test_determinismo(self) -> None:
        svg = criar_svg()
        primeiro = ajuste.ajustar_svg(svg)
        segundo = ajuste.ajustar_svg(svg)
        self.assertIsNotNone(primeiro)
        self.assertEqual(hashlib.sha256(primeiro.encode()).hexdigest(),
                         hashlib.sha256(segundo.encode()).hexdigest())

    def test_mascara_relativa_ao_texto(self) -> None:
        novo = ajuste.ajustar_svg(criar_svg())
        self.assertIsNotNone(novo)
        raiz = ET.fromstring(novo)
        ns = "{http://www.w3.org/2000/svg}"
        mascara = raiz.find(f".//{ns}rect[@data-ajuste='rotulo-ator']")
        texto = next(
            (elemento for elemento in raiz.iter(f"{ns}text") if elemento.text == "Usuário"),
            None,
        )
        self.assertIsNotNone(mascara)
        self.assertIsNotNone(texto)
        assert mascara is not None and texto is not None
        x_texto = float(texto.get("x", "0"))
        y_texto = float(texto.get("y", "0"))
        largura_texto = float(texto.get("textLength", "0"))
        fonte = float(texto.get("font-size", "0"))
        self.assertLess(float(mascara.get("x", "0")), x_texto)
        self.assertLess(float(mascara.get("y", "0")), y_texto)
        self.assertGreater(float(mascara.get("width", "0")), largura_texto)
        self.assertGreater(float(mascara.get("height", "0")), fonte)

    def test_svg_versionado_esta_ajustado(self) -> None:
        raiz = Path(__file__).resolve().parents[2]
        svg = (raiz / "docs/assets/diagramas/casos-de-uso.svg").read_text(
            encoding="utf-8"
        )
        ET.fromstring(svg)
        self.assertEqual(svg.count('data-qualified-name="Sistema UniCash.UC'), 16)
        self.assertEqual(svg.count('data-link-type="association"'), 16)
        self.assertEqual(svg.count('data-ajuste="rotulo-ator"'), 1)
        self.assertIsNone(ajuste.ajustar_svg(svg))


if __name__ == "__main__":
    unittest.main()
