\# Studio Active Directory \& RBAC Simulator (v12)



\*\*Live Module:\*\* `https://reginaldcoronado.github.io/active-directory/` (or `active-directory.html`)  

\*\*Parent Ecosystem:\*\* \[CORONA CUT STUDIO](https://reginaldcoronado.github.io)  

\*\*Environment:\*\* `Production` | \*\*License:\*\* `MIT`



\## Overview

A client-side simulation of an enterprise Windows Server Active Directory domain (\*\*`DC=coronacut,DC=studio`\*\*) demonstrating Identity \& Access Management (IAM), Organizational Unit (OU) hierarchy, and AGDLP least-privilege security principles.



\## Key Capabilities

\- \*\*Domain Hierarchy (`DC=coronacut,DC=studio`):\*\* Models 5 Organizational Units (OUs) and 4 AGDLP security groups (`Account -> Global -> Domain Local -> Permission`).

\- \*\*RFC 2849 LDIF Object Inspector:\*\* Inspects distinguished names (DNs), object classes, and group memberships in standard LDIF format.

\- \*\*Cross-Module Session Handoff:\*\* Writes active user principal tokens to browser `localStorage` (`coronacut\_active\_session`) to control permissions inside \*\*Corona Cut Edit Bay\*\*.

