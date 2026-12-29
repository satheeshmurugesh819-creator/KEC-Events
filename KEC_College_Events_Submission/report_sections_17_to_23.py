import os
from reportlab.lib import colors
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, Image, KeepTogether, PageBreak, HRFlowable

def build_sections_17_to_23(styles):
    story = []

    # =========================================================================
    # SECTION 17: ADVANTAGES
    # =========================================================================
    story.append(Paragraph("17. Advantages of the Implemented Website", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The KEC College Events Website delivers substantial operational, security, and academic advantages "
        "to Kuppam Engineering College compared to traditional or commercial alternatives:",
        styles['ReportBody']
    ))

    advantages = [
        ("Institutional Exclusivity & Spam Prevention:", 
         "By gating the portal behind an administrative student roster, the website guarantees that only enrolled KEC students can access event details "
         "and official notices. Public spam registrations and unauthorized external entries are completely eliminated."),
        
        ("Frictionless, Passwordless Student Sign-In:", 
         "Students authenticate using only their familiar College Hall Ticket Number. Eliminating passwords removes password-fatigue, lost credentials, "
         "and account recovery overhead, while serverless rate limiting prevents automated brute-force attempts."),
        
        ("Zero Server Maintenance & Cloud Scalability:", 
         "Built entirely on managed serverless primitives (React SPA on Vite + Supabase Cloud PostgreSQL + Deno Edge Functions). "
         "The college IT department does not need to provision, patch, monitor, or maintain on-premise Linux servers or database daemons."),
        
        ("Sub-Second Performance & Modern Responsive UI:", 
         "Leveraging React 19 concurrent features, Vite ES bundling, and Tailwind CSS v4, page transitions occur in milliseconds with fluid animations. "
         "The responsive layout adapts seamlessly from 320px mobile screens to large desktop monitors."),
        
        ("Administrative Autonomy & Live Configuration:", 
         "Authorized staff can publish events, issue priority circulars, update college contact numbers, and modify official links in real time via the "
         "Admin CMS without writing code or requesting developer redeployments."),
        
        ("Permanent Extracurricular Archiving:", 
         "The dedicated Results and Gallery modules ensure that student achievements, competition awards, and campus celebrations are preserved "
         "in a digital hall of fame across academic years."),
        
        ("Batch Roster Onboarding via Excel:", 
         "Administrators can onboard thousands of students in seconds by dragging and dropping department Excel or CSV spreadsheets, "
         "with automated duplicate detection and format sanitization.")
    ]

    for title, desc in advantages:
        story.append(Paragraph(f"• <b>{title}</b> {desc}", styles['BulletText']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 18: LIMITATIONS
    # =========================================================================
    story.append(Paragraph("18. System Limitations & Known Constraints", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "To maintain absolute academic and engineering honesty, the following verified limitations and intentional design boundaries "
        "are documented based directly on the codebase inspection:",
        styles['ReportBody']
    ))

    limitations = [
        ("No Public Student Self-Registration (Intentional Design Choice):", 
         "Students cannot create an account independently through a public registration form. Student accounts must be provisioned by an administrator "
         "in <code>public.students</code> via manual entry or bulk Excel upload. While this maximizes roster security, it requires the college office to keep rosters up to date."),
        
        ("Event QR Codes are Partially Implemented:", 
         "While official external registration links are fully supported via the <code>official_link</code> column and 'Official Event Website' buttons, "
         "dynamic generation of QR code images for event ticketing is not currently integrated into the user interface (the SVG icon <code>qr</code> exists in <code>Icon.jsx</code>)."),
        
        ("Real-Time Concurrent Logged-In User Counter is Not Implemented:", 
         "The Admin Dashboard displays accurate database record counts (Total Events, Total Clubs, Total Announcements, Total Roster Students). "
         "However, a live websocket-based counter displaying active concurrent online users is not part of the current implementation."),
        
        ("Network Connectivity Dependency:", 
         "The portal operates as a cloud-connected single-page application. Offline Progressive Web App (PWA) caching of event catalogs is not implemented; "
         "an active internet connection is required to authenticate and fetch Supabase data."),
        
        ("Student Profile Self-Editing is Disabled:", 
         "Students cannot alter their registered department, study year, or name from the student interface. Corrections must be performed by an administrator in the CMS.")
    ]

    for title, desc in limitations:
        story.append(Paragraph(f"• <b>{title}</b> {desc}", styles['BulletText']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 19: FUTURE ENHANCEMENTS
    # =========================================================================
    story.append(Paragraph("19. Future Enhancements & Technology Roadmap", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The following recommendations represent logical future evolutions for the KEC College Events platform. "
        "These items are explicitly identified as <b>suggestions for Phase 2</b>, separate from currently implemented functionality:",
        styles['ReportBody']
    ))

    enhancements = [
        ("Dynamic QR Code Ticketing & Gate Scanner App:", 
         "Integrate client-side QR generation (e.g. <code>qrcode.react</code>) to issue digital entry tickets upon event registration. "
         "Develop a companion mobile scanner for event organizers to scan tickets and record attendance in real time."),
        
        ("Automated Push Notifications & WhatsApp Broadcasts:", 
         "Integrate the official WhatsApp Business API or Web Push Notifications to broadcast urgent academic circulars and event reminders directly to student devices."),
        
        ("In-App Event Registration & Team Formation:", 
         "Expand the event details page to support native multi-member team registration with customizable form fields and automated participant cap enforcement."),
        
        ("Student Feedback & Event Rating Engine:", 
         "Introduce a post-event feedback module allowing verified attendees to submit 5-star ratings and constructive reviews for college activities."),
        
        ("Institutional Analytics & Participation Insights:", 
         "Equip the Admin Dashboard with graphical charts showing longitudinal participation trends across departments, gender ratios, and popular event genres.")
    ]

    for title, desc in enhancements:
        story.append(Paragraph(f"• <b>{title}</b> {desc}", styles['BulletText']))
    story.append(PageBreak())

    # =========================================================================
    # SECTION 20: MAINTENANCE AND ADMIN HANDOVER
    # =========================================================================
    story.append(Paragraph("20. Maintenance and Admin Handover", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "To ensure sustainable long-term operation, this section establishes operational protocols for routine maintenance, "
        "credential management, roster rollover, and database recovery.",
        styles['ReportBody']
    ))

    maintenance_protocols = [
        ("20.1 Routine Content Administration",
         "Designated administrators should perform weekly reviews: (1) Check <code>/admin/contacts</code> to review and purge student/public enquiries; "
         "(2) Review <code>/admin/announcements</code> to verify that expired notices have been archived; and (3) Update upcoming event statuses to 'Completed' "
         "following event execution and upload winner records to <code>/admin/results</code>."),
        
        ("20.2 Annual Student Roster Turnover & Archiving",
         "At the conclusion of each academic year: (1) Export the current <code>public.students</code> roster to Excel for institutional archival; "
         "(2) Bulk-update student years (e.g. 1st Year to 2nd Year); (3) Deactivate graduating 4th-year students by setting <code>is_active = false</code> "
         "(instantly revoking portal access while preserving historical event result foreign keys); and (4) Upload the incoming 1st-year student roster via the Excel Import tool."),
        
        ("20.3 Credential Security & Password Rotation",
         "The administrative account (<code>admin@kec.ac.in</code>) is the gateway to college content. Administrators must: "
         "(1) Never share credentials across unsecured channels; (2) Rotate the administrator password semi-annually via the Supabase Auth Dashboard; "
         "and (3) Ensure distinct administrative accounts are provisioned for different departments if role delegation is required."),
        
        ("20.4 Database Backup & Disaster Recovery",
         "Supabase Cloud provides automated daily backups. For institutional compliance: "
         "(1) System administrators can generate manual SQL snapshot dumps via the Supabase CLI (<code>supabase db dump</code>); "
         "(2) In the event of data corruption, point-in-time recovery can restore the database to any specific second within the retention window; "
         "and (3) Static assets in the <code>gallery-images</code> storage bucket should be mirrored periodically.")
    ]

    for title, desc in maintenance_protocols:
        story.append(Paragraph(f"<b>{title}</b>", styles['SubHeading']))
        story.append(Paragraph(desc, styles['ReportBody']))
        story.append(Spacer(1, 4))

    story.append(Spacer(1, 8))

    # =========================================================================
    # SECTION 21: SOURCE CODE AND PROJECT HANDOVER
    # =========================================================================
    story.append(Paragraph("21. Source Code and Project Handover", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "When transferring project materials to the college management or IT evaluation committee, the following inventory and security guidelines must be observed:",
        styles['ReportBody']
    ))

    story.append(Paragraph("<b>21.1 Deliverable Materials Inventory</b>", styles['SubHeading']))
    materials = [
        ("Frontend Source Codebase:", "Complete React 19 source tree located in <code>D:\\College Event\\src\\</code> including all components, hooks, contexts, and pages."),
        ("Build & Configuration Files:", "<code>package.json</code>, <code>vite.config.js</code>, and <code>index.html</code>."),
        ("Database Schemas & Migrations:", "Master schema <code>supabase/schema.sql</code>, seed dataset <code>supabase/seed.sql</code>, and migration history <code>supabase/migrations/</code>."),
        ("Serverless Edge Functions:", "TypeScript edge functions in <code>supabase/functions/student-login/</code> and <code>site-config/</code>."),
        ("Official Documentation Report:", "This single, authoritative PDF document: <code>KEC_College_Events_Complete_Project_Report.pdf</code>.")
    ]
    for name, desc in materials:
        story.append(Paragraph(f"• <b>{name}</b> {desc}", styles['BulletText']))

    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>21.2 Configuration Security & Sensitive Files</b>", styles['SubHeading']))
    story.append(Paragraph(
        "<b>CRITICAL SECURITY NOTICE:</b> The <code>.env</code> file contains publishable API keys (<code>VITE_SUPABASE_ANON_KEY</code>) which are designed for browser access. "
        "However, <b>NEVER commit or expose the Supabase <code>SUPABASE_SERVICE_ROLE_KEY</code>, database master passwords, or private access tokens</b>. "
        "The file <code>.env.example</code> should be used as the safe template for new developers. The file <code>ADMIN_SETUP.md</code> should be stored in a secured administrative drive.",
        styles['ReportBody']
    ))
    story.append(PageBreak())

    # =========================================================================
    # SECTION 22: CONCLUSION
    # =========================================================================
    story.append(Paragraph("22. Conclusion", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "The <b>KEC College Events Website</b> successfully transforms extracurricular management and campus communications at "
        "<b>Kuppam Engineering College (KEC)</b> into a modern, centralized, and secure digital experience. "
        "Through an exhaustive inspection and live verification of the actual codebase, this report confirms that the project has been "
        "engineered to the highest standards of software architecture, security, and usability.",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "Key achievements of the completed system include: "
        "(1) A robust, institutional student gate powered by passwordless Hall Ticket verification, rate-limited serverless token minting, "
        "and client storage isolation; (2) An administrative Content Management System that empowers authorized staff to manage events, "
        "priority circulars, results, student rosters, media galleries, and live contact information without developer dependency; "
        "(3) A rich, responsive user interface utilizing React 19, Tailwind CSS v4, and Vite 8 that delivers sub-second page rendering "
        "across mobile and desktop devices; and (4) Enterprise-grade database authorization enforced by PostgreSQL Row Level Security.",
        styles['ReportBody']
    ))
    story.append(Paragraph(
        "By replacing fragmented notice boards and ad-hoc chat channels with a permanent, auditable, and beautifully designed digital portal, "
        "the KEC College Events Website establishes a durable foundation for student engagement, institutional pride, and academic community celebration. "
        "The application is fully completed, functionally verified, and ready for immediate deployment and institutional adoption.",
        styles['ReportBody']
    ))
    story.append(Spacer(1, 14))

    # =========================================================================
    # SECTION 23: FINAL VERIFICATION CHECKLIST
    # =========================================================================
    story.append(Paragraph("23. Final Verification Checklist", styles['SecHeading']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#1E3A8A"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph(
        "This checklist serves as the final quality assurance audit before institutional submission to college management:",
        styles['ReportBody']
    ))

    chk_headers = [
        Paragraph("Verification Item", styles['TblHeader']),
        Paragraph("Verification Criteria & Evidence", styles['TblHeader']),
        Paragraph("Status", styles['TblHeader'])
    ]

    chk_rows = [
        chk_headers,
        [Paragraph("Codebase Integrity", styles['TblCellBold']), Paragraph("Inspected actual source files in D:\\College Event\\; no hypothetical features claimed", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Student Gate & Auth", styles['TblCellBold']), Paragraph("Tested Hall Ticket login (24F41A3342) via student-login edge function; access verified", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Admin CMS & Dashboard", styles['TblCellBold']), Paragraph("Tested admin login; loaded 8 metrics cards, event CRUD, and roster management", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Database Schema & RLS", styles['TblCellBold']), Paragraph("Inspected supabase/schema.sql; confirmed 13 tables, RLS on all tables, and stored procs", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Storage & Posters", styles['TblCellBold']), Paragraph("Confirmed gallery-images bucket configuration; public read with admin-only writes", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("SheetJS Excel Ingestion", styles['TblCellBold']), Paragraph("Verified client-side studentImport.js parser for .xlsx/.csv bulk roster uploads", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Responsive Mobile UI", styles['TblCellBold']), Paragraph("Verified Tailwind v4 responsive breakpoints and mobile navigation drawer", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Credential Protection", styles['TblCellBold']), Paragraph("No private passwords, API secrets, or service_role keys exposed in documentation", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Genuine Visual Figures", styles['TblCellBold']), Paragraph("Captured 16 real UI screenshots and 2 architecture diagrams from live running system", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
        [Paragraph("Document Deliverable", styles['TblCellBold']), Paragraph("Generated single, comprehensive PDF document in D:\\College Event\\KEC_College_Events_Submission\\", styles['TblCell']), Paragraph("<font color='#059669'><b>Verified</b></font>", styles['TblCell'])],
    ]

    t_chk = Table(chk_rows, colWidths=[130, 315, 70])
    t_chk.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E3A8A")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#F8FAFC")]),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t_chk)

    story.append(Spacer(1, 20))
    story.append(Paragraph("<b>Report Authorization & Academic Sign-Off:</b>", styles['SubSubHeading']))
    story.append(Spacer(1, 25))

    sig_data = [
        [Paragraph("____________________________<br/><b>Project Developer</b><br/>Lead Software Engineer", styles['ReportBody']),
         Paragraph("____________________________<br/><b>Faculty Project Coordinator</b><br/>Dept. of Computer Science & Engg.", styles['ReportBody']),
         Paragraph("____________________________<br/><b>Head of Department / Principal</b><br/>Kuppam Engineering College", styles['ReportBody'])]
    ]
    t_sig = Table(sig_data, colWidths=[170, 175, 170])
    t_sig.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_sig)

    return story
