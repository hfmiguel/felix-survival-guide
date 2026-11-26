# BD local · Félix Survival Guide

Base de conhecimento em JSON, para uso offline, fora do artefacto.

## Ficheiros

- `fontes.json`: registo de todas as fontes usadas, com URL, licença e data de acesso. Toda a entrada noutro ficheiro tem de apontar para uma fonte aqui.
- `plantas.json`: fichas de plantas (botânica). Nunca contém informação de comestibilidade ou toxicidade sem fonte validada.
- `evidencias.json`: afirmações de primeiros socorros e sobrevivência, cada uma com a fonte e o nível de evidência.

## Regras

1. Sem fonte, não entra. Cada registo tem `fontes` com IDs de `fontes.json`.
2. Campo `estado`: `verificado` (lido na fonte), `por_verificar` (vindo de memória ou de resumo parcial) ou `rejeitado`.
3. Comestibilidade e toxicidade ficam em `"comestivel": "nao_verificado"` até haver fonte oficial ou de toxicologia validada.
4. Imagens só entram com licença verificada por imagem, indicada no campo `creditos`.
5. Os dados do Trefle são CC BY 4.0, mas cada registo com fonte externa mantém a licença dessa fonte.
6. Nenhum registo substitui o 112 ou orientação médica.
