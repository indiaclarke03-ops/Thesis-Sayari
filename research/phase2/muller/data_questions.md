# Data questions: Müller Group

1. **Borrower for EIB-20170053.** The EIB page does not name the promoter. EWS names Molkerei Alois Mueller GmbH & Co. KG and UTM GmbH & Co. KG as borrowers for EIB-20240746 only. Is the same borrower assumed for 2017?
2. **Thesis iso3 DEU vs project scope.** EIB-20240746 includes RDI in Poland. Thesis country DEU left unchanged.
3. **The KGaA's 89.9% / 10.1% record.** Validatis shows Molkerei Alois Müller 89.9% and TM Dairy Finance S.à r.l. (LUX) 10.1% as shareholders of the KGaA. The same percentages also appear on "linked_to" LLK Property GmbH, so the direction of the relationship is uncertain. A Handelsregister shareholder list would settle it.
4. **IFR Capital PLC (Cyprus).** The predecessor Luxembourg S.e.c.s. held 63.49% (Infocredit). What it was (financing vehicle? bakery investment?) is not established. Should it be reported at all, given it closed in 2016?
5. **Swiss residence of the BO.** The German BO record carries a Swiss address. Public pages should say only "beneficial owner recorded with a Swiss address (BO register)". Please confirm that this is acceptable under rule 6.
6. **Regulatory-action flag.** `owner_of_regulatory_action_entity` sits on the S.e.c.s., but the flagged subsidiary was not found. It needs one more traverse if wanted.
7. **Top-30.** The thesis H1 top-30 list is not in inputs/, so on_global_top30 was set to N. Please confirm.
