# Phase 2 research brief (v2 — supersedes research/pilot/AGENT_BRIEF.md where they differ)

Read in this order:
1. `/Users/indiaclarke/Thesis-Sayari/Sayari_Extension_Build_Prompt_v2_2026-12-02.md`, sections 1–4.
2. `/Users/indiaclarke/Desktop/Thesis-Sayari/research/pilot/AGENT_BRIEF.md`, for the output schemas.
3. `/Users/indiaclarke/Desktop/Thesis-Sayari/research/RESEARCH_LOG.md`, entries S003–S007.

Look at one finished pilot folder (e.g. `research/pilot/atlantic-grupa/`) to see the expected quality and format.

## Changes after the pilot (binding)
1. **Purpose.** The thesis is finished. Do not recompute or correct thesis figures. Use thesis amounts exactly as given (US$m 2024). The question is: **what does Sayari (plus primary documents) show that the thesis could not see?** Look for the surprising, specific, defensible finding. If something in the thesis looks off, note it in `data_questions.md` and move on.
2. **Grade A is allowed** when the primary document itself is retrieved from its official publisher (stock-exchange filing such as KAP/ZSE/WSE/BMV, KRS or Companies House extract, lender disclosure page, annual report, court/regulator decision), found directly or via Tavily (`tavily_search`, then `tavily_extract` to read it). Append two columns to EVERY evidence CSV: `source_url,retrieved_date`. Aim to make the key hop of each headline-worthy finding grade A.
3. **No Sayari IDs in research CSVs or notes.** Write every Sayari entity ID ONLY to `research/private/ids/<slug>.csv` (header `entity_key,sayari_entity_id,name`). In all other files use your `entity_key` and leave `sayari_entity_id` / `record_id` columns empty. In call_log `query_or_entity`, write the entity_key or name, never the ID.
4. **Private individuals are never named** in any file outside `research/private/` (count them instead: PRIVATE_PERSON_n). A PEP may be named only with office + dates. No personal ID numbers, addresses or DOBs outside private.
5. **Trade (S005):** name filters are unreliable. Prefer `traverse_network(entity_id, relationships=["ships_to"] or ["receives_from"])` or `get_upstream_supply_chain` from the matched entity ID. Free-text-only trade matches are grade C.
6. **Ownership vs label:** record controlling-equity parents AND keep the thesis parent label.
7. **Writing .md files:** if the Write tool refuses, use a Bash heredoc. Never run git.
8. **Budget:** about 35 Sayari calls per group (Tier A) unless told otherwise. Use facets first for broad names. Log every call.

## Additional output files (when your task includes these modules)
atlas_entities.csv — M2 (entity counts, not market share)
  group,entity_key,name,country_iso3,entity_kind(manufacturing/holding/distribution/other/unknown),relation_to_group(subsidiary/jv/associate),pct,as_of_date,match_confidence,evidence_grade,source_url,retrieved_date,notes
atlas_links.csv — M2
  group,child_key,parent_key,relation,pct,as_of_date,evidence_grade,source_url,retrieved_date,notes
brands.csv — M2 brand → legal trademark owner
  group,brand,trademark_owner_name,owner_country,registry(e.g. IMPI MARCIA),filing_or_reg_year,owner_in_group(Y/N/unclear),match_confidence,evidence_grade,source_url,retrieved_date,notes
channel_records.csv — M9/M10 (never sum across amount_type)
  record_id_local,group,recipient_entity,public_body,public_body_country,channel(dfi_other/eca/sovereign_fund/public_pension/subsidy/tax_incentive/procurement/state_equity),amount,currency,amount_type(loan_commitment/equity_investment/guarantee/holding_market_value/ownership_pct_only/subsidy_award/tax_incentive_value/procurement_obligation/export_credit/no_amount_disclosed),price_basis,date,source_url,retrieved_date,evidence_grade,match_confidence,notes
litigant_links.csv — M5 (same header as research/pilot/coca-cola-system-m5m6m7/litigant_links.csv)

## Funded universe for linkage tests
Funded borrowers and parents: `inputs/thesis/deals.json` (rows with tier1 true; `company`, `parent`, `year`, `t1`) and `inputs/thesis/firms.json` (82 parents).
