import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import rastreabilidade as r


class TestRastreabilidade(unittest.TestCase):

    def test_url_externa_preservada(self):
        url = "https://github.com/org/repo/issues/86"
        self.assertEqual(
            r.relativo(url, "consulta/rf/RF68.md"),
            url
        )

    def test_link_interno(self):
        self.assertEqual(
            r.relativo(
                "casos_de_uso.md",
                "consulta/rf/RF68.md"
            ),
            "../../casos_de_uso.md"
        )

    def test_intervalo_rf(self):
        self.assertEqual(
            r.codigos("RF03 a RF05"),
            ["RF03", "RF04", "RF05"]
        )

    def test_intervalo_sem_duplicatas(self):
        self.assertEqual(
            r.codigos("RF03 a RF05 e RF04"),
            ["RF03", "RF04", "RF05"]
        )

    def test_dependencias_funcionais(self):
        principal, relacionado = r.dependencias_funcionais_uc(
            "**Funcionais:** RF01. Relacionados: RF03 a RF05."
        )
        self.assertEqual(principal, ["RF01"])
        self.assertEqual(relacionado, ["RF03", "RF04", "RF05"])


if __name__ == "__main__":
    unittest.main()
