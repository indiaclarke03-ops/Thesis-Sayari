# Pilot research brief (shared by all pilot agents)

Read first: `~/Thesis-Sayari/Sayari_Extension_Build_Prompt_v2_2026-12-02.md` sections 1 (hard rules), 2 (evidence standard), 3 (modules M1, M3–M8). Those rules are binding. Key points restated:

- Work ONLY inside `~/Desktop/Thesis-Sayari/`. Never touch `~/Desktop/Thesis/`. Never run git commands (the lead commits).
- Load ALL Sayari tool definitions with ToolSearch before the first Sayari call.
- Raw material (IDs, record IDs, full officer lists, addresses) goes ONLY in `research/private/pilot/<slug>/raw.md`. Transcribe faithfully the fields you used, per call.
- Non-private CSVs under `research/pilot/<slug>/` may contain Sayari entity IDs and record IDs ONLY in columns named `sayari_entity_id` / `record_id` (the public build strips them while PUBLISH_SAYARI_DETAIL=false). They must NEVER contain names of private individuals (count them instead), addresses, dates of birth, ID or tax numbers. A PEP may be named only with office + dates.
- Match confidence: high / medium / low (section 2). Evidence grade: A (primary record retrieved with get_record) / B (Sayari relationship without retrieved record, or reputable secondary) / C. Retrieve `get_record` for the key hops of each ownership path and any headline-worthy link, so they can be grade A.
- Language: "record shows", never "reveals/exposes"; "flagged by [source] for [category]"; "trade records show shipments of [product] from [supplier], [period]". A link is not wrongdoing. "Not found in the sources searched" ≠ "none".
- Before interpreting any risk flag, call `lookup_risk_factors(ids=[...])` and record the definition.
- Coca-Cola bottlers are franchisees, not subsidiaries: record actual equity and keep "system" as a label.
- If a thesis input conflicts with Sayari, do not change either: write it into `research/pilot/<slug>/data_questions.md`.
- Budget: aim for ≤ 60 Sayari calls. Log EVERY call (Sayari and Tavily) as a row in `call_log.csv`.

## Files to write in research/pilot/<slug>/  (CSV, UTF-8, header row exactly as below)

call_log.csv
  timestamp,module,tool,query_or_entity,result_count,notes

entities.csv  — every legal entity matched (borrowers, holding cos, parents, subsidiaries you use)
  entity_key,name,country_iso3,entity_role,sayari_entity_id,match_confidence,match_basis,thesis_deal_ids,is_operator_or_holding,notes
  (entity_role: borrower / intermediate_holding / ultimate_parent / subsidiary / litigant / supplier / buyer / public_body; is_operator_or_holding: operator / holding / unknown)

ownership_paths.csv  — M1, one row per hop
  path_id,deal_id,hop,child_key,parent_key,parent_type,pct,as_of_date,jurisdiction_of_parent,offshore_holding_jurisdiction(Y/N),source_type,record_id,evidence_grade,match_confidence,notes
  (parent_type: company / person_private / person_pep / state_body / fund / unknown. NEVER name a private person: parent_key = "PRIVATE_PERSON_n".)

disclosure_retrace.csv  — M1, one row per thesis deal for this group
  deal_id,lender,borrower_as_disclosed,borrower_type(operator/holding),retraced_ultimate_parent,thesis_parent,same_as_thesis(Y/N/partial),on_global_top30(Y/N),offshore_hop(Y/N),offshore_jurisdictions,confidence,evidence_grade,notes

state_links.csv  — M3
  link_id,public_body,public_body_country,body_type(ministry/sovereign_fund/state_holding/public_pension/soe/municipal/other),target_key,relation(owns/owned_by/soe_flag),pct,as_of_date,two_hands_test_note,record_id,evidence_grade,match_confidence,notes

pep_links.csv  — M4 (private people counted only)
  link_id,entity_key,pep_name_if_public_office,office,office_dates,role_at_firm,role_dates,food_policy_relevant(Y/N),revolving_door(Y/N),which_first,record_id,evidence_grade,match_confidence,private_individuals_count_note

flags.csv  — M8 and any risk flags met elsewhere
  flag_id,entity_key,flag_id_sayari,flag_category,flag_definition_quoted,flag_date,source,group_level(Y/N),evidence_grade,notes

upstream.csv  — M6
  row_id,buyer_entity_key,supplier_name_or_key,supplier_country,hs_code,product,period_from,period_to,shipment_count,supplier_risk_flags,coverage_note,evidence_grade,notes

downstream.csv  — M7
  row_id,shipper_entity_key,buyer_name_or_key,arrival_country,hs_code,product,period_from,period_to,shipment_count,arrival_country_has_binding_upf_reg(Y/N/unknown),coverage_note,evidence_grade,notes

summary.md — what was done; coverage (which registries showed shareholders/%); new vs thesis; the 3–5 strongest findings each with grade+confidence; caveats; Sayari calls used per module; which modules were strong/weak for this group.

Write `n/a` files (header only) for modules that yield nothing, and say "searched, not found in the sources searched" in summary.md.
