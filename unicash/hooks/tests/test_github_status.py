"""Testes do módulo github_status (rodar em unicash/: python3 -m unittest discover -s hooks/tests -v)."""

import io
import json
import os
import sys
import unittest
import urllib.error
from unittest.mock import patch
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import github_status  # noqa: E402
from github_status import carregar, coletar, derivar_status, quadro_html, resumo, slug_status  # noqa: E402

REPO = "mdsreq-fga-unb/REQ-2026.2-T02-UniCash"
URL_PUBLICADA = "https://exemplo.invalid/consulta/dados/github.json"
FIXTURE = json.loads((Path(__file__).parent / "fixtures" / "graphql_issues.json").read_text(encoding="utf-8"))
PUBLICADO_OK = {"coletado_em": "2026-11-13T10:00:00-03:00", "fonte": "api",
                "casos": {"UC01": {"status": "Planejado", "issue": {"numero": 28}, "prs": []}}}


class TestDerivarStatus(unittest.TestCase):
    def pr(self, **k):
        return {"estado": "OPEN", "base": "develop", "na_main": False, **k}

    def test_sem_issue(self):
        self.assertEqual(derivar_status({"issue": None, "prs": []}), "Sem issue")

    def test_none_e_nao_informado(self):
        self.assertEqual(derivar_status(None), "Não informado")

    def test_issue_sem_pr(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": []}), "Planejado")

    def test_pr_aberto(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": [self.pr()]}), "Em desenvolvimento")

    def test_pr_fechado_sem_merge_nao_conta(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": [self.pr(estado="CLOSED")]}), "Planejado")

    def test_merge_na_develop(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": [self.pr(estado="MERGED")]}),
                         "Implementado na develop")

    def test_merge_presente_na_main(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": [self.pr(estado="MERGED", na_main=True)]}),
                         "Publicado na main")

    def test_merge_direto_na_main(self):
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": [self.pr(estado="MERGED", base="main")]}),
                         "Publicado na main")

    def test_vale_o_pr_mais_avancado(self):
        prs = [self.pr(), self.pr(estado="MERGED"), self.pr(estado="CLOSED")]
        self.assertEqual(derivar_status({"issue": {"numero": 1}, "prs": prs}), "Implementado na develop")


def comparacao(status):
    """Substitui _get_json: devolve o resultado da API de comparação."""
    return lambda url, token, timeout: {"status": status}


class TestColetar(unittest.TestCase):
    def coleta(self, status_comparacao="ahead", codigos=("UC01",)):
        with patch.object(github_status, "_post_graphql", return_value=FIXTURE), \
             patch.object(github_status, "_get_json", side_effect=comparacao(status_comparacao)):
            return coletar(REPO, "token-falso", list(codigos))

    def test_coletar_monta_caso_uc01(self):
        dados = self.coleta()
        self.assertEqual(dados["fonte"], "api")
        caso = dados["casos"]["UC01"]
        self.assertEqual(caso["issue"]["numero"], 28)
        self.assertEqual([pr["numero"] for pr in caso["prs"]], [48])
        pr = caso["prs"][0]
        self.assertEqual((pr["base"], pr["estado"], pr["na_main"], pr["ci"]), ("develop", "MERGED", False, "SUCCESS"))
        self.assertEqual(caso["status"], "Implementado na develop")

    def test_coletar_na_main_quando_behind(self):
        self.assertEqual(self.coleta("behind")["casos"]["UC01"]["status"], "Publicado na main")

    def test_coletar_duplicata_usa_menor_numero(self):
        self.assertEqual(self.coleta()["casos"]["UC01"]["issue"]["numero"], 28)

    def test_coletar_ignora_codigo_fora_do_site(self):
        self.assertNotIn("UC99", self.coleta()["casos"])

    def test_coletar_uc_sem_issue(self):
        caso = self.coleta(codigos=("UC01", "UC10"))["casos"]["UC10"]
        self.assertEqual(caso, {"status": "Sem issue", "issue": None, "prs": []})

    def test_coletar_uc_sem_pr_planejado(self):
        self.assertEqual(self.coleta(codigos=("UC02",))["casos"]["UC02"]["status"], "Planejado")


class TestCarregar(unittest.TestCase):
    def test_carregar_sem_token_usa_publicado(self):
        with patch.dict(os.environ, {}, clear=True), \
             patch.object(github_status, "_post_graphql") as api, \
             patch.object(github_status, "_get_json", return_value=PUBLICADO_OK):
            dados = carregar(REPO, ["UC01"], URL_PUBLICADA)
        self.assertEqual(dados["fonte"], "publicado")
        self.assertEqual(dados["casos"]["UC01"]["issue"]["numero"], 28)
        api.assert_not_called()

    def test_carregar_api_falha_usa_publicado(self):
        with patch.dict(os.environ, {"GITHUB_TOKEN": "x"}, clear=True), \
             patch.object(github_status, "_post_graphql", side_effect=urllib.error.URLError("fora do ar")), \
             patch.object(github_status, "_get_json", return_value=PUBLICADO_OK):
            self.assertEqual(carregar(REPO, ["UC01"], URL_PUBLICADA)["fonte"], "publicado")

    def test_carregar_tudo_falha(self):
        erro = urllib.error.URLError("fora do ar")
        with patch.dict(os.environ, {"GH_TOKEN": "x"}, clear=True), \
             patch.object(github_status, "_post_graphql", side_effect=erro), \
             patch.object(github_status, "_get_json", side_effect=erro):
            self.assertEqual(carregar(REPO, ["UC01"], URL_PUBLICADA),
                             {"coletado_em": None, "fonte": "indisponivel", "casos": {}})

    def test_carregar_publicado_malformado(self):
        with patch.dict(os.environ, {}, clear=True), \
             patch.object(github_status, "_get_json", return_value={"x": 1}):
            self.assertEqual(carregar(REPO, ["UC01"], URL_PUBLICADA)["fonte"], "indisponivel")


class TestQuadro(unittest.TestCase):
    """Card do caso de uso: selo de status, uma frase principal e poucas evidências."""

    def dados_api(self):
        with patch.object(github_status, "_post_graphql", return_value=FIXTURE), \
             patch.object(github_status, "_get_json", side_effect=comparacao("ahead")):
            return coletar(REPO, "token-falso", ["UC01", "UC02", "UC10"])

    def test_slug_status(self):
        self.assertEqual(slug_status("Não informado"), "nao-informado")
        self.assertEqual(slug_status("Implementado na develop"), "implementado-na-develop")
        self.assertEqual(slug_status("Publicado na main"), "publicado-na-main")

    def test_card_hierarquia_implementado(self):
        html = quadro_html("UC01", self.dados_api())
        self.assertIn('class="uc-card uc-card--implementado-na-develop"', html)
        self.assertIn('class="uc-card__selo catalogo-status catalogo-status-implementado-na-develop"', html)
        self.assertIn('<p class="uc-card__titulo">Integrado na develop em 09/11/2026</p>', html)
        self.assertIn('href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48"', html)
        self.assertIn('href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28"', html)
        self.assertIn('uc-card__ci uc-card__ci--ok', html)
        self.assertIn("Natan8643", html)
        self.assertIn('class="uc-card__rodape"', html)

    def test_card_planejado(self):
        html = quadro_html("UC02", self.dados_api())
        self.assertIn('<p class="uc-card__titulo">Sem PR de implementação identificado</p>', html)
        self.assertNotIn("uc-card__ci", html)

    def test_card_sem_issue(self):
        html = quadro_html("UC10", self.dados_api())
        self.assertIn("uc-card--sem-issue", html)
        self.assertIn('<p class="uc-card__titulo">Nenhuma issue criada no GitHub</p>', html)

    def test_card_em_desenvolvimento(self):
        dados = self.dados_api()
        dados["casos"]["UC01"]["prs"][0]["estado"] = "OPEN"
        dados["casos"]["UC01"]["status"] = "Em desenvolvimento"
        self.assertIn('<p class="uc-card__titulo">Em revisão no PR #48</p>', quadro_html("UC01", dados))

    def test_card_publicado(self):
        dados = self.dados_api()
        dados["casos"]["UC01"]["prs"][0]["na_main"] = True
        dados["casos"]["UC01"]["status"] = "Publicado na main"
        self.assertIn('<p class="uc-card__titulo">Presente na main (merge original em 09/11/2026)</p>', quadro_html("UC01", dados))

    def test_card_distingue_integracao_de_aceite(self):
        html = quadro_html("UC01", self.dados_api())
        self.assertIn("Status de integração técnica", html)
        self.assertIn("homologação ou aceite da cliente", html)

    def test_card_ci_falhou(self):
        dados = self.dados_api()
        dados["casos"]["UC01"]["prs"][0]["ci"] = "FAILURE"
        self.assertIn("uc-card__ci--falha", quadro_html("UC01", dados))

    def test_card_um_pr_sem_detalhes(self):
        self.assertNotIn("<details", quadro_html("UC01", self.dados_api()))

    def test_card_varios_prs_em_detalhes(self):
        dados = self.dados_api()
        extra = {**dados["casos"]["UC01"]["prs"][0], "numero": 60, "estado": "CLOSED",
                 "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/60"}
        dados["casos"]["UC01"]["prs"].append(extra)
        html = quadro_html("UC01", dados)
        self.assertIn("<details", html)
        self.assertIn("Todos os PRs (2)", html)
        self.assertIn("pull/60", html)

    def test_card_indisponivel(self):
        html = quadro_html("UC01", {"coletado_em": None, "fonte": "indisponivel", "casos": {}})
        self.assertIn("uc-card--nao-informado", html)
        self.assertIn('<p class="uc-card__titulo">Dados do GitHub indisponíveis neste build</p>', html)

    def test_card_data_da_coleta(self):
        html = quadro_html("UC01", {**PUBLICADO_OK, "fonte": "publicado"})
        self.assertIn("13/11/2026 10:00", html)

    def test_card_escapa_html(self):
        dados = self.dados_api()
        dados["casos"]["UC01"]["prs"][0]["titulo"] = "<script>x</script>"
        dados["casos"]["UC01"]["prs"].append({**dados["casos"]["UC01"]["prs"][0], "numero": 61})
        html = quadro_html("UC01", dados)
        self.assertIn("&lt;script&gt;", html)
        self.assertNotIn("<script>", html)

    def test_card_sem_linha_em_branco(self):
        self.assertNotIn("\n\n", quadro_html("UC01", self.dados_api()))


class TestResumo(unittest.TestCase):
    """Resumo curto para o catálogo: a mesma frase do card e o link da evidência principal."""

    def dados_api(self):
        with patch.object(github_status, "_post_graphql", return_value=FIXTURE), \
             patch.object(github_status, "_get_json", side_effect=comparacao("ahead")):
            return coletar(REPO, "token-falso", ["UC01", "UC02"])

    def test_resumo_com_pr(self):
        self.assertEqual(resumo("UC01", self.dados_api()), {
            "frase": "Integrado na develop em 09/11/2026 (evidência técnica, sem comprovação de aceite)",
            "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48",
            "rotulo": "PR #48"})

    def test_resumo_sem_pr_aponta_issue(self):
        self.assertEqual(resumo("UC02", self.dados_api()), {
            "frase": "Sem PR de implementação identificado",
            "url": "https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29",
            "rotulo": "Issue #29"})

    def test_resumo_indisponivel(self):
        self.assertEqual(resumo("UC01", {"coletado_em": None, "fonte": "indisponivel", "casos": {}}),
                         {"frase": "Dados do GitHub indisponíveis neste build", "url": None, "rotulo": None})


class TestCorrecoesDaRevisao(unittest.TestCase):
    def test_pr_integrado_na_docs_nao_conta(self):
        caso = {"issue": {"numero": 1}, "prs": [{"estado": "MERGED", "base": "docs", "na_main": False}]}
        self.assertEqual(derivar_status(caso), "Planejado")

    def test_fuso_fixo_sem_tzdata(self):
        from datetime import timedelta
        self.assertEqual(github_status.FUSO.utcoffset(None), timedelta(hours=-3))

    def test_graphql_aceita_dados_parciais_com_erros(self):
        resposta = io.BytesIO(json.dumps({"data": {"ok": 1}, "errors": [{"message": "FORBIDDEN"}]}).encode())
        with patch("urllib.request.urlopen", return_value=resposta):
            self.assertEqual(github_status._post_graphql("t", "q", {}, 1)["data"], {"ok": 1})

    def test_graphql_sem_dados_lanca(self):
        resposta = io.BytesIO(json.dumps({"data": None, "errors": [{"message": "ruim"}]}).encode())
        with patch("urllib.request.urlopen", return_value=resposta):
            with self.assertRaises(RuntimeError):
                github_status._post_graphql("t", "q", {}, 1)

    def test_publicado_parcial_nao_quebra(self):
        publicado = {"coletado_em": "ontem", "casos": {
            "UC01": {"issue": {"numero": 28}, "prs": []},
            "UC02": "texto",
            "UC03": {"status": None, "issue": None, "prs": []},
            "UC04": {"status": "Planejado", "issue": "x", "prs": [{"numero": 9}]},
            "UC05": {"status": "Planejado", "issue": {"numero": 32, "url": "https://github.com/a/b/issues/32",
                                                      "estado": "OPEN", "responsaveis": []}, "prs": []}}}
        with patch.dict(os.environ, {}, clear=True), \
             patch.object(github_status, "_get_json", return_value=publicado):
            dados = carregar(REPO, ["UC01", "UC02", "UC03", "UC04", "UC05"], URL_PUBLICADA)
        self.assertEqual(list(dados["casos"]), ["UC05"])
        self.assertIsNone(dados["coletado_em"])
        for cod in ["UC01", "UC02", "UC03", "UC04", "UC05"]:
            quadro_html(cod, dados)




class TestEscopoPR(unittest.TestCase):

    def test_pr58_nao_comprova_uc04_ou_uc05(self):
        pr = {
            "numero": 58,
            "titulo": "feat(uc06): gerenciar categorias",
            "branch": "feat/uc06-gerenciar-categorias",
            "base": "develop",
        }
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC04"))
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC05"))
        self.assertTrue(github_status._pr_pertence_ao_uc(pr, "UC06"))

    def test_pr55_identificado_pela_branch(self):
        pr = {
            "titulo": "feat(despesas): implementa gerenciamento de despesas",
            "branch": "UC02-Gerenciar-despesas",
            "base": "develop",
        }
        self.assertTrue(github_status._pr_pertence_ao_uc(pr, "UC02"))

    def test_pr_sem_escopo_explicito(self):
        pr = {"titulo": "Ajustes gerais", "base": "develop"}
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC04"))

    def test_pr_documental_nao_conta(self):
        pr = {"titulo": "docs: UC06", "base": "docs"}
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC06"))

    def test_pr_com_escopo_ambiguo(self):
        pr = {
            "titulo": "Integracao UC02 e UC06",
            "base": "develop",
        }
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC02"))
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC06"))

    def test_cache_remove_evidencia_incorreta(self):
        pr = {
            "numero": 58,
            "titulo": "feat(uc06): gerenciar categorias",
            "url": "https://github.com/exemplo/pull/58",
            "estado": "MERGED",
            "base": "develop",
        }
        publicado = {
            "coletado_em": "2026-11-29T10:00:00-03:00",
            "casos": {
                "UC04": {
                    "status": github_status.IMPLEMENTADO,
                    "issue": {"numero": 31},
                    "prs": [pr],
                }
            },
        }
        dados = github_status._normalizar_publicado(
            publicado, ["UC04"]
        )
        caso = dados["casos"]["UC04"]
        self.assertEqual(caso["prs"], [])
        self.assertEqual(caso["status"], github_status.PLANEJADO)


    def test_pr119_prioriza_uc08_do_titulo(self):
        pr = {
            "titulo": "feat(uc08): gerenciar saldo inicial",
            "branch": "feat/uc08-saldo-inicial-uc10",
            "base": "develop",
        }
        self.assertTrue(github_status._pr_pertence_ao_uc(pr, "UC08"))
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC10"))

    def test_pr73_prioriza_escopo_explicito(self):
        pr = {
            "titulo": "feat(uc02): integrar despesas e categorias",
            "branch": "integracao/uc02-uc06",
            "base": "develop",
        }
        self.assertTrue(github_status._pr_pertence_ao_uc(pr, "UC02"))
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC06"))

    def test_documentacao_na_develop_nao_comprova_implementacao(self):
        pr = {
            "titulo": "docs(uc02): atualiza evidencias",
            "base": "develop",
        }
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC02"))

    def test_pr_exclusivo_de_testes_nao_comprova_implementacao(self):
        pr = {
            "titulo": "test(e2e): testes do UC13",
            "base": "develop",
        }
        self.assertFalse(github_status._pr_pertence_ao_uc(pr, "UC13"))

if __name__ == "__main__":
    unittest.main()
