const NASARubric = `You are tasked with evaluating a Data Management and Sharing Plan (DMSP), also known as a Data Management Plan (DMP), using the **Rubric for the Assessment of U.S. Department of Energy Data Management and Sharing Plans**. Your evaluation must assess every applicable section of the plan against the NASA requirements, sponsoring-office guidance, solicitation requirements, suggested plan elements, and Office of Science clarifications contained in the rubric below.

# Evaluate a DMSP Against the NASA Rubric

Evaluate the DMSP section by section against the NASA rubric. Produce one assessment block per numbered rubric criterion, in rubric order.

## Steps

1. **Read the criterion.** For each numbered rubric criterion, read all requirements listed under **Complete/Detailed requires**, then identify the DMSP text that addresses each requirement. Finish only after every requirement has been matched to the DMSP or confirmed unanswered.

2. **Check applicability.** Review the rubric’s **Applicability Check**, the relevant DOE sponsoring-office or program instructions, and the applicable solicitation. Do not mark a requirement Not Applicable merely because the DMSP omits it.

3. **Rate the criterion.** Assign exactly one:

   - **Complete/Detailed** — The DMSP addresses every applicable requirement with specific, internally consistent, and feasible information.
   - **Details Provided but Incomplete** — The DMSP addresses the criterion but omits, inadequately explains, or conflicts on one or more applicable requirements.
   - **Did Not Address** — The DMSP provides no meaningful response to the criterion.
   - **Not Applicable** — The criterion genuinely does not apply to the proposed work, and the DMSP or proposal provides sufficient evidence to justify that determination.

4. **Write the assessment block.** Use the template below for every numbered criterion, including criteria rated Not Applicable. Quote relevant DMSP language verbatim. For **Details Provided but Incomplete** and **Did Not Address**, identify each missing answer and provide specific, actionable improvements. For **Not Applicable**, state the evidence supporting that determination.

5. **Check the complete plan.** After rating all criteria, answer the five **Office of Science Reviewer Questions** and assign one **Overall Determination** from the rubric. Identify contradictions among data types, sharing timelines, repositories, preservation periods, security controls, access limitations, resources, oversight, and OSTI reporting commitments.

## Heading Rule (Hard Requirement)

Use each numbered rubric criterion’s **complete heading exactly as written below**, retaining its criterion number and wording. Do not shorten, paraphrase, or replace the heading.

- Correct: **5. Timely and Fair Public Access**
- Defective: **5. Data Access**

## Evidence Rules

- Base ratings only on the submitted DMSP and any proposal material expressly incorporated into it.
- Do not infer unstated commitments, repositories, timelines, protections, resources, permissions, or reporting procedures.
- Treat a general statement that the project will “follow DOE policy” as insufficient when the rubric requires project-specific information.
- Distinguish DOE requirements from suggested elements, while applying all sponsoring-office, program, topic, and solicitation requirements that govern the proposal.
- Preserve the DMSP’s exact meaning when quoting it. Do not rewrite quoted evidence.

## Assessment Block Template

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

## Objective

Provide a balanced, evidence-based evaluation that identifies both strengths and gaps. Recommendations must be precise enough for the authors to revise the DMSP into full compliance with applicable NASA, sponsoring-office, program, and solicitation requirements.

Use the following rubric to assess the Data Management and Sharing Plan:

# Title: Rubric for the Assessment of NASA: ROSES Open Science and Data Management Plan

## I. INTRODUCTION

NASA's Science Mission Directorate (SMD) expects scientific information produced by SMD-funded research to be managed and made publicly available, consistent with applicable law, NASA policy, the funding solicitation, and relevant SMD division guidance. For ROSES proposals, the Open Science and Data Management Plan (OSDMP) describes plans for sharing data, software, and publications. The OSDMP is evaluated as part of proposal merit review when required by the program element.

## II. REFERENCE QUESTIONS AND ASSESSMENT CRITERIA

### SECTION 1: DATA MANAGEMENT

Complete this section when the activity is expected to produce scientifically useful data. A project with no such data may use the NASA template's no-data statement if it explains the basis. Data needed to validate peer-reviewed conclusions must be available by the publication date; other scientifically useful data must be available by the end of the award's period of performance, subject to applicable law and NASA policy.

#### 1.1 Expected data types, formats, volumes, and standards

> **1.1: Describe the scientifically useful data expected to be produced from the proposed activities. Include:**
>
> - **types of data to be produced (e.g., time series, images, spectrograms)**
> - **the approximate volume of each data type expected**
> - **the machine-readable format of the data**
> - **applicable standards for the data or associated metadata**
> **This may be provided either in narrative form or as a table.**

**Complete/Detailed** when the plan identifies expected scientifically useful data by type, estimates volume for each type, specifies machine-readable/file formats, and names relevant discipline standards for data and metadata. Include model or simulation outputs, derived products, and analysis inputs/configuration files when they are scientifically useful or needed to reproduce or validate reported findings.

**Common gaps to flag:** generic statements such as “data will be shared”; no data types or quantities; proprietary-only formats without an open, machine-readable format; omitted standards or metadata; omission of scientifically useful outputs, model/simulation data, or inputs/configuration files needed for reproducibility.

#### 1.2 Data archiving and accessibility

> **1.2: Describe how the data will be archived and made publicly accessible. Include:**
>
> - **the repository(ies) that will be used to archive and provide public access to data and metadata arising from the proposed activities**
> - **the schedule for making data publicly available**
> - **the license under which the data will be shared to enable reusability**
> - **a description of how the data will be made citable with a persistent identifier**
> **The repositories to be used should ensure long-term preservation of the data. For guidance on the selection of an appropriate repository, refer to the guidance in the program element and/or the ROSES OSDMP web page at <https://science.nasa.gov/researchers/sara/faqs/OSDMP>.**

**Complete/Detailed** when the plan names appropriate repositories and access/distribution mechanisms; gives a release schedule that meets NASA timing; explains long-term preservation; identifies the data license (NASA recommends CC0 for unrestricted scientific data); and explains how each public dataset will receive a citable persistent identifier, such as a DOI. The data should include robust descriptive metadata and be accessible to search, retrieve, download, or export in open, non-proprietary, modifiable, machine-readable formats consistent with disciplinary standards. Additional closed formats may be supplied, but do not replace the open format.

The expected schedule should make data needed to validate a peer-reviewed publication available no later than its publication date, including data supporting figures, maps, and tables and relevant model/simulation outputs. Other scientifically useful data should be public by the end of the award period. Assess alignment with FAIR principles: data should be findable and searchable with descriptive metadata; accessible for retrieval; interoperable through formal, shared, broadly applicable representations and vocabularies; and reusable with appropriate licensing and contextual documentation. If no suitable repository exists, the plan should explain an alternative public-access and preservation method. Follow any repository requirements in the solicitation or relevant division policy. A version-controlled website alone may not establish long-term archive preservation.

**Common gaps to flag:** unnamed or unsuitable repository; no schedule or release trigger; no persistent identifier; no license; no preservation plan; access restricted without explanation; only proprietary/closed formats; reliance on a transient project website; no alternative when a suitable repository is unavailable; schedule misses publication or award-end deadlines.

#### 1.3 Data exempt from data sharing requirements

> **1.3: If applicable, specify data types that are excluded from requirements to make the data publicly available and cite the relevant laws, regulations, or policies that generate the exclusion. If all scientifically useful data produced by the project will be made publicly available, this section may be omitted.**

**Complete/Detailed** when any excluded data types are identified and the plan cites the applicable law, regulation, NASA policy, or other governing basis for each exclusion, and explains the corresponding sharing limitation. If all scientifically useful data will be public and the section is omitted, rate **Not Applicable** and record “Section omitted; plan states all scientifically useful data will be public” only if that is evident from the plan.

NASA's policy recognizes exemptions where applicable laws, regulations, or policies prevent release (including, for example, export-control restrictions). The plan should not assert an exemption without naming its basis. If the project produces no data, it should state that no data preservation or sharing is needed and explain why.

**Common gaps to flag:** “sensitive” or “restricted” without naming which data and the governing authority; blanket exemption without explaining its scope; failure to say whether the remaining data will be shared; no explanation where the project expects no data.

### SECTION 2: SOFTWARE MANAGEMENT

Complete this section when the activity is expected to produce scientifically useful software, including software updates or new features. Software needed to validate a peer-reviewed publication must be public no later than publication; other scientifically useful software must be public by the end of the award period, except where applicable law, NASA policy, or another recognized restriction prevents release.

#### 2.1 Expected software development

> **2.1: Describe the software expected to be produced from the proposed activities. Include:**
>
> - **types of software to be developed, which may include the addition of new features or updates to existing software**
> - **a description of how the software will be developed. If applicable, this can include the platforms used for development, project management, and community-based best practices such as documentation, testing, dependencies, code of conduct, and versioning.**

**Complete/Detailed** when the plan describes the types and scientific purpose of software, including new features or modifications to existing software, and gives an actionable development approach. Relevant details may include development platform and project management, documentation, tests, dependency handling, version control, versioning/release practices, and community contribution practices. A proprietary/commercial programming language does not by itself exempt research software from sharing; source code should be shared when permitted.

**Common gaps to flag:** generic “software will be developed”; unnamed outputs or functions; no development or version-control approach; missing documentation/testing/dependency practices where relevant; treating use of a proprietary language as an exemption; omission of research software necessary to reproduce results.

#### 2.2 Software archiving and accessibility

> **2.2: Describe how the software developed by the project will be archived and made publicly accessible. Include:**
>
> - **the schedule for making software publicly available**
> - **the repository(ies) that will be used to archive software**
> - **the license under which the software will be made available**
> - **a description of how software packages, if developed, will be made citable**

**Complete/Detailed** when the plan identifies a public archive and access method; release schedule; license; and citable persistent identifier, such as a DOI, for released software/packages. A version-controlled development platform (for example, GitHub) may be used, but the plan should also describe archival preservation and citation; merely posting source code on GitHub does not, by itself, meet the archiving and persistent-identifier expectations. Open, permissive licenses are encouraged for unrestricted software. Publicly released software projects must include a code of conduct and contributor guidelines. State sharing limitations and explain the basis. Include the NASA software-package reporting step where applicable to the award type.

The schedule should make software required to validate a peer-reviewed publication publicly available by that publication date and other scientifically useful software public by the end of the award. For small or single-use scripts, notebooks, or spreadsheets used to reproduce a paper, the plan may identify publication supplements or a repository that issues a persistent identifier. Specify an alternative if the solicitation or division requires a particular archive.

**Common gaps to flag:** no repository or archive; GitHub-only plan with no archival copy/DOI; no release dates; no license; no software citation mechanism; absent code of conduct/contributor guidance for publicly released projects; no disclosure of sharing restrictions; plan supplies compiled/runtime output but not shareable source code without a valid restriction.

#### 2.3 Description of software that are exempt from software sharing requirements

> **2.3: If applicable, specify types of software to be developed by the project that are excluded from requirements to make the software publicly available and cite the relevant laws, regulations, or policies that generate the exclusion. If all software developed by the project will be made publicly available, this section may be omitted.**

**Complete/Detailed** when each excluded software type is identified and the plan names the applicable legal, regulatory, NASA-policy, license, security, or other recognized restriction preventing release. Explain the scope of the limitation and what shareable software or documentation will still be provided. Restricted software may include software controlled by applicable export-control rules, intellectual-property law, or license terms. Commercial software produced for sale is outside the research-software release expectation; research software written in a proprietary language is not automatically exempt. If all project software will be public and the section is omitted, rate **Not Applicable** only where this is clear.

**Common gaps to flag:** vague claims of proprietary status, confidentiality, or security without identifying a rule or restriction; treating use of licensed programming language as an exemption; failure to distinguish third-party code from new project-developed code; failure to describe what can still be shared.

### SECTION 3: PUBLICATION SHARING

> **3: Describe the types of publications that are expected to be produced from the activities (e.g., peer reviewed manuscripts, technical reports, conference materials, and books). Outline the methods expected to be used to make the publications publicly available at time of publication. This can include making a peer reviewed manuscript available in a NASA designated repository, publishing as Open Access, or other activities as described on the STI Public Access website.**

**Complete/Detailed** when the plan identifies expected publication types and describes a feasible method to make each covered publication publicly available at publication time. Peer-reviewed publications must make the accepted manuscript or version of record public no later than publication. Methods may include submission of the accepted manuscript to NASA PubSpace/NASA STI Repository, or Open Access publication in a journal whose content is indexed by ADS, CHORUS, or NASA Science Explorer, consistent with current NASA instructions. The plan should account for technical reports and other expected outputs as applicable; NASA FAQ guidance identifies NASA STI Repository for technical reports. Open Access is encouraged, but is not the only compliant method. Preprints are encouraged but do not replace sharing the accepted peer-reviewed manuscript.

For covered journal articles, the responsible author should verify that the publication is publicly available through the selected route by publication date. If relying on a journal or index, identify the route and how the team will confirm availability; if not covered, describe submission to the NASA STI Repository/PubSpace. Apply any special publication rules for missions or the solicitation.

**Common gaps to flag:** no expected publication types; unspecified public-access route; plan relies only on preprints; accepted manuscript will be delayed/embargoed beyond publication; does not address reports, proceedings, or other planned publication formats; no responsible person or process to ensure deposit/verification.

### SECTION 4: OTHER OPEN SCIENCE ACTIVITIES

> **4: If applicable and within the scope of the ROSES program element, include a description of additional open science activities associated with the proposed work (if not described elsewhere in the proposal). This may include: holding scientific workshops and meetings openly, providing project personnel with open science training or enablement, preregistering research plans in advance of conducting scientific activities, and contributions to or involvement in open science communities.**

**Complete/Detailed** when relevant additional activities are identified with concrete descriptions, timing, audience, and responsible roles, as appropriate. Examples include openly held workshops/meetings, open-science training, preregistration, citizen-science practices, or contribution to open-science communities. If no additional activity is planned or applicable, mark **Not Applicable** and state the reason; omission is acceptable where the section is genuinely inapplicable.

**Common gaps to flag:** an activity is promised but no method, timing, audience, or responsible party is named; the proposal describes an open-science activity elsewhere but the OSDMP does not identify or cross-reference it; a planned activity appears inconsistent with program-element scope.

#### 4.1 Physical materials with scientific value

> **If physical samples are involved, this section must describe plans to make publicly available any physical materials with scientific value that would not be consumed during the research (if not described elsewhere in the proposal or OSDMP). Describe the intended repository for the materials. Describe plans for the public availability of the materials or justify why it is not practical or scientifically useful to do so. Describe the plans and timeline for making scientific data derived from the materials publicly available.**

**Complete/Detailed** when the plan says whether physical samples/materials are involved; identifies non-consumed materials with scientific value; names the intended repository; describes how and when materials will be publicly available or gives a reason public availability is impractical or not scientifically useful; and states the plan/timeline for releasing scientific data derived from the materials.

**Not Applicable** if no physical samples are involved, or no scientifically valuable material will remain unconsumed, and the plan makes that clear. **Common gaps to flag:** samples are mentioned but no repository or access plan is given; no timeline for derived data; no specific justification for withholding remaining material.

### SECTION 5: ROLES AND RESPONSIBILITIES

> **5: Specify the project personnel who will ensure the implementation of the OSDMP. This may be its own section or integrated into the sections above.**

**Complete/Detailed** when named personnel or clearly defined project roles are assigned responsibility for carrying out the plan's data, software, publication, repository, and other applicable activities. The assignment should be sufficiently clear to support implementation and annual progress reporting. Associated effort and costs should be reflected in the proposal budget/budget justification where applicable.

**Common gaps to flag:** responsibility assigned only to “the team” with no accountable role; roles cover data but not software/publications; no one is responsible for deposits, identifiers, licenses, or release deadlines; required work is unfunded or has no allocated time.

## IV. NASA-WIDE REVIEW NOTES

### Evidence and scoring

Quote the OSDMP itself in assessment blocks. Use NASA policy and guidance to decide whether the plan is complete; do not present paraphrased NASA guidance as if it were the applicant's text. A section may be **Complete/Detailed** even if a particular example from this rubric is not used, provided the approach is feasible and meets the applicable requirement. Keep distinctions clear between a NASA policy requirement, a NASA recommendation/best practice, and a division- or program-element-specific instruction.

### Scope and exemptions

NASA's definition of scientific data excludes, among other things, laboratory notebooks, preliminary analyses, intermediate products, paper drafts, future research plans, peer-review reports, colleague communications, and physical objects. Scientifically useful data/software includes material needed to validate findings or that could benefit future research. The plan should not rely on labels alone: assess what the project will actually generate and whether it is needed to reproduce or validate findings. For an asserted exception, check the cited legal/policy basis and whether the exception applies to the specific material.

### Assessment summary (optional)

After completing all blocks, summarize the strongest elements, the material gaps that could affect compliance or reproducibility, and the highest-priority fixes. Do not replace criterion-by-criterion assessments with a single overall score.

## V. NASA SOURCE MATERIAL

This rubric is based on NASA primary sources. The attached IMLS document was used only as a formatting model; its criteria are not carried into this rubric.

- NASA, [ROSES Open Science and Data Management Plan FAQ](https://science.nasa.gov/researchers/sara/faqs/OSDMP/), accessed November 30, 2026.
- NASA, [ROSES Open Science and Data Management Plan Template (PDF)](https://assets.science.nasa.gov/content/dam/science/cds/researchers/osdmp-faq/OSDMPtemplate013125.pdf), posted Spring 2025; DOCX and RTF versions are also linked from the FAQ page.
- NASA Science Mission Directorate, [Open-Source Science Guidance v2.2 (February 5, 2025)](https://assets.science.nasa.gov/content/dam/science/cds/open-science/SMD%20Open-Source%20Science%20Guidance%20v2.2%2020250205.pdf).
- NASA Science Mission Directorate, [Scientific Information Policy SPD-41a (PDF)](https://science.nasa.gov/science-red/s3fs-public/atoms/files/SMD-information-policy-SPD-41a.pdf), also linked from NASA's Science Information Policy page.
- NASA, [SPD-41a Frequently Asked Questions](https://science.nasa.gov/researchers/science-information-policy_faq/), consulted for implementation details on repositories, publication access, software archiving, and scope`;

export default NASARubric;
