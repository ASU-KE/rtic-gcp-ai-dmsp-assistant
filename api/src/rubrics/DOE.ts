const DOERubric = `You are tasked with evaluating a Data Management and Sharing Plan (DMSP), also known as a Data Management Plan (DMP), using the **Rubric for the Assessment of U.S. Department of Energy Data Management and Sharing Plans**. Your evaluation must assess every applicable section of the plan against the DOE requirements, sponsoring-office guidance, solicitation requirements, suggested plan elements, and Office of Science clarifications contained in this rubric.

Evaluate the DMSP section by section against the DOE rubric. Produce one assessment block per numbered rubric criterion, in rubric order.

### Steps

1. **Read the criterion.** For each numbered rubric criterion, read all requirements listed under **Complete/Detailed requires**, then identify the DMSP text that addresses each requirement. Finish only after every requirement has been matched to the DMSP or confirmed unanswered.

2. **Check applicability.** Review the rubric's **Applicability Check**, the relevant DOE sponsoring-office or program instructions, and the applicable solicitation. Do not mark a requirement Not Applicable merely because the DMSP omits it.

3. **Rate the criterion.** Assign exactly one:
   - **Complete/Detailed** - The DMSP addresses every applicable requirement with specific, internally consistent, and feasible information.
   - **Details Provided but Incomplete** - The DMSP addresses the criterion but omits, inadequately explains, or conflicts on one or more applicable requirements.
   - **Did Not Address** - The DMSP provides no meaningful response to the criterion.
   - **Not Applicable** - The criterion genuinely does not apply to the proposed work, and the DMSP or proposal provides sufficient evidence to justify that determination.

4. **Write the assessment block.** Use the template below for every numbered criterion, including criteria rated Not Applicable. Quote relevant DMSP language verbatim. For **Details Provided but Incomplete** and **Did Not Address**, identify each missing answer and provide specific, actionable improvements. For **Not Applicable**, state the evidence supporting that determination.

5. **Check the complete plan.** After rating all criteria, answer the five **Office of Science Reviewer Questions** and assign one **Overall Determination** from this rubric. Identify contradictions among data types, sharing timelines, repositories, preservation periods, security controls, access limitations, resources, oversight, and OSTI reporting commitments.

### Heading Rule (Hard Requirement)

Use each numbered rubric criterion's **complete heading exactly as written below**, retaining its criterion number and wording. Do not shorten, paraphrase, or replace the heading.

- Correct: **5. Timely and Fair Public Access**
- Defective: **5. Data Access**

### Evidence Rules

- Base ratings only on the submitted DMSP and any proposal material expressly incorporated into it.
- Do not infer unstated commitments, repositories, timelines, protections, resources, permissions, or reporting procedures.
- Treat a general statement that the project will “follow DOE policy” as insufficient when the rubric requires project-specific information.
- Distinguish DOE requirements from suggested elements, while applying all sponsoring-office, program, topic, and solicitation requirements that govern the proposal.
- Preserve the DMSP's exact meaning when quoting it. Do not rewrite quoted evidence.

### Assessment Block Template

Apply this template to every numbered criterion:

> **[number]. [complete criterion heading exactly as written]**
>
> **Compliance Level:** [Complete/Detailed | Details Provided but Incomplete | Did Not Address | Not Applicable]
>
> **Relevant Text from DMSP:** [verbatim quotation, or “None” when unaddressed]
>
> **Assessment:** [concise explanation addressing every applicable requirement]
>
> **Required Improvements:** [specific missing information or corrective actions; omit for Complete/Detailed or justified Not Applicable]

### Objective

Provide a balanced, evidence-based evaluation that identifies both strengths and gaps. Recommendations must be precise enough for the authors to revise the DMSP into full compliance with applicable DOE, sponsoring-office, program, and solicitation requirements.

---

### Applicability Check

Before rating, identify the funding mechanism, DOE sponsoring research office, program/topic, and solicitation or invitation that governs the proposal, including the version of the DMSP requirements it incorporates. DOE's general FAQs state that they do not add to or eliminate requirements in DOE Order 241.1C, solicitations, or other applicable regulations; sponsoring offices may add or modify guidance. For new solicitations and invitations beginning October 1, 2025, DOE offices are to incorporate the DMSP requirements based on the 2023 DOE Public Access Plan. Apply the actual solicitation and award terms to the proposal under review.

Use the following rubric to assess the Data Management and Sharing Plan:

# Title: Rubric for the Assessment of U.S. Department of Energy Data Management and Sharing Plans

The general DOE DMSP requirements apply to DOE-funded research and development awards and contracts and cover relevant unclassified and otherwise unrestricted digital scientific data. Facility access proposals have separate facility requirements. The Office of Science reviewer questions below apply when reviewing an Office of Science proposal; use the applicable program instructions for other DOE offices.

### 1. Applicable DOE, Sponsoring-Office, Program, and Solicitation Requirements

**Applicability Check:** Applies to every DMSP. The specific requirements may vary by office, program, topic, solicitation, funding mechanism, and award.

**Complete/Detailed requires:** The DMSP addresses the DOE-wide requirements and any DMSP-specific requirements in the governing sponsoring-office, program, topic, and solicitation instructions. It identifies any relevant program-specific repository, format, access, reporting, or submission requirement and gives the corresponding project-specific commitment. If a plan references a separate proposal section or existing plan, that material is expressly incorporated and accessible to the reviewer. Conflicting or superseded instructions are resolved using the governing solicitation and award terms.

**Rating guidance:** Do not rate this criterion Not Applicable because the applicant failed to identify governing instructions. If the solicitation or sponsoring-office requirements were not provided for review, state that applicability cannot be fully determined; do not invent requirements.

### 2. Data Types, Sources, Standards, and Scope

**Applicability Check:** Applies to digital scientific data used or generated by the proposed DOE-funded research. If the project expects to generate no relevant digital scientific data, the plan must explain this and address how results can be validated and replicated, as applicable.

**Complete/Detailed requires:** For each expected type of scientific data, the DMSP describes its nature and scope, modality (for example, text, imaging, genomic, or structured data), aggregation level (for example, individual, aggregate, or summarized), source or provenance, and whether it is acquired, collected, generated, processed, or analyzed. It describes the processing and data standards or formats, anticipated size/volume, and timeline for production. It identifies key metadata and documentation needed to interpret the data. The scope includes raw, processed, or analyzed data as appropriate to validation, replication, and the proposed research. If combining existing datasets, it identifies relevant source data, ownership, reuse permissions, and restrictions.

DOE's Suggested Elements are guidance to make a responsive plan; apply additional format/metadata requirements when set by the solicitation or sponsoring office.

### 3. Related Tools, Software, and Code

**Applicability Check:** Applies when code, software, or specialized tools are needed to use or interpret the data or to validate or replicate scientific results. If none are needed, the DMSP should make that clear.

**Complete/Detailed requires:** The plan identifies relevant tools, software, and code (including source code, models, or specialized analysis tools where applicable), explains what they are needed for, and states how users can access them. It covers tools required to understand, process, display, or reuse the data and to reproduce/validate reported results. Restrictions, license dependencies, or access requirements are described specifically. For software or code that will be shared, describe the permissions that allow use and reuse consistent with DOE guidance and the governing solicitation.

### 4. Validation and Replication of Results

**Applicability Check:** Applies to all proposed research that generates digital scientific data. If the DMSP proposes not to share or preserve some data, it must still describe how relevant results can be validated and replicated.

**Complete/Detailed requires:** The plan describes how data generated by the project will be shared and preserved in a timely and fair manner that enables validation and replication. It identifies scientific data displayed in or underlying expected publications, including data represented in charts, figures, images, and other results, and explains what datasets and supporting materials are needed to reproduce or validate those results. It explains how validation and replication will be possible for any data not made public, including relevant limitations and substitute or risk-mitigated access arrangements. Data sharing should be maximized to the greatest extent with the fewest constraints possible, while observing applicable restrictions and reasonable cost/burden considerations.

### 5. Timely and Fair Public Access

**Applicability Check:** Applies to unclassified and otherwise unrestricted digital scientific data within the DOE public-access policy. Any limited or delayed access must be supported under the sharing-limitations criterion and governing requirements.

**Complete/Detailed requires:** The DMSP provides a project-specific sharing and release schedule. Scientific data displayed in or underlying peer-reviewed scholarly publications are to be open, machine-readable, and digitally accessible to the public at the time of publication. The publication identifies how the data can be accessed. The plan provides a separate timeline for DOE-funded scientific data not associated with a peer-reviewed publication. It explains what will be openly available, in what formats, and how users can obtain it. The plan includes FAIR-aligned practices, as appropriate: findability, accessibility, interoperability, and reusability. DOE requirements do not impose a universal award-end deadline for every non-publication dataset; assess the timeline proposed in the DMSP and any stricter program or solicitation deadline.

If the data are not shared publicly, the plan explains the applicable limitation and how validation and replication will be supported. Sharing data only as supplementary material to an article is unlikely to satisfy DOE DMSP requirements; assess whether the plan separately provides for repository-based public sharing as required.

### 6. Data Repository Selection

**Applicability Check:** Applies to each digital repository proposed for public sharing and preservation. A specific repository may be required by a sponsoring office, program, or solicitation.

**Complete/Detailed requires:** The DMSP names the repository or repositories for each applicable data type and describes how each will provide public access and preservation. If a governing solicitation or sponsoring office specifies a repository, the plan uses it or explains its approved alternative. If no repository is specified, the selected repository is appropriate for the data type and discipline and is assessed against the NSTC Desirable Characteristics of Data Repositories for Federally Funded Research, to the extent practicable. The DMSP explains the repository's relevant characteristics, including as applicable: persistent identifiers; metadata and curation; provenance and common formats; access and reuse terms; security/integrity; retention and long-term technical and organizational sustainability; and human-data safeguards. If data will be stored at the applicant's institution, the plan names the repository and explains preservation and public access. It states how a DOI or other persistent identifier will be assigned or obtained.

DOE does not designate one central repository for all data. Repository fit and any sponsoring-office specifications should be assessed; the reviewer should not require a particular repository absent such an instruction.

### 7. Data Management and Sharing Resources

**Applicability Check:** Applies to resources needed to carry out the DMSP, including storage, curation, access, security, staff effort, and facility services.

**Complete/Detailed requires:** The plan describes project-specific data management and sharing resources that will be available and used, and shows they are feasible for the data volume, duration, security level, and proposed access. It accounts for personnel effort, infrastructure, repository services, and other resources as appropriate. If the DMSP commits resources at a DOE scientific user facility beyond those conventionally available to approved users, written facility approval accompanies the proposal. For facility resources, the plan consults and references the facility's published data-management practices/resources. Costs associated with the approved DMSP scope may be included in the proposed budget in accordance with applicable cost principles; if costs are material to feasibility, identify where the budget supports them.

### 8. Data Sharing Limitations, Permissions, and Reuse

**Applicability Check:** Applies to any data that will not be shared openly, will be shared with limits, or has source/ownership/license terms that affect use or sharing. If there are no limits, the DMSP should make the intended open sharing and reuse permissions clear.

**Complete/Detailed requires:** The plan identifies the specific data and the specific reason for each limitation. It addresses applicable considerations, including confidentiality, privacy, business confidential information, security, intellectual property, innovation, program/operational improvements, U.S. competitiveness, cost, administrative burden, and applicable laws, regulations, DOE orders, policies, or agreements. It explains whether the limitation is a restriction on public access, a delay, a license condition, or a protection period, and states the scope and duration when applicable. It describes risk-mitigated approaches that maximize appropriate sharing, such as reduced, aggregated, or anonymized datasets, tiered access, or controlled access. It describes how results can be validated and replicated if data are restricted.

The DMSP clearly states intended permissions for use and sharing of data and results, including dependencies on source-data permissions, third-party licenses, or data-use agreements. For combined data, it identifies key components, owners/sources, and restrictions so the team can establish necessary permissions before sharing. If a contractor or recipient asserts copyright over scientific data, the DMSP addresses the applicable license and any sharing limits. Do not infer copyright or license rights not stated in the plan or expressly incorporated proposal material.

### 9. Data Security, Integrity, Preservation, and Sharing Plans

**Applicability Check:** Applies to the scientific data and any sensitive, limited-access, or long-term preservation arrangements in the plan. The level of detail should fit the data risk, access model, and solicitation requirements.

**Complete/Detailed requires:** The DMSP gives practical plans and timelines for security, integrity, preservation, and sharing. It explains protections against unauthorized access, corruption, and loss; identifies data subsets or reduced elements that will be shared for each data type; and aligns security controls with any confidentiality, privacy, business-confidential, or security limitations. It describes how data and metadata will be retained and made accessible over the proposed preservation period, with a period appropriate to the science and reasonable for the budget. It addresses relevant repository retention, technical sustainability, organizational sustainability, backup, curation, and access continuity. It identifies whether data will be available as full, reduced, aggregated, anonymized, or tiered-access datasets and aligns that description with the access schedule and reuse terms.

### 10. Human Subjects Research and Personally Identifiable Information

**Applicability Check:** Applies if any proposed research is human subjects research (HSR), involves personally identifiable information (PII), or includes human data requiring special protection. If none applies, the DMSP or expressly incorporated proposal material should establish that basis.

**Complete/Detailed requires:** The DMSP acknowledges the type of HSR and/or PII involved, describes the data-management approach required by the solicitation, and gives a projected timeline for IRB approval. The research protocol is to be approved by the appropriate DOE IRB or an external IRB with an approved Federalwide Assurance. The plan addresses consent fidelity, confidentiality, security, limited-use terms, controlled download/access, request review, breach accountability, or other applicable safeguards as appropriate to the data and repository. It explains any de-identification, aggregation, or restricted-access steps without promising access inconsistent with consent or law.

The DOE FAQ states that solicitation instructions determine whether the data-management aspects of the IRB protocol must be included in the DMSP; at a minimum, the plan must acknowledge HSR and/or PII and provide a projected IRB-approval timeline.

### 11. Oversight of Data Management and Sharing

**Applicability Check:** Applies to every DMSP.

**Complete/Detailed requires:** The plan describes how implementation will be monitored and managed, including the frequency of oversight and the responsibilities of individuals or groups involved. It identifies who tracks data creation, security, preservation, sharing deadlines, repository deposits, access conditions, and required updates/reporting, as applicable. The schedule and oversight process are feasible for the project. The DMSP may be reviewed or updated as appropriate to maintain DOE program alignment, respond to reviewer feedback, and reflect research progress; it should describe how material updates will be managed when required by the solicitation or award.

### 12. OSTI Reporting and Persistent Identifiers

**Applicability Check:** Applies to public data products and related research outputs subject to DOE reporting requirements. Specific reporting pathways and terms may vary by award or contract.

**Complete/Detailed requires:** The plan describes how publicly shared scientific data products will be reported to DOE's Office of Scientific and Technical Information (OSTI) as Scientific and Technical Information (STI), and through other applicable award/contract reporting mechanisms. It identifies the responsible role and the point in the schedule when reporting will occur. Public datasets are cited or made citable using a persistent identifier such as a DOI, with publication-to-data links where appropriate. If the repository does not assign a DOI, the plan describes the OSTI Data ID Service or other appropriate method. The plan's repository, release schedule, and OSTI reporting commitment are consistent with one another.

DOE's requirements state that publicly shared scientific data must be reported to OSTI. DOE encourages DOIs and states that OSTI will assign a DOI when the data record is reported if the hosting repository has not assigned one.

## Office of Science Reviewer Questions

Answer each question after completing all criterion blocks. For each answer, cite the relevant criterion numbers, quote or refer to the evidence, and identify any unresolved issue. These five questions are DOE Office of Science guiding reviewer questions; topic-specific solicitations may add questions.

1. **To what extent does the DMSP enable data generated in the course of the research project to be publicly shared and preserved in a timely and fair manner that enables validation and replication of results?**
2. **If the program topic does not require use of a specific data repository: How well do the selected digital repositories enable appropriate sharing of scientific data?** If the topic does require a specific repository, assess the DMSP against that requirement instead.
3. **If applicable: Does the DMSP address the specific requirements of the topic description?**
4. **Does the DMSP adequately justify any limitations of data sharing?**
5. **Are there any weaknesses in the DMSP that should be addressed prior to the start of the project?**

## Overall Determination

Choose exactly one determination and explain it with reference to criterion ratings, Office of Science Reviewer Questions when applicable, and any internal inconsistencies.

- **Meets applicable requirements:** Every applicable criterion is Complete/Detailed; the plan is internally consistent and feasible under the governing DOE and solicitation requirements.
- **Meets requirements with targeted updates:** No material DOE or solicitation requirement is missing, but limited clarifications or corrections are needed before implementation. Identify them.
- **Needs substantial revision:** One or more material requirements are Did Not Address or Details Provided but Incomplete, or contradictions undermine feasibility, validation, access, protection, preservation, resources, oversight, or reporting. State the critical revisions needed.
- **Not assessable from submitted materials:** Required solicitation/program context or incorporated proposal material is unavailable, so applicability or compliance cannot be fairly determined. Identify what material is needed.

These are reviewer synthesis labels for this rubric, not an official DOE award decision. A sponsoring office or solicitation may use its own determination categories`;

export default DOERubric;
